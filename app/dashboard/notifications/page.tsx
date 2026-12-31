"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { Bell, ArrowLeft, CheckCheck } from "lucide-react";

export default function NotificationsPage() {
  const supabase = createClient();
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      const { data } = await supabase.from("notifications").select("*").eq("profile_id", user.id).order("created_at", { ascending: false });
      setItems(data ?? []);
    }
    load();
  }, []);

  async function markAllRead() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    await supabase.from("notifications").update({ is_read: true }).eq("profile_id", user.id);
    setItems((n) => n.map((x) => ({ ...x, is_read: true })));
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] px-4 py-10 pb-24">
      <div className="mx-auto max-w-2xl">
        <Link href="/dashboard" className="inline-flex items-center gap-1.5 text-sm text-[#6B6058] hover:text-[#D9531E]">
          <ArrowLeft className="h-4 w-4" /> Back to Dashboard
        </Link>
        <div className="mt-4 flex items-center justify-between">
          <h1 className="flex items-center gap-2 text-2xl font-extrabold"><Bell className="h-6 w-6 text-[#D9531E]" /> Notifications</h1>
          <button onClick={markAllRead} className="inline-flex items-center gap-1.5 rounded-xl border border-black/10 px-3 py-2 text-xs font-bold text-[#5C524A]">
            <CheckCheck className="h-4 w-4" /> Mark all read
          </button>
        </div>

        {items.length === 0 ? (
          <p className="mt-8 rounded-2xl bg-white p-6 text-center text-sm text-[#6B6058] shadow-sm">No notifications yet.</p>
        ) : (
          <ul className="mt-6 space-y-3">
            {items.map((n) => (
              <li key={n.id} className={`rounded-2xl p-4 shadow-sm ${n.is_read ? "bg-white" : "bg-[#FDF6E9] border border-[#F4B93E]/40"}`}>
                <Link href={n.link || "/dashboard"}>
                  <p className="font-bold text-[#1E1B18]">{n.title}</p>
                  <p className="mt-1 text-sm text-[#6B6058]">{n.body}</p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
