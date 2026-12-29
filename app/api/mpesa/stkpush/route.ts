import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function POST(req: Request) {
  try {
    const { phone, amount, bookingId, profileId } = await req.json();

    if (!phone || !amount) {
      return NextResponse.json({ error: "phone and amount are required" }, { status: 400 });
    }

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    const { data: payment, error: insertErr } = await supabase
      .from("payments")
      .insert({
        profile_id: profileId ?? null,
        booking_id: bookingId ?? null,
        amount,
        phone,
        status: "pending",
      })
      .select("id")
      .single();

    if (insertErr || !payment) {
      return NextResponse.json({ error: "Could not create payment record" }, { status: 500 });
    }

    const timestamp = new Date()
      .toISOString()
      .replace(/[^0-9]/g, "")
      .slice(0, 14);
    const shortcode = process.env.MPESA_SHORTCODE!;
    const passkey = process.env.MPESA_PASSKEY!;
    const password = Buffer.from(`${shortcode}${passkey}${timestamp}`).toString("base64");
    const auth = Buffer.from(
      `${process.env.MPESA_CONSUMER_KEY}:${process.env.MPESA_CONSUMER_SECRET}`
    ).toString("base64");

    const tokenRes = await fetch(
      "https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials",
      { headers: { Authorization: `Basic ${auth}` } }
    );
    if (!tokenRes.ok) {
      await supabase.from("payments").update({ status: "failed" }).eq("id", payment.id);
      return NextResponse.json({ error: "Daraja auth failed" }, { status: 502 });
    }
    const { access_token } = await tokenRes.json();

    const stkRes = await fetch(
      "https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${access_token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          BusinessShortCode: shortcode,
          Password: password,
          Timestamp: timestamp,
          TransactionType: "CustomerPayBillOnline",
          Amount: amount,
          PartyA: phone,
          PartyB: shortcode,
          PhoneNumber: phone,
          CallBackURL: process.env.MPESA_CALLBACK_URL,
          AccountReference: `UJUUZI-${bookingId ?? payment.id}`,
          TransactionDesc: "Ujuuzi Service Payment",
        }),
      }
    );

    if (!stkRes.ok) {
      await supabase.from("payments").update({ status: "failed" }).eq("id", payment.id);
      return NextResponse.json({ error: "STK push failed" }, { status: 502 });
    }

    const data = await stkRes.json();

    await supabase
      .from("payments")
      .update({
        checkout_request_id: data.CheckoutRequestID ?? null,
        merchant_request_id: data.MerchantRequestID ?? null,
      })
      .eq("id", payment.id);

    return NextResponse.json({ ...data, paymentId: payment.id });
  } catch (e) {
    console.error("STK push error", e);
    return NextResponse.json({ error: "Unexpected error" }, { status: 500 });
  }
}
