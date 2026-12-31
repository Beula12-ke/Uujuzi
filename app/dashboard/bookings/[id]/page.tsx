"use client";
import React, { useEffect, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { ArrowLeft, Send, MapPin, Calendar } from "lucide-react";

export default function BookingChatPage() {
  const params = useParams();
  const router = useRouter();
  const bookingId = params?.id as string;
  const supabase = createClient();

  const [booking, setBooking] = useState<any>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState("");
  const [userId, setUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.push("/login"); return; }
      setUserId(user.id);

      const { data: b } = await supabase.from("bookings").select("*").eq("id", bookingId).single();
      if (!b || (b.client_id !== user.id && b.worker_id !== user.id)) {
        router.push("/dashboard/bookings");
        return;
      }
      setBooking(b);

      const { data: m } = await supabase
        .from("booking_messages")
        .select("*")
        .eq("booking_id", bookingId)
        .order("created_at", { ascending: true });
      setMessages(m ?? []);
      setLoading(false);
    }
    load();

    const channel = supabase
      .channel(`booking-${bookingId}`)
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "booking_messages", filter: `booking_id=eq.${bookingId}` },
        (payload) => setMessages((m) => [...m, payload.new])
      )
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [bookingId]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim() || !userId) return;
    setSending(true);
    const text = input.trim();
    setInput("");
    const { error } = await supabase.from("booking_messages").insert({
      booking_id: bookingId,
      sender_id: userId,
      content: text,
    });
    setSending(false);
    if (error) console.error(error);
  }

  if (loading) return <div className="p-10 text-center text-sm text-[#6B6058]">Loading chat...</div>;
  if (!booking) return null;

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F5] px-4 py-6 pb-24">
      <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col">
        <div className="flex items-center justify-between">
          <Link href="/dashboard/bookings" className="inline-flex items-center gap-1.5 text-sm text-[#6B6058] hover:text-[#D9531E]">
            <ArrowLeft className="h-4 w-4" /> Back to Bookings
          </Link>
          <span className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${
            booking.status === "completed" ? "bg-[#E6F4F1] text-[#1F7A70]" :
            booking.status === "cancelled" ? "bg-red-100 text-red-700" : "bg-[#FDF0D5] text-[#B45309]"
          }`}>
            {booking.status}
          </span>
        </div>

        <div className="mt-4 rounded-2xl bg-white p-5 shadow-sm">
          <h1 className="text-xl font-extrabold">{booking.trade}</h1>
          <div className="mt-2 flex flex-wrap gap-4 text-xs text-[#6B6058]">
            {booking.location && <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {booking.location}</span>}
            {booking.scheduled_at && <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {new Date(booking.scheduled_at).toLocaleDateString()}</span>}
          </div>
          {booking.description && <p className="mt-3 text-sm text-[#5C524A]">{booking.description}</p>}
        </div>

        <div className="mt-4 flex-1 space-y-3 overflow-y-auto rounded-2xl bg-white p-5 shadow-sm">
          {messages.length === 0 && (
            <p className="text-center text-sm text-[#6B6058]">No messages yet. Start the conversation.</p>
          )}
          {messages.map((m) => {
            const mine = m.sender_id === userId;
            return (
              <div key={m.id} className={`max-w-[80%] rounded-xl px-3.5 py-2.5 text-sm ${
                mine ? "ml-auto bg-[#D9531E] text-white" : "mr-auto bg-[#F5EFE8] text-[#1E1B18]"
              }`}>
                {m.content}
              </div>
            );
          })}
          <div ref={endRef} />
        </div>

        <form onSubmit={send} className="mt-4 flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 rounded-xl border border-black/10 bg-white px-4 py-3 text-sm outline-none"
          />
          <button
            type="submit"
            disabled={sending || !input.trim()}
            className="rounded-xl bg-[#D9531E] px-4 text-white disabled:opacity-50"
            aria-label="Send message"
          >
            <Send className="h-5 w-5" />
          </button>
        </form>
      </div>
    </div>
  );
}
