"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { createBrowserClient } from "@supabase/ssr";
import { BadgeCheck, BookOpen, Shield, Star, Clock, ArrowRight } from "lucide-react";

export default function DashboardPage() {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        window.location.href = "/login";
        return;
      }
      const { data } = await supabase.from("profiles").select("*").eq("id", user.id).single();
      setProfile(data);
      setLoading(false);
    }
    load();
  }, []);

  if (loading) return <div className="p-10 text-center text-sm text-[#6B6058]">Loading dashboard...</div>;
  if (!profile) return null;

  return (
    <div className="min-h-screen bg-[#FAF8F5] px-4 py-10">
      <div className="mx-auto max-w-5xl">
        <div className="rounded-3xl bg-gradient-to-r from-[#2A1810] to-[#6E2C14] p-8 text-white">
          <p className="text-xs uppercase tracking-wide text-[#F7B944]">Worker Dashboard</p>
          <h1 className="mt-2 text-3xl font-extrabold">Karibu, {profile.full_name}</h1>
          <p className="mt-1 text-white/75">
            Trade: <span className="font-semibold text-white">{profile.trade}</span> • {profile.county}
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/workers" className="rounded-xl bg-[#F4B93E] px-5 py-2.5 text-sm font-bold text-[#1E1208]">
              Find Opportunities
            </Link>
            <Link href="/learn" className="rounded-xl border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold">
              Continue Learning
            </Link>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <BadgeCheck className="h-5 w-5 text-[#1F7A70]" />
            <p className="mt-2 text-sm text-[#6B6058]">Verification</p>
            <p className="text-lg font-bold">{profile.id_verified ? "ID Verified" : "Pending"}</p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <Star className="h-5 w-5 text-[#E86C2C]" />
            <p className="mt-2 text-sm text-[#6B6058]">Rating</p>
            <p className="text-lg font-bold">{profile.rating || 0} / 5</p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <Shield className="h-5 w-5 text-[#D9531E]" />
            <p className="mt-2 text-sm text-[#6B6058]">Plan</p>
            <p className="text-lg font-bold capitalize">{profile.subscription_tier}</p>
          </div>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="flex items-center gap-2 font-bold">
              <BookOpen className="h-5 w-5 text-[#E86C2C]" /> My Learning
            </h2>
            <p className="mt-2 text-sm text-[#6B6058]">
              You haven&apos;t enrolled in a course yet.
            </p>
            <Link href="/learn" className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#D9531E]">
              Browse Mwanga Courses <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="flex items-center gap-2 font-bold">
              <Clock className="h-5 w-5 text-[#1F7A70]" /> Recent Activity
            </h2>
            <p className="mt-2 text-sm text-[#6B6058]">No recent bookings or reviews.</p>
            <Link href="/workers" className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#1F7A70]">
              Explore Workers <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
