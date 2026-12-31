"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { MapPin, Star, BadgeCheck, Phone } from "lucide-react";

export default function WorkerPrintPage() {
  const params = useParams();
  const id = params?.id as string;
  const supabase = createClient();
  const [worker, setWorker] = useState<any>(null);
  const [reviews, setReviews] = useState<any[]>([]);

  useEffect(() => {
    if (!id) return;
    async function load() {
      const [{ data: w }, { data: r }] = await Promise.all([
        supabase.from("profiles").select("*").eq("id", id).single(),
        supabase.from("reviews").select("*").eq("worker_id", id).order("created_at", { ascending: false }),
      ]);
      setWorker(w);
      setReviews(r ?? []);
    }
    load();
  }, [id]);

  if (!worker) return <div className="p-10 text-center text-sm text-[#6B6058]">Loading...</div>;

  return (
    <div className="mx-auto max-w-2xl bg-white p-10 text-[#1E1B18] print:p-6">
      <div className="flex items-center justify-between border-b border-black/10 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold">{worker.full_name}</h1>
          <p className="mt-1 text-sm font-semibold text-[#E86C2C]">{worker.trade}</p>
        </div>
        <div className="text-right">
          <p className="text-xs font-bold text-[#6B6058]">Ujuuzi Verified Profile</p>
          <p className="text-xs text-[#6B6058]">ujuuzi.co.ke</p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-4 text-sm">
        <div className="flex items-center gap-2"><MapPin className="h-4 w-4 text-[#6B6058]" /> {worker.county}</div>
        <div className="flex items-center gap-2"><Star className="h-4 w-4 text-[#E86C2C]" /> {worker.rating || 0} / 5 ({worker.total_reviews || 0} reviews)</div>
        {worker.id_verified && (
          <div className="flex items-center gap-2 text-[#1F7A70]"><BadgeCheck className="h-4 w-4" /> ID Verified</div>
        )}
        {worker.phone && <div className="flex items-center gap-2"><Phone className="h-4 w-4 text-[#6B6058]" /> {worker.phone}</div>}
      </div>

      {worker.bio && (
        <div className="mt-6">
          <h2 className="text-sm font-bold uppercase tracking-wide text-[#6B6058]">About</h2>
          <p className="mt-2 text-sm leading-relaxed">{worker.bio}</p>
        </div>
      )}

      {worker.skills?.length > 0 && (
        <div className="mt-6">
          <h2 className="text-sm font-bold uppercase tracking-wide text-[#6B6058]">Skills</h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {worker.skills.map((s: string) => (
              <span key={s} className="rounded-full bg-[#FDF6E9] px-3 py-1 text-xs font-semibold text-[#7A4F0B]">{s}</span>
            ))}
          </div>
        </div>
      )}

      {worker.hourly_rate > 0 && (
        <div className="mt-6 rounded-xl bg-[#EDF5F3] p-4 text-center">
          <p className="text-xs text-[#6B6058]">Hourly Rate</p>
          <p className="text-2xl font-extrabold text-[#1F7A70]">KSh {worker.hourly_rate}</p>
        </div>
      )}

      {reviews.length > 0 && (
        <div className="mt-6">
          <h2 className="text-sm font-bold uppercase tracking-wide text-[#6B6058]">Client Reviews</h2>
          <ul className="mt-3 space-y-3">
            {reviews.slice(0, 5).map((r) => (
              <li key={r.id} className="rounded-xl border border-black/5 p-3 text-sm">
                <div className="text-[#E86C2C]">{"★".repeat(r.rating)}</div>
                <p className="mt-1 text-[#5C524A]">{r.comment}</p>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-10 border-t border-black/10 pt-4 text-center text-xs text-[#6B6058]">
        Generated from Ujuuzi — Empowering Kenya&apos;s informal workers
      </div>

      <button
        onClick={() => window.print()}
        className="mt-6 w-full rounded-xl bg-[#D9531E] py-3 font-bold text-white print:hidden"
      >
        Print / Save as PDF
      </button>
    </div>
  );
}
