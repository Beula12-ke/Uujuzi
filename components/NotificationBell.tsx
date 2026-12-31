"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Bell, Check } from "lucide-react";

export function NotificationBell() {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState<any[]>([]);
  const [unread, setUnread] = useState(0);

  async function load() {
    try {
      const res = await fetch("/api/notifications");
      const data = await res.json();
      setItems(data.items ?? data.notifications ?? []);
      setUnread(data.unread ?? (data.items ?? []).filter((n: any) => !n.is_read).length);
    } catch {}
  }

  useEffect(() => { load(); const iv = setInterval(load, 30000); return () => clearInterval(iv); }, []);

  async function markRead(id: string) {
    await fetch("/api/notifications", { method: "PATCH" });
    load();
  }

  return (
    <div className="relative">
      <button onClick={() => setOpen(!open)} className="relative rounded-xl border border-black/10 bg-white p-2 hover:bg-gray-50">
        <Bell className="h-5 w-5 text-[#5C524A]" />
        {unread > 0 && (
          <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#D9531E] text-[10px] font-bold text-white">
            {unread}
          </span>
        )}
      </button>
      {open && (
        <div className="absolute right-0 top-12 z-50 w-80 rounded-2xl border border-black/10 bg-white p-3 shadow-xl">
          <p className="mb-2 text-sm font-bold">Notifications</p>
          {items.length === 0 ? (
            <p className="py-4 text-center text-sm text-[#6B6058]">No notifications yet.</p>
          ) : (
            <ul className="max-h-80 space-y-2 overflow-y-auto">
              {items.map((n) => (
                <li key={n.id} className={`rounded-xl p-3 text-sm ${n.is_read ? "bg-[#FAF8F5]" : "bg-[#FDF0D5]"}`}>
                  <p className="font-semibold">{n.title}</p>
                  <p className="mt-0.5 text-xs text-[#6B6058]">{n.body}</p>
                  <div className="mt-1 flex items-center justify-between">
                    {n.link && <Link href={n.link} className="text-xs font-bold text-[#D9531E]">View</Link>}
                    {!n.is_read && (
                      <button onClick={() => markRead(n.id)} className="text-xs text-[#1F7A70]">
                        <Check className="inline h-3 w-3" /> Mark read
                      </button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
