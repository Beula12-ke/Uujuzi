"use client";
import { useState } from "react";
import { useToast } from "@/components/Toast";

export function PayButton({ amount, tier }: { amount: number; tier: string }) {
  const { toast } = useToast();
  const [phone, setPhone] = useState("");
  const [busy, setBusy] = useState(false);

  async function pay() {
    if (!phone) { toast("Enter your M-Pesa number", "error"); return; }
    setBusy(true);
    const res = await fetch("/api/mpesa/stkpush", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone, amount, tier }),
    });
    const data = await res.json();
    setBusy(false);
    if (res.ok) toast("STK Push sent — enter your M-Pesa PIN", "success");
    else toast(data.error || "Payment failed", "error");
  }

  return (
    <div className="mt-4 space-y-2">
      <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="2547XXXXXXXX"
        className="w-full rounded-xl border border-black/10 bg-[#EEF3FC] px-4 py-2.5 text-sm outline-none" />
      <button onClick={pay} disabled={busy}
        className="w-full rounded-xl bg-[#2E8B57] py-2.5 text-sm font-bold text-white disabled:opacity-60">
        {busy ? "Sending..." : `Pay KSh ${amount} via M-Pesa`}
      </button>
    </div>
  );
}
