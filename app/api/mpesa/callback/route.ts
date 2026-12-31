import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

const SAFARICOM_IPS = new Set([
  "196.201.214.200",
  "196.201.214.206",
  "196.201.213.114",
  "196.201.214.207",
  "196.201.214.208",
  "196.201.213.44",
  "196.201.212.127",
  "196.201.212.138",
  "196.201.212.129",
  "196.201.212.136",
  "196.201.212.74",
  "196.201.212.69",
]);

export async function POST(req: Request) {
  try {
    const forwarded = req.headers.get("x-forwarded-for") ?? "";
    const ip = forwarded.split(",")[0]?.trim();
    if (ip && !SAFARICOM_IPS.has(ip)) {
      console.warn("Rejected M-Pesa callback from IP:", ip);
      return NextResponse.json({ ok: true });
    }

    const body = await req.json();
    const stk = body?.Body?.stkCallback;
    if (!stk?.CheckoutRequestID) return NextResponse.json({ ok: true });

    const supabase = createAdminClient();

    const { data: existing } = await supabase
      .from("payments")
      .select("id, profile_id, amount, status")
      .eq("checkout_request_id", stk.CheckoutRequestID)
      .single();

    if (!existing) {
      console.warn("Unknown CheckoutRequestID:", stk.CheckoutRequestID);
      return NextResponse.json({ ok: true });
    }
    if (existing.status !== "pending") {
      return NextResponse.json({ ok: true });
    }

    const receipt =
      stk.CallbackMetadata?.Item?.find((i: any) => i.Name === "MpesaReceiptNumber")?.Value ?? null;
    const paidAmount =
      stk.CallbackMetadata?.Item?.find((i: any) => i.Name === "Amount")?.Value ?? null;
    const status = stk.ResultCode === 0 ? "success" : "failed";

    if (status === "success" && Number(paidAmount) !== Number(existing.amount)) {
      await supabase.from("payments").update({ status: "failed", mpesa_receipt: receipt }).eq("id", existing.id);
      console.warn("Amount mismatch:", paidAmount, "vs", existing.amount);
      return NextResponse.json({ ok: true });
    }

    await supabase
      .from("payments")
      .update({ status, mpesa_receipt: receipt })
      .eq("id", existing.id);

    if (status === "success" && existing.profile_id) {
      const tier = existing.amount >= 999 ? "premium" : existing.amount >= 499 ? "pro" : "free";
      await supabase.from("profiles").update({ subscription_tier: tier }).eq("id", existing.profile_id);
      await supabase.from("notifications").insert({
        profile_id: existing.profile_id,
        title: "Subscription upgraded",
        body: `You are now on the ${tier.toUpperCase()} plan.`,
        link: "/dashboard",
      });
    }

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("M-Pesa callback error", e);
    return NextResponse.json({ ok: false }, { status: 200 });
  }
}
