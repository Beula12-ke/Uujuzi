"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useToast } from "@/components/Toast";
import { Calendar, MapPin, MessageCircle, ArrowLeft, CheckCircle2, XCircle } from "lucide-react";

export default function BookingsPage() {
  const router = useRouter();
  const supabase = createClient();
  const { toast } = useToast();
  const [bookings, setBookings] = useState<any[]>([]);
  const [userId, setUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.push("/login"); return; }
      setUserId(user.id);
      const { data } = await supabase
        .from("bookings")
        .select("*")
        .or(`client_id.eq.${user.id},worker_id.eq.${user.id}`)
        .order("created_at", { ascending: false });
      setBookings(data ?? []);
      setLoading(false);
    }
    load();
  }, []);

  async function updateStatus(id: string, status: string) {
    const { error } = await supabase.from("bookings").update({ status }).eq("id", id);
    if (error) { toast(error.message, "error"); return; }
    setBookings((b) => b.map((x) => x.id === id ? { ...x, status } : x));
    toast(`Booking ${status}`, "success");
  }

  if (loading) return <div className="p-10 text-center text-sm text-[#6B6058]">Loading bookings...</div>;

  return (
    <div className="min-h-screen bg-[#FAF8F5] px-4 py-10 pb-24">
      <div className="mx-auto max-w-3xl">
        <Link href="/dashboard" className="inline-flex items-center gap-1.5 text-sm text-[#6B6058] hover:text-[#D9531E]">
          <ArrowLeft className="h-4 w-4" /> Back to Dashboard
        </Link>
        <h1 className="mt-4 text-2xl font-extrabold">My Bookings</h1>

        {bookings.length === 0 ? (
          <div className="mt-6 rounded-2xl bg-white p-8 text-center shadow-sm">
            <p className="text-sm text-[#6B6058]">You have no bookings yet.</p>
            <Link href="/workers" className="mt-4 inline-block rounded-xl bg-[#D9531E] px-5 py-2.5 text-sm font-bold text-white">
              Find Workers
            </Link>
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {bookings.map((b) => {
              const isWorker = b.worker_id === userId;
              return (
                <div key={b.id} className="rounded-2xl bg-white p-5 shadow-sm border border-black/5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-bold">{b.trade}</h3>
                      <div className="mt-1 flex flex-wrap gap-3 text-xs text-[#6B6058]">
                        {b.location && <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {b.location}</span>}
                        {b.scheduled_at && <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {new Date(b.scheduled_at).toLocaleDateString()}</span>}
                      </div>
                    </div>
                    <span className={`rounded-full px-2.5 py-1 text-xs font-bold capitalize ${
                      b.status === "completed" ? "bg-[#E6F4F1] text-[#1F7A70]" :
                      b.status === "cancelled" ? "bg-red-100 text-red-700" :
                      b.status === "accepted" ? "bg-blue-100 text-blue-700" :
                      "bg-[#FDF0D5] text-[#B45309]"
                    }`}>
                      {b.status}
                    </span>
                  </div>
                  {b.description && <p className="mt-3 text-sm text-[#5C524A]">{b.description}</p>}

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <Link href={`/dashboard/bookings/${b.id}`}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-black/10 px-3.5 py-2 text-xs font-bold text-[#5C524A] hover:bg-gray-50">
                      <MessageCircle className="h-3.5 w-3.5" /> Chat
                    </Link>

                    {isWorker && b.status === "pending" && (
                      <>
                        <button onClick={() => updateStatus(b.id, "accepted")}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[#1F7A70] px-3.5 py-2 text-xs font-bold text-white">
                          <CheckCircle2 className="h-3.5 w-3.5" /> Accept
                        </button>
                        <button onClick={() => updateStatus(b.id, "cancelled")}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 px-3.5 py-2 text-xs font-bold text-red-600">
                          <XCircle className="h-3.5 w-3.5" /> Decline
                        </button>
                      </>
                    )}

                    {isWorker && b.status === "accepted" && (
                      <button onClick={() => updateStatus(b.id, "completed")}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#D9531E] px-3.5 py-2 text-xs font-bold text-white">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Mark Completed
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
