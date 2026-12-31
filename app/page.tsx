"use client";
import React, { useState } from "react";
import Link from "next/link";
import {
  Shield, Wrench, Zap, Car, Hammer, Scissors, Home, Sparkles,
  Flower2, Heart, User, BadgeCheck, BookOpen, Handshake,
  Eye, Lock, Video, Mic, Award, Clock, ArrowRight, Phone, Mail,
  MapPin, Star, Fingerprint
} from "lucide-react";
import { NotificationBell } from "@/components/NotificationBell";

const TRADES = [
  { name: "Fundi", desc: "Plumbing & repairs", icon: Wrench, color: "bg-[#E86C2C]" },
  { name: "Electrician", desc: "Electrical work", icon: Zap, color: "bg-[#F4B93E]" },
  { name: "Mechanic", desc: "Vehicle repairs", icon: Car, color: "bg-[#2B7A78]" },
  { name: "Mason", desc: "Construction", icon: Hammer, color: "bg-[#E86C2C]" },
  { name: "Tailor", desc: "Clothing & alterations", icon: Scissors, color: "bg-[#2E8B57]" },
  { name: "House Help", desc: "Domestic work", icon: Home, color: "bg-gradient-to-br from-[#F4A623] to-[#E86C2C]" },
  { name: "Security", desc: "Guard services", icon: Shield, color: "bg-[#6B6B6B]" },
  { name: "Cleaner", desc: "Cleaning services", icon: Sparkles, color: "bg-[#2E8B57]" },
  { name: "Gardener", desc: "Landscaping", icon: Flower2, color: "bg-[#3A9B6B]" },
  { name: "Caregiver", desc: "Care services", icon: Heart, color: "bg-gradient-to-br from-[#C85A2B] to-[#4B7A6B]" },
];

const STEPS = [
  { n: "1", title: "Share Your Story", desc: "Create your professional profile. Showcase your skills, experience, and the quality work you do.", icon: User, color: "bg-[#D9531E]" },
  { n: "2", title: "Build Your Reputation", desc: "Get verified and earn badges. Let your work history speak for itself.", icon: BadgeCheck, color: "bg-[#2B7A78]" },
  { n: "3", title: "Keep Growing", desc: "Access courses in your language. Learn by voice or video. Earn certificates that matter.", icon: BookOpen, color: "bg-[#F4B93E]" },
  { n: "4", title: "Connect with Opportunity", desc: "Meet clients who value skilled work. Build lasting professional relationships.", icon: Handshake, color: "bg-[#2E8B57]" },
];

const COURSES = [
  { tag: "Certificate", title: "Master Your Trade", desc: "Technical skills to excel in your craft", hours: "2 hours", lessons: "8 lessons" },
  { tag: "Badge", title: "Client Communication", desc: "Build trust and lasting relationships", hours: "1 hour", lessons: "5 lessons", highlight: true },
  { tag: "Certificate", title: "Know Your Rights", desc: "Understand your rights as a worker", hours: "1 hour", lessons: "5 lessons" },
];

export default function HomePage() {
  const [aiOpen, setAiOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1E1B18] font-sans">
      <header className="sticky top-0 z-50 border-b border-black/5 bg-[#F7F1EB]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-4 sm:px-10">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#F4A623] to-[#E86C2C] text-xl font-extrabold text-white shadow-sm">
              U
            </div>
            <span className="text-2xl font-extrabold tracking-tight text-[#2B1E16]">Ujuuzi</span>
          </Link>

          <nav className="hidden items-center gap-10 text-base font-medium text-[#5C524A] md:flex">
            <Link href="/workers" className="hover:text-[#D9531E] transition">Find Workers</Link>
            <Link href="/learn" className="hover:text-[#D9531E] transition">Learn</Link>
            <button onClick={() => setAiOpen(true)} className="hover:text-[#D9531E] transition">AI Tutor</button>
            <Link href="/pricing" className="hover:text-[#D9531E] transition">Pricing</Link>
          </nav>

          <div className="flex items-center gap-4">
            <NotificationBell />
            <Link href="/login" className="flex items-center gap-2 text-base font-semibold text-[#2B1E16] hover:text-[#D9531E] px-3 py-2 transition">
              <User className="h-5 w-5" /> Sign In
            </Link>
            <Link href="/signup" className="rounded-xl bg-[#D9531E] px-6 py-3 text-base font-bold text-white shadow-sm hover:bg-[#b84316] transition">
              Sign Up
            </Link>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden bg-[#2B160D] text-white">
        <div className="absolute inset-0">
          <img
            src="/hero-worker.jpg"
            alt="Skilled Kenyan tradesman"
            className="h-full w-full object-cover object-[64%_center] brightness-110 saturate-105 contrast-105"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#3A1D10]/95 from-0% via-[#3A1D10]/50 via-34% to-transparent to-46%" />

          <div className="absolute inset-0 bg-gradient-to-l from-[#F4A623]/15 via-transparent to-transparent" />

          <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#1E0F08]/40 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1440px] px-6 pt-16 pb-44 sm:px-10 lg:pt-24 lg:pb-52">
          <div className="max-w-[500px] lg:max-w-[540px]">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#4A2511]/85 px-5 py-2 text-sm font-semibold text-[#F7B944] ring-1 ring-[#F4A623]/30 backdrop-blur-sm">
              <Shield className="h-4 w-4" />
              Empowering 10,000+ skilled professionals
            </div>

            <h1 className="mt-6 text-4xl font-black leading-[1.03] tracking-tight sm:text-5xl lg:text-[64px]">
              Your Skills.{" "}
              <span className="bg-gradient-to-r from-[#F05A22] to-[#F59E0B] bg-clip-text text-transparent">
                Your
              </span>
              <br />
              <span className="bg-gradient-to-r from-[#F05A22] via-[#F59E0B] to-[#FBBF24] bg-clip-text text-transparent">
                Identity.
              </span>{" "}
              Your
              <br />
              Future.
            </h1>

            <p className="mt-5 max-w-[450px] text-base leading-relaxed text-white/95 sm:text-lg">
              You&apos;ve earned your skills through years of dedication. Now let the world see your talent and connect with clients who value quality work.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/signup"
                className="inline-flex items-center gap-3 rounded-2xl bg-gradient-to-r from-[#F05A22] via-[#F48C2A] to-[#F5B935] px-7 py-3.5 text-base font-extrabold text-[#1A0F0A] shadow-xl transition hover:brightness-105 focus:outline-none focus:ring-2 focus:ring-[#F7B944] sm:text-lg"
              >
                Start Building Your Profile <ArrowRight className="h-5 w-5 stroke-[2.5]" />
              </Link>

              <button
                onClick={() => setAiOpen(true)}
                className="inline-flex items-center gap-2.5 rounded-2xl border border-white/40 bg-white/[0.08] px-7 py-3.5 text-base font-bold text-white ring-1 ring-white/25 backdrop-blur-md transition hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/60 sm:text-lg"
              >
                <Mic className="h-5 w-5 text-white" /> Ask Mwanga AI
              </button>
            </div>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 z-10 border-t border-white/10 bg-gradient-to-r from-[#1A0D07]/80 via-[#1A0D07]/20 to-transparent">
          <div className="mx-auto flex max-w-[1440px] items-center gap-6 px-6 py-5 sm:px-10">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#F59E0B] to-[#E85D1A] text-white ring-2 ring-[#1A0D07]"
                >
                  <Star className="h-4 w-4 fill-white text-white" />
                </div>
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1 text-[#FBBF24]">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="h-4 w-4 fill-[#FBBF24] text-[#FBBF24]" />
                ))}
              </div>
              <p className="mt-1 text-sm text-white/85">Rated 4.9 by fellow professionals</p>
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10">
        <div className="text-center">
          <h2 className="text-4xl font-extrabold sm:text-5xl">
            Find Your <span className="text-[#E86C2C]">Trade</span>
          </h2>
          <p className="mx-auto mt-4 max-w-[600px] text-lg text-[#6B6058]">
            Every skill matters. Every worker has value. Find your category and start building your profile.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
          {TRADES.map((t) => {
            const Icon = t.icon;
            return (
              <Link
                key={t.name}
                href={`/workers?trade=${encodeURIComponent(t.name)}`}
                className="group flex flex-col items-center rounded-2xl border border-black/5 bg-white px-5 py-8 text-center shadow-[0_6px_24px_rgba(0,0,0,0.06)] transition hover:-translate-y-0.5 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#E86C2C]/50"
              >
                <div className={`flex h-16 w-16 items-center justify-center rounded-2xl ${t.color} text-white shadow-sm`}>
                  <Icon className="h-8 w-8" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-[#1E1B18]">{t.name}</h3>
                <p className="mt-1.5 text-sm text-[#6B6058]">{t.desc}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="bg-[#F4EFE6] py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10">
          <div className="text-center">
            <h2 className="text-4xl font-extrabold sm:text-5xl">
              Your Path to <span className="text-[#E86C2C]">Recognition</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-[#6B6058]">
              Simple steps to build your professional reputation. Works on any phone. Just speakâ€”we understand Swahili and English.
            </p>
          </div>

          <div className="relative mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="pointer-events-none absolute left-[12%] right-[12%] top-[62px] z-0 hidden h-[2px] bg-[#E86C2C]/20 lg:block" />

            {STEPS.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.n} className="relative z-10 overflow-hidden rounded-2xl bg-white p-7 shadow-sm">
                  <span className="pointer-events-none absolute right-4 top-3 text-7xl font-black text-[#F4EFE6]/90 select-none">
                    {s.n}
                  </span>
                  <div className={`relative flex h-14 w-14 items-center justify-center rounded-xl ${s.color} text-white`}>
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="relative mt-5 text-xl font-bold text-[#1E1B18]">{s.title}</h3>
                  <p className="relative mt-2.5 text-[15px] leading-7 text-[#6B6058]">{s.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#E6F4F1] px-4 py-1.5 text-sm font-bold text-[#1F6F68]">
              <Shield className="h-4 w-4" /> Built on Trust
            </span>
            <h2 className="mt-5 text-4xl font-extrabold sm:text-5xl lg:text-[42px]">
              Your Reputation is <span className="text-[#1F7A70]">Your Power</span>
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-[#6B6058]">
              In the informal sector, trust is everything. Ujuuzi helps you build a verified digital reputation that travels with you. Clients can see your real skills, real experience, and real reviews.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-5">
              <div className="rounded-2xl border border-[#D9E6E3] bg-[#EDF5F3] p-6 text-center">
                <div className="text-4xl font-extrabold text-[#1F7A70]">98%</div>
                <div className="mt-1.5 text-sm text-[#6B6058]">Verification rate</div>
              </div>
              <div className="rounded-2xl border border-[#D9E6E3] bg-[#EDF5F3] p-6 text-center">
                <div className="text-4xl font-extrabold text-[#1F7A70]">4.8â˜…</div>
                <div className="mt-1.5 text-sm text-[#6B6058]">Average rating</div>
              </div>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {[
              { title: "ID Verified", desc: "National ID verification for real identity", icon: Fingerprint },
              { title: "Skill Badges", desc: "Earn certificates from completed courses", icon: Award },
              { title: "Verified Reviews", desc: "Only real clients can leave reviews", icon: Eye },
              { title: "Safe Payments", desc: "Secure M-Pesa integration", icon: Lock },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-2xl border border-[#D9E6E3] bg-white p-7 shadow-sm">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E6F4F1] text-[#1F7A70]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-[#1E1B18]">{item.title}</h3>
                  <p className="mt-2 text-base text-[#6B6058]">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#FDF6E9] py-20">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#FBE8C4] px-4 py-1.5 text-sm font-bold text-[#7A4F0B]">
              <Sparkles className="h-4 w-4" /> Mwanga Learning Hub
            </span>
            <h2 className="mt-5 text-4xl font-extrabold sm:text-5xl">
              Invest in <span className="bg-gradient-to-r from-[#E86C2C] to-[#F4B93E] bg-clip-text text-transparent">Yourself</span>
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-lg text-[#6B6058]">
              Your skills are valuable. Our courses help you grow professionallyâ€”learn new techniques, earn recognized certificates, and open doors to better opportunities.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {[
              { icon: Video, title: "Watch", sub: "Visual learning", bg: "bg-[#FDE8E0]", fg: "text-[#D9531E]" },
              { icon: Mic, title: "Listen", sub: "Voice lessons", bg: "bg-[#FEF3C7]", fg: "text-[#B45309]" },
              { icon: Award, title: "Achieve", sub: "Earn badges", bg: "bg-[#E6F4F1]", fg: "text-[#1F7A70]" },
            ].map((x) => {
              const Icon = x.icon;
              return (
                <div key={x.title} className="flex flex-col items-center rounded-2xl bg-white px-6 py-8 text-center shadow-sm">
                  <div className={`flex h-14 w-14 items-center justify-center rounded-full ${x.bg} ${x.fg}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-base font-bold">{x.title}</h3>
                  <p className="mt-1 text-xs text-[#6B6058]">{x.sub}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {COURSES.map((c) => (
              <div key={c.title} className="rounded-2xl border border-black/5 bg-white p-7 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#F4A623] to-[#E86C2C] text-white">
                    <BookOpen className="h-6 w-6" />
                  </div>
                  <span className="rounded-full bg-[#E6F4F1] px-2.5 py-0.5 text-xs font-semibold text-[#1F7A70]">
                    {c.tag}
                  </span>
                </div>
                <h3 className={`mt-5 text-xl font-bold ${c.highlight ? "text-[#D9531E]" : "text-[#1E1B18]"}`}>
                  {c.title}
                </h3>
                <p className="mt-2 text-base text-[#6B6058]">{c.desc}</p>
                <div className="mt-5 flex items-center gap-4 text-sm text-[#8A7F76]">
                  <Clock className="h-4 w-4" /> <span>{c.hours}</span> <span>{c.lessons}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/learn"
              className="inline-flex items-center gap-2.5 rounded-xl bg-[#F4B93E] px-9 py-4 text-lg font-extrabold text-[#1E1208] shadow-sm transition hover:bg-[#e5a92d] focus:outline-none focus:ring-2 focus:ring-[#E86C2C]"
            >
              Start Learning Today <ArrowRight className="h-5 w-5" />
            </Link>
            <p className="mt-4 text-xs text-[#6B6058]">Courses included with subscription â€¢ Works on any phone</p>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-[#D9531E] via-[#C84B1A] to-[#7A2E12] py-20 text-center text-white">
        <div className="mx-auto max-w-4xl px-6">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20">
            <Sparkles className="h-7 w-7 text-white" />
          </div>
          <h2 className="mt-5 text-4xl font-extrabold sm:text-5xl">Your Skills Deserve Recognition</h2>
          <p className="mt-4 text-lg text-white/85">
            Join a community of skilled professionals who are being recognized for their expertise. Build your reputation, learn new skills, and connect with clients who appreciate quality work.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-5">
            <Link
              href="/signup"
              className="inline-flex items-center gap-2.5 rounded-xl bg-white px-9 py-4 text-lg font-bold text-[#C84B1A] shadow transition hover:bg-white/90 focus:outline-none focus:ring-2 focus:ring-white"
            >
              <Sparkles className="h-5 w-5" /> Join the Community
            </Link>
            <Link
              href="/learn"
              className="inline-flex items-center gap-2.5 rounded-xl border border-white/40 bg-white/10 px-9 py-4 text-lg font-bold text-white transition hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/60"
            >
              Explore Learning <ArrowRight className="h-5 w-5" />
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm text-white/85">
            <span>ðŸ“± Works on any phone</span>
            <span>ðŸ“¶ Saves your data</span>
            <span>ðŸŽ™ï¸ Voice-first design</span>
            <span>ðŸ”’ Your privacy protected</span>
          </div>
        </div>
      </section>

      <footer className="bg-[#1E1612] text-[#D6CCC4]">
        <div className="mx-auto max-w-[1440px] px-6 py-14 sm:px-10">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <h3 className="text-2xl font-extrabold text-[#E86C2C]">Ujuuzi</h3>
              <p className="mt-4 max-w-[280px] text-sm leading-relaxed text-white/70">
                Empowering Kenya&apos;s informal workers with digital identity, skills, and opportunities.
              </p>
              <p className="mt-5 flex items-center gap-2 text-xs text-white/60">
                <MapPin className="h-4 w-4" /> Nairobi, Kenya
              </p>
            </div>

            <div>
              <h4 className="text-base font-bold text-white">For Workers</h4>
              <ul className="mt-4 space-y-3 text-sm text-white/70">
                <li><Link href="/signup" className="hover:text-white transition">Create Profile</Link></li>
                <li><Link href="/workers" className="hover:text-white transition">Find Work</Link></li>
                <li><Link href="/learn" className="hover:text-white transition">Learn Skills</Link></li>
                <li><Link href="/pricing" className="hover:text-white transition">Pricing</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-base font-bold text-white">For Clients</h4>
              <ul className="mt-4 space-y-3 text-sm text-white/70">
                <li><Link href="/workers" className="hover:text-white transition">Find Workers</Link></li>
                <li><Link href="/how-it-works" className="hover:text-white transition">How It Works</Link></li>
                <li><Link href="/trust" className="hover:text-white transition">Trust &amp; Safety</Link></li>
                <li><Link href="/pricing" className="hover:text-white transition">Pricing</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-base font-bold text-white">Contact</h4>
              <ul className="mt-4 space-y-4 text-sm text-white/70">
                <li className="flex items-center gap-2.5"><Phone className="h-4 w-4" /> +254 700 000 000</li>
                <li className="flex items-center gap-2.5"><Mail className="h-4 w-4" /> hello@ujuuzi.co.ke</li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between border-t border-white/10 pt-6 text-xs text-white/50">
            <p>
              Â© 2025 Ujuuzi. Built with{" "}
              <Heart className="inline h-4 w-4 fill-[#F87171] text-[#F87171]" /> for Kenya&apos;s workers.
            </p>
            <div className="flex gap-6">
              <Link href="/privacy" className="hover:text-white/80 transition">Privacy</Link>
              <Link href="/terms" className="hover:text-white/80 transition">Terms</Link>
              <Link href="/help" className="hover:text-white/80 transition">Help</Link>
            </div>
          </div>
        </div>
      </footer>

      {aiOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-7 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-[#1E1B18]">Ask Mwanga AI</h3>
              <button
                onClick={() => setAiOpen(false)}
                aria-label="Close AI modal"
                className="text-sm text-gray-500 hover:text-black"
              >
                Close
              </button>
            </div>
            <p className="mt-2 text-sm text-[#6B6058]">Voice or text â€¢ Swahili &amp; English supported</p>
            <Link
              href="/ai"
              className="mt-5 block w-full rounded-xl bg-gradient-to-r from-[#E8501A] to-[#F4B93E] py-3.5 text-center text-base font-bold text-[#1E1208] transition hover:brightness-105"
            >
              Open Mwanga AI
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
