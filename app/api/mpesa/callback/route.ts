import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const stk = body?.Body?.stkCallback;
    if (!stk) return NextResponse.json({ ok: true });

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    const receipt = stk.CallbackMetadata?.Item?.find((i: any) => i.Name === "MpesaReceiptNumber")?.Value ?? null;
    const status = stk.ResultCode === 0 ? "success" : "failed";

    await supabase
      .from("payments")
      .update({ status, mpesa_receipt: receipt })
      .eq("checkout_request_id", stk.CheckoutRequestID);

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("M-Pesa callback error", e);
    return NextResponse.json({ ok: false }, { status: 200 });
  }
}
