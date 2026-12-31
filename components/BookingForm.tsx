"use client";
import { useState } from "react";
import { Calendar, Send } from "lucide-react";

export function BookingForm({ workerId, workerName, trade }: { workerId: string; workerName: string; trade: string }) {
  const [open, setOpen] = useState(false);
  const [description, setDescription] = useState("");
  const [budget, setBudget] = useState("");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const res = await fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ worker_id: workerId, trade, description, budget, location, scheduled_date: date }),
    });
    setLoading(false);
    if (res.ok) { setDone(true); setOpen(false); }
    else { const d = await res.json(); alert(d.error || "Failed"); }
  }

  if (done) return <div className="rounded-xl bg-[#E6F4F1] p-4 text-sm font-semibold text-[#1F7A70]">Booking request sent! The worker will respond shortly.</div>;

  if (!open) return (
    <button onClick={() => setOpen(true)} className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#D9531E] py-3 text-sm font-bold text-white hover:bg-[#b84316]">
      <Calendar className="h-4 w-4" /> Book {workerName}
    </button>
  );

  return (
    <form onSubmit={submit} className="space-y-3 rounded-2xl border border-black/10 bg-white p-5">
      <p className="text-sm font-bold">Request a booking</p>
      <textarea value={description} onChange={(e) => setDescription(e.target.value)} required
        placeholder="Describe the work needed..." rows={3}
        className="w-full rounded-xl border border-black/10 bg-[#FAF8F5] px-3 py-2 text-sm outline-none" />
      <div className="grid grid-cols-2 gap-3">
        <input value={budget} onChange={(e) => setBudget(e.target.value)} type="number"
          placeholder="Budget (KSh)" className="rounded-xl border border-black/10 bg-[#FAF8F5] px-3 py-2 text-sm outline-none" />
        <input value={location} onChange={(e) => setLocation(e.target.value)}
          placeholder="Location" className="rounded-xl border border-black/10 bg-[#FAF8F5] px-3 py-2 text-sm outline-none" />
      </div>
      <input value={date} onChange={(e) => setDate(e.target.value)} type="date"
        className="w-full rounded-xl border border-black/10 bg-[#FAF8F5] px-3 py-2 text-sm outline-none" />
      <div className="flex gap-2">
        <button type="submit" disabled={loading}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#D9531E] py-2.5 text-sm font-bold text-white disabled:opacity-60">
          <Send className="h-4 w-4" /> {loading ? "Sending..." : "Send Request"}
        </button>
        <button type="button" onClick={() => setOpen(false)} className="rounded-xl border border-black/10 px-4 py-2.5 text-sm font-semibold text-[#5C524A]">Cancel</button>
      </div>
    </form>
  );
}
