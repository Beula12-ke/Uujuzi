"use client";
import React, { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { MapPin, Star, Search } from "lucide-react";

const TRADES = ["All","Fundi","Electrician","Mechanic","Mason","Tailor","House Help","Security","Cleaner","Gardener","Caregiver"];

function WorkersContent() {
  const supabase = createClient();
  const searchParams = useSearchParams();
  const initialTrade = searchParams.get("trade") || "All";

  const [workers, setWorkers] = useState<any[]>([]);
  const [filter, setFilter] = useState(initialTrade);
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      let query = supabase.from("profiles").select("*").eq("is_approved", true).order("rating", { ascending: false });
      if (filter !== "All") query = query.eq("trade", filter);
      const { data } = await query;
      setWorkers(data ?? []);
      setLoading(false);
    }
    load();
  }, [filter]);

  const visible = workers.filter((w) =>
    q ? (w.full_name?.toLowerCase().includes(q.toLowerCase()) || w.trade?.toLowerCase().includes(q.toLowerCase())) : true
  );

  return (
    <div className="min-h-screen bg-[#FAF8F5] px-4 py-10">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-extrabold">Find Skilled <span className="text-[#E86C2C]">Workers</span></h1>
        <p className="mt-1 text-sm text-[#6B6058]">Verified Kenyan professionals near you.</p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-gray-400" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name or trade..."
              className="w-full rounded-xl border border-black/10 bg-white py-2.5 pl-10 pr-4 text-sm outline-none" />
          </div>
          <select value={filter} onChange={(e) => setFilter(e.target.value)}
            className="rounded-xl border border-black/10 bg-white px-4 py-2.5 text-sm outline-none">
            {TRADES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>

        {loading ? (
          <p className="mt-8 text-center text-sm text-[#6B6058]">Loading workers...</p>
        ) : (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visible.length === 0 && (
              <p className="col-span-full rounded-xl bg-white p-6 text-center text-sm text-[#6B6058]">
                No workers found yet. Sign up to be the first in this trade!
              </p>
            )}
            {visible.map((w) => (
              <div key={w.id} className="rounded-2xl bg-white p-5 shadow-sm border border-black/5">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#FDF6E9] px-2.5 py-0.5 text-xs font-semibold text-[#7A4F0B]">{w.trade}</span>
                  {w.id_verified && (
                    <span className="rounded-full bg-[#E6F4F1] px-2 py-0.5 text-xs font-bold text-[#1F7A70]">ID Verified</span>
                  )}
                </div>
                <h3 className="mt-3 text-lg font-bold">{w.full_name}</h3>
                <p className="mt-1 line-clamp-2 text-sm text-[#6B6058]">{w.bio || "Skilled professional available for work."}</p>
                <div className="mt-4 flex items-center justify-between text-xs text-[#6B6058]">
                  <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {w.county}</span>
                  <span className="flex items-center gap-1 font-semibold text-[#E86C2C]"><Star className="h-3.5 w-3.5" /> {w.rating || 0}</span>
                </div>
                <Link href={`/workers/${w.id}`} className="mt-4 block rounded-xl bg-[#D9531E] py-2.5 text-center text-sm font-bold text-white hover:bg-[#b84316]">
                  View Profile
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function WorkersPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-sm text-[#6B6058]">Loading...</div>}>
      <WorkersContent />
    </Suspense>
  );
}
