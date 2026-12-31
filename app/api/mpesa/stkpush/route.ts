import { NextResponse } from "next/server";
import { createClient as createServerClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

const TIER_PRICES: Record<string, number> = {
  pro: 499,
  premium: 999,
};

export async function POST(req: Request) {
  try {
    const supabase = await createServerClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Sign in required" }, { status: 401 });

    const body = await req.json();
    const { phone, tier, bookingId } = body;

    const normalizedTier = String(tier ?? "").toLowerCase();
    const amount = TIER_PRICES[normalizedTier];
    if (!amount) {
      return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
    }

    const raw = String(phone ?? "").replace(/\s+/g, "");
    const phoneMatch = raw.match(/^(?:\+?254|0)(7\d{8}|1\d{8})$/);
    if (!phoneMatch) {
      return NextResponse.json({ error: "Invalid Kenyan phone number" }, { status: 400 });
    }
    const normalizedPhone = `254${phoneMatch[1]}`;

    const admin = createAdminClient();

    const { data: payment, error: insertErr } = await admin
      .from("payments")
      .insert({
        profile_id: user.id,
        booking_id: bookingId ?? null,
        amount,
        phone: normalizedPhone,
        status: "pending",
      })
      .select("id")
      .single();

    if (insertErr || !payment) {
      return NextResponse.json({ error: "Could not create payment record" }, { status: 500 });
    }

    const timestamp = new Date().toISOString().replace(/[^0-9]/g, "").slice(0, 14);
    const shortcode = process.env.MPESA_SHORTCODE!;
    const passkey = process.env.MPESA_PASSKEY!;
    const password = Buffer.from(`${shortcode}${passkey}${timestamp}`).toString("base64");
    const auth = Buffer.from(`${process.env.MPESA_CONSUMER_KEY}:${process.env.MPESA_CONSUMER_SECRET}`).toString("base64");

    const base = process.env.MPESA_ENV === "production"
      ? "https://api.safaricom.co.ke"
      : "https://sandbox.safaricom.co.ke";

    const tokenRes = await fetch(`${base}/oauth/v1/generate?grant_type=client_credentials`, {
      headers: { Authorization: `Basic ${auth}` },
    });
    if (!tokenRes.ok) {
      await admin.from("payments").update({ status: "failed" }).eq("id", payment.id);
      return NextResponse.json({ error: "Daraja auth failed" }, { status: 502 });
    }
    const { access_token } = await tokenRes.json();

    const stkRes = await fetch(`${base}/mpesa/stkpush/v1/processrequest`, {
      method: "POST",
      headers: { Authorization: `Bearer ${access_token}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        BusinessShortCode: shortcode,
        Password: password,
        Timestamp: timestamp,
        TransactionType: "CustomerPayBillOnline",
        Amount: amount,
        PartyA: normalizedPhone,
        PartyB: shortcode,
        PhoneNumber: normalizedPhone,
        CallBackURL: process.env.MPESA_CALLBACK_URL,
        AccountReference: `UJUUZI-${tier}-${payment.id}`,
        TransactionDesc: `Ujuuzi ${tier} subscription`,
      }),
    });

    if (!stkRes.ok) {
      await admin.from("payments").update({ status: "failed" }).eq("id", payment.id);
      return NextResponse.json({ error: "STK push failed" }, { status: 502 });
    }

    const data = await stkRes.json();
    await admin
      .from("payments")
      .update({
        checkout_request_id: data.CheckoutRequestID ?? null,
        merchant_request_id: data.MerchantRequestID ?? null,
      })
      .eq("id", payment.id);

    return NextResponse.json({ checkoutRequestId: data.CheckoutRequestID, paymentId: payment.id });
  } catch (e: any) {
    console.error("STK push error", e);
    return NextResponse.json({ error: "Unexpected error" }, { status: 500 });
  }
}
