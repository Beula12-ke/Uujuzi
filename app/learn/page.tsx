"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { BookOpen, Clock, Video, Mic, Award, ArrowRight, Check } from "lucide-react";

export default function LearnPage() {
  const supabase = createClient();
  const [courses, setCourses] = useState<any[]>([]);
  const [enrolled, setEnrolled] = useState<Record<string, boolean>>({});
  const [userId, setUserId] = useState<string | null>(null);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser();
      setUserId(user?.id ?? null);

      const { data: c } = await supabase.from("courses").select("*").order("created_at");
      setCourses(c ?? []);

      if (user) {
        const { data: e } = await supabase.from("enrollments").select("course_id").eq("profile_id", user.id);
        const map: Record<string, boolean> = {};
        (e ?? []).forEach((row) => { map[row.course_id] = true; });
        setEnrolled(map);
      }
    }
    load();
  }, []);

  async function enroll(courseId: string) {
    if (!userId) { window.location.href = "/login"; return; }
    const { error } = await supabase.from("enrollments").insert({
      profile_id: userId,
      course_id: courseId,
      progress_percent: 0,
    });
    if (error && !error.message.includes("duplicate")) {
      setMsg(error.message);
      return;
    }
    setEnrolled((m) => ({ ...m, [courseId]: true }));
    setMsg("Enrolled! Start your first lesson anytime.");
  }

  return (
    <div className="min-h-screen bg-[#FDF6E9] px-4 py-12">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-bold uppercase text-[#7A4F0B]">Mwanga Learning Hub</p>
        <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">
          Invest in <span className="text-[#E86C2C]">Yourself</span>
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#6B6058]">
          Learn by video or voice in Swahili &amp; English. Earn certificates that open doors.
        </p>

        {msg && <div className="mt-4 rounded-xl bg-[#E6F4F1] px-4 py-3 text-sm text-[#1F7A70]">{msg}</div>}

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            { icon: Video, title: "Watch", sub: "Visual learning" },
            { icon: Mic, title: "Listen", sub: "Voice lessons" },
            { icon: Award, title: "Achieve", sub: "Earn badges" },
          ].map((x) => {
            const Icon = x.icon;
            return (
              <div key={x.title} className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FDF0D5] text-[#E86C2C]">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold">{x.title}</h3>
                  <p className="text-xs text-[#6B6058]">{x.sub}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {courses.map((c) => (
            <div key={c.id} className="rounded-2xl bg-white p-6 shadow-sm border border-black/5">
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#F4A623] to-[#E86C2C] text-white">
                  <BookOpen className="h-5 w-5" />
                </div>
                <span className="rounded-full bg-[#E6F4F1] px-2.5 py-0.5 text-xs font-semibold text-[#1F7A70]">{c.tag}</span>
              </div>
              <h3 className={`mt-4 text-lg font-bold ${c.title === "Client Communication" ? "text-[#D9531E]" : ""}`}>{c.title}</h3>
              <p className="mt-1 text-sm text-[#6B6058]">{c.description}</p>
              <div className="mt-4 flex items-center gap-2 text-xs text-[#8A7F76]">
                <Clock className="h-3.5 w-3.5" /> {c.duration_hours} hours · {c.lessons_count} lessons
              </div>
              <button
                onClick={() => enroll(c.id)}
                disabled={!!enrolled[c.id]}
                className={`mt-5 w-full rounded-xl py-2.5 text-sm font-extrabold transition ${
                  enrolled[c.id]
                    ? "bg-[#E6F4F1] text-[#1F7A70]"
                    : "bg-[#F4B93E] text-[#1E1208] hover:bg-[#e5a92d]"
                }`}
              >
                {enrolled[c.id] ? (
                  <span className="inline-flex items-center gap-1.5"><Check className="h-4 w-4" /> Enrolled</span>
                ) : (
                  "Start Course"
                )}
              </button>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link href="/signup" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#E8501A] to-[#F4B93E] px-7 py-3.5 font-extrabold text-[#1E1208]">
            Start Learning Today <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
