"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { CheckCircle2, ShieldAlert, Clock, UserCheck } from "lucide-react";

export default function AdminPage() {
  const router = useRouter();
  const supabase = createClient();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.push("/login"); return; }

      const { data: me } = await supabase
        .from("profiles")
        .select("is_admin")
        .eq("id", user.id)
        .single();

      if (!me?.is_admin) {
        setLoading(false);
        return;
      }

      const { data } = await supabase
        .from("profiles")
        .select("*")
        .order("created_at", { ascending: false });

      setUsers(data ?? []);
      setLoading(false);
    }
    load();
  }, []);

  async function confirmUser(userId: string) {
    setBusyId(userId);
    setMsg("");
    const res = await fetch("/api/admin/confirm-user", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId }),
    });
    const data = await res.json();
    if (res.ok) {
      setUsers((u) =>
        u.map((x) => (x.id === userId ? { ...x, is_approved: true } : x))
      );
      setMsg("User email confirmed & approved.");
    } else {
      setMsg(data.error || "Failed to confirm user.");
    }
    setBusyId(null);
  }

  if (loading) return <div className="p-10 text-center text-sm">Loading admin panel...</div>;

  return (
    <div className="min-h-screen bg-[#FAF8F5] px-4 py-10">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-extrabold flex items-center gap-2">
              <ShieldAlert className="h-6 w-6 text-[#D9531E]" /> Admin Console
            </h1>
            <p className="text-sm text-[#6B6058]">Confirm new user emails & approve profiles.</p>
          </div>
        </div>

        {msg && (
          <div className="mt-4 rounded-xl bg-[#E6F4F1] px-4 py-3 text-sm font-medium text-[#1F7A70]">
            {msg}
          </div>
        )}

        <div className="mt-6 overflow-hidden rounded-2xl bg-white shadow-sm border border-black/5">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F5EFE8] text-xs uppercase text-[#5C524A]">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Trade</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="border-t border-black/5">
                  <td className="px-4 py-3 font-semibold">{u.full_name}</td>
                  <td className="px-4 py-3 text-[#5C524A]">{u.email}</td>
                  <td className="px-4 py-3">{u.trade}</td>
                  <td className="px-4 py-3">
                    {u.is_approved ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#E6F4F1] px-2.5 py-1 text-xs font-bold text-[#1F7A70]">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Confirmed
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#FDF0D5] px-2.5 py-1 text-xs font-bold text-[#B45309]">
                        <Clock className="h-3.5 w-3.5" /> Pending
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right">
                    {!u.is_approved && (
                      <button
                        disabled={busyId === u.id}
                        onClick={() => confirmUser(u.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#D9531E] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#b84316] disabled:opacity-50"
                      >
                        <UserCheck className="h-3.5 w-3.5" />
                        {busyId === u.id ? "Confirming..." : "Confirm Email"}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
