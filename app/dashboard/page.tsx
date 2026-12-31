"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ProfileEditor } from "@/components/ProfileEditor";
import { NotificationBell } from "@/components/NotificationBell";
import { createClient } from "@/lib/supabase/client";
import {
  BadgeCheck, BookOpen, Shield, Star, Clock, ArrowRight, LogOut,
  Calendar, Wallet, UserCog
} from "lucide-react";

export default function DashboardPage() {
  const router = useRouter();
  const supabase = createClient();
  const [profile, setProfile] = useState<any>(null);
  const [enrollments, setEnrollments] = useState<any[]>([]);
  const [bookings, setBookings] = useState<any[]>([]);
  const [payments, setPayments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.push("/login"); return; }

      const { data: prof } = await supabase.from("profiles").select("*").eq("id", user.id).single();
      if (!prof) { setLoading(false); return; }
      if (!prof.is_approved) { router.push("/pending-approval"); return; }

      setProfile(prof);

      const [{ data: enr }, { data: bks }, { data: pays }] = await Promise.all([
        supabase.from("enrollments").select("*, courses(title,tag)").eq("profile_id", user.id),
        supabase.from("bookings").select("*").or(`client_id.eq.${user.id},worker_id.eq.${user.id}`).order("created_at", { ascending: false }).limit(5),
        supabase.from("payments").select("*").eq("profile_id", user.id).order("created_at", { ascending: false }).limit(5),
      ]);
      setEnrollments(enr ?? []);
      setBookings(bks ?? []);
      setPayments(pays ?? []);
      setLoading(false);
    }
    load();
  }, []);

  async function logout() {
    await supabase.auth.signOut();
    router.push("/login");
  }

  if (loading) return <div className="p-10 text-center text-sm text-[#6B6058]">Loading dashboard...</div>;
  if (!profile) return <div className="p-10 text-center text-sm text-[#6B6058]">Profile not found.</div>;

  return (
    <div className="min-h-screen bg-[#FAF8F5] px-4 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-extrabold text-[#1E1B18]">Worker Dashboard</h1>
          <div className="flex items-center gap-2">
            <NotificationBell />
            {profile.is_admin && (
              <Link href="/admin" className="flex items-center gap-1.5 rounded-xl bg-[#2B7A78] px-4 py-2 text-sm font-bold text-white hover:bg-[#236562]">
                <UserCog className="h-4 w-4" /> Admin Console
              </Link>
            )}
            <button onClick={logout} className="flex items-center gap-1.5 rounded-xl border border-black/10 bg-white px-4 py-2 text-sm font-semibold text-[#5C524A] hover:bg-gray-50">
              <LogOut className="h-4 w-4" /> Sign Out
            </button>
          </div>
        </div>

        <div className="mt-6 rounded-3xl bg-gradient-to-r from-[#2A1810] to-[#6E2C14] p-8 text-white">
          <p className="text-xs uppercase tracking-wide text-[#F7B944]">Worker Dashboard</p>
          <h2 className="mt-2 text-3xl font-extrabold">Karibu, {profile.full_name}</h2>
          <p className="mt-1 text-white/75">
            Trade: <span className="font-semibold text-white">{profile.trade}</span> • {profile.county}
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/workers" className="rounded-xl bg-[#F4B93E] px-5 py-2.5 text-sm font-bold text-[#1E1208]">Find Opportunities</Link>
            <Link href="/learn" className="rounded-xl border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold">Continue Learning</Link>
            <Link href={`/workers/${profile.id}`} className="rounded-xl border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold">View My Public Profile</Link>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/dashboard/profile" className="rounded-xl bg-[#E86C2C] px-5 py-2.5 text-sm font-bold text-white">Edit Profile</Link>
          <Link href="/dashboard/bookings" className="relative rounded-xl bg-[#1F7A70] px-5 py-2.5 text-sm font-bold text-white">
            My Bookings
            {bookings.filter((b: any) => b.status === "pending").length > 0 && (
              <span className="ml-2 rounded-full bg-white/25 px-2 py-0.5 text-xs">{bookings.filter((b: any) => b.status === "pending").length}</span>
            )}
          </Link>
          <Link href="/dashboard/notifications" className="rounded-xl bg-[#2B7A78] px-5 py-2.5 text-sm font-bold text-white">Notifications</Link>
        </div>

        <ProfileEditor profile={profile} onSaved={setProfile} />

        {(() => {
          const checks = [
            { label: "Complete your profile bio", done: !!profile.bio },
            { label: "Add your hourly rate", done: (profile.hourly_rate || 0) > 0 },
            { label: "Get ID verified", done: !!profile.id_verified },
            { label: "Enroll in a Mwanga course", done: enrollments.length > 0 },
          ];
          const completion = Math.round((checks.filter((c) => c.done).length / checks.length) * 100);
          return (
            <div className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="font-bold">Profile strength</h2>
                <span className="text-sm font-bold text-[#1F7A70]">{completion}%</span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-black/10">
                <div className="h-full bg-gradient-to-r from-[#E86C2C] to-[#F4B93E]" style={{ width: `${completion}%` }} />
              </div>
              <ul className="mt-4 space-y-2 text-sm">
                {checks.map((c) => (
                  <li key={c.label} className="flex items-center gap-2">
                    <span className={`inline-flex h-4 w-4 items-center justify-center rounded-full ${c.done ? "bg-[#1F7A70] text-white" : "border border-black/20"}`}>
                      {c.done && "✓"}
                    </span>
                    <span className={c.done ? "text-[#6B6058] line-through" : ""}>{c.label}</span>
                  </li>
                ))}
              </ul>
              <Link href="/dashboard/profile" className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#D9531E]">
                Edit full profile <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          );
        })()}

        <div className="mt-6 grid gap-4 sm:grid-cols-4">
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
          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <Wallet className="h-5 w-5 text-[#2B7A78]" />
            <p className="mt-2 text-sm text-[#6B6058]">Payments</p>
            <p className="text-lg font-bold">{payments.length}</p>
          </div>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="flex items-center gap-2 font-bold"><BookOpen className="h-5 w-5 text-[#E86C2C]" /> My Learning</h2>
            {enrollments.length === 0 ? (
              <>
                <p className="mt-2 text-sm text-[#6B6058]">You haven&apos;t enrolled in a course yet.</p>
                <Link href="/learn" className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#D9531E]">
                  Browse Mwanga Courses <ArrowRight className="h-4 w-4" />
                </Link>
              </>
            ) : (
              <ul className="mt-3 space-y-3">
                {enrollments.map((e) => (
                  <li key={e.id} className="rounded-xl bg-[#FDF6E9] p-3">
                    <div className="flex items-center justify-between text-sm font-semibold">
                      <span>{e.courses?.title}</span>
                      <span className="text-[#1F7A70]">{e.progress_percent}%</span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-black/10">
                      <div className="h-full bg-[#E86C2C]" style={{ width: `${e.progress_percent}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="flex items-center gap-2 font-bold"><Calendar className="h-5 w-5 text-[#1F7A70]" /> Recent Bookings</h2>
            {bookings.length === 0 ? (
              <p className="mt-2 text-sm text-[#6B6058]">No bookings yet.</p>
            ) : (
              <ul className="mt-3 space-y-3 text-sm">
                {bookings.map((b) => (
                  <li key={b.id} className="flex items-center justify-between rounded-xl border border-black/5 p-3">
                    <div>
                      <p className="font-semibold">{b.trade}</p>
                      <p className="text-xs text-[#6B6058]">{b.location || "Nairobi"}</p>
                    </div>
                    <span className="rounded-full bg-[#E6F4F1] px-2.5 py-0.5 text-xs font-bold capitalize text-[#1F7A70]">{b.status}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
