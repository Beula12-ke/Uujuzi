import React from "react";
import { createClient } from "@/lib/supabase/server";
import { MapPin, Star, BadgeCheck, Phone } from "lucide-react";
import Link from "next/link";
import { BookingForm } from "@/components/BookingForm";

export default async function WorkerProfilePage({ params }: { params: { id: string } }) {
  const id = params.id;
  const supabase = await createClient();

  const { data: worker } = await supabase.from("profiles").select("*").eq("id", id).single();
  const { data: reviews } = await supabase.from("reviews").select("*").eq("worker_id", id);

  if (!worker) return null;

  return (
    <div className="min-h-screen bg-[#FAF8F5] px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <div className="rounded-3xl bg-white p-7 shadow-sm border border-black/5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#E86C2C] text-white text-2xl font-bold">
                {worker.full_name?.charAt(0) || "U"}
              </div>
              <div>
                <h2 className="text-xl font-extrabold">{worker.full_name}</h2>
                <div className="flex items-center gap-1 text-sm text-[#6B6058]">
                  {worker.id_verified && <BadgeCheck className="h-3.5 w-3.5 text-[#1F7A70]" />}
                  <span>ID Verified</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-[#6B6058] mb-6 border-t border-black/5 pt-4">
            <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {worker.county}</span>
            <span className="flex items-center gap-1 font-semibold text-[#E86C2C]"><Star className="h-3.5 w-3.5" /> {worker.rating || 0}</span>
            <span className="flex items-center gap-1"><Phone className="h-3.5 w-3.5" /> {worker.phone}</span>
          </div>

          <h3 className="mb-2 font-bold text-lg">Trade</h3>
          <p className="mb-6 text-sm text-[#6B6058]">{worker.trade}</p>

          <h3 className="mb-2 font-bold text-lg">About</h3>
          <p className="mb-6 text-sm text-[#6B6058] line-clamp-3">{worker.bio || "Skilled professional available for work."}</p>

          <BookingForm workerId={worker.id} workerName={worker.full_name} trade={worker.trade} />

          <Link
            href={`/workers/${worker.id}/print`}
            className="mt-3 flex items-center justify-center gap-2 rounded-xl border border-black/10 bg-white py-3 text-sm font-bold text-[#1E1B18]"
          >
            Download / Print Profile
          </Link>

          <h3 className="mb-2 font-bold text-lg">Recent Reviews</h3>
          <div className="space-y-3 mb-6">
            {(!reviews || reviews.length === 0) ? (
              <p className="text-sm text-[#6B6058]">No reviews yet.</p>
            ) : (
              reviews.map((r) => (
                <div key={r.id} className="rounded-xl border border-black/5 bg-[#FAF8F5] p-4">
                  <div className="flex justify-between text-sm">
                    <span className="font-bold">{r.client_name || "Client"}</span>
                    <span className="text-[#E86C2C] font-bold">{r.rating || 5} ★</span>
                  </div>
                  <p className="mt-1 text-xs text-[#6B6058]">{r.comment}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
