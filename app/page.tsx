"use client";
import React, { useState } from "react";
import Link from "next/link";
import {
  Shield, Wrench, Zap, Car, Hammer, Scissors, Home, Sparkles,
  Flower2, Heart, UserPlus, BadgeCheck, BookOpen, Handshake,
  Eye, Lock, Video, Mic, Award, Clock, ArrowRight, Phone, Mail,
  MapPin, Star
} from "lucide-react";

const TRADES = [
  { name: "Fundi", desc: "Plumbing & repairs", icon: Wrench, color: "bg-[#E86C2C]" },
  { name: "Electrician", desc: "Electrical work", icon: Zap, color: "bg-[#F4B93E]" },
  { name: "Mechanic", desc: "Vehicle repairs", icon: Car, color: "bg-[#2B7A78]" },
  { name: "Mason", desc: "Construction", icon: Hammer, color: "bg-[#E86C2C]" },
  { name: "Tailor", desc: "Clothing & alterations", icon: Scissors, color: "bg-[#2E8B57]" },
  { name: "House Help", desc: "Domestic work", icon: Home, color: "bg-[#E68A2E]" },
  { name: "Security", desc: "Guard services", icon: Shield, color: "bg-[#6B6B6B]" },
  { name: "Cleaner", desc: "Cleaning services", icon: Sparkles, color: "bg-[#2E8B57]" },
  { name: "Gardener", desc: "Landscaping", icon: Flower2, color: "bg-[#3A9B6B]" },
  { name: "Caregiver", desc: "Care services", icon: Heart, color: "bg-gradient-to-br from-[#C85A2B] to-[#4B7A6B]" },
];

const STEPS = [
  { n: "1", title: "Share Your Story", desc: "Create your professional profile. Showcase your skills, experience, and the quality work you do.", icon: UserPlus, color: "bg-[#D9531E]" },
  { n: "2", title: "Build Your Reputation", desc: "Get verified and earn badges. Let your work history speak for itself.", icon: BadgeCheck, color: "bg-[#2B7A78]" },
  { n: "3", title: "Keep Growing", desc: "Access courses in your language. Learn by voice or video. Earn certificates that matter.", icon: BookOpen, color: "bg-[#F4B93E]" },
  { n: "4", title: "Connect with Opportunity", desc: "Meet clients who value skilled work. Build lasting professional relationships.", icon: Handshake, color: "bg-[#2E8B57]" },
];

const COURSES = [
  { tag: "Certificate", title: "Master Your Trade", desc: "Technical skills to excel in your craft", meta: "2 hours  8 lessons" },
  { tag: "Badge", title: "Client Communication", desc: "Build trust and lasting relationships", meta: "1 hour  5 lessons", highlight: true },
  { tag: "Certificate", title: "Know Your Rights", desc: "Understand your rights as a worker", meta: "1 hour  5 lessons" },
];

export default function HomePage() {
  const [aiOpen, setAiOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1E1B18] font-sans">
      {/* STICKY NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-black/5 bg-[#F7F1EB]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#F4A623] to-[#E86C2C] text-lg font-extrabold text-white shadow-sm">
              U
            </div>
            <span className="text-xl font-extrabold tracking-tight text-[#2B1E16]">Ujuuzi</span>
          </Link>

          <nav className="hidden items-center gap-8 text-sm font-medium text-[#5C524A] md:flex">
            <Link href="/workers" className="hover:text-[#D9531E] transition">Find Workers</Link>
            <Link href="/learn" className="hover:text-[#D9531E] transition">Learn</Link>
            <button onClick={() => setAiOpen(true)} className="hover:text-[#D9531E] transition">AI Tutor</button>
            <Link href="/pricing" className="hover:text-[#D9531E] transition">Pricing</Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/login" className="flex items-center gap-1.5 text-sm font-semibold text-[#2B1E16] hover:text-[#D9531E] px-3 py-2">
              <UserPlus className="h-4 w-4" /> Sign In
            </Link>
            <Link href="/signup" className="rounded-xl bg-[#D9531E] px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#b84316] transition">
              Sign Up
            </Link>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#2A1810] via-[#4A2314] to-[#6E2C14] text-white">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-35"
          style={{ backgroundImage: "url('/hero-worker.svg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#24130C]/95 via-[#3D1C10]/85 to-[#5C2512]/70" />

        <div className="relative mx-auto max-w-7xl px-4 pt-14 pb-16 sm:px-6 lg:pt-20">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#F4A623]/15 px-4 py-1.5 text-xs font-semibold text-[#F7B944] ring-1 ring-[#F4A623]/30">
                <Shield className="h-4 w-4" /> Empowering 10,000+ skilled professionals
              </div>

              <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl">
                Your Skills.{" "}
                <span className="bg-gradient-to-r from-[#F05A22] via-[#F59E0B] to-[#FBBF24] bg-clip-text text-transparent">
                  Your Identity.
                </span>{" "}
                Your Future.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
                You&apos;ve earned your skills through years of dedication. Now let the world see your talent and connect with clients who value quality work.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/signup"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#E8501A] to-[#F4B93E] px-7 py-3.5 text-base font-bold text-[#1E1208] shadow-lg hover:opacity-95 transition"
                >
                  Start Building Your Profile <ArrowRight className="h-5 w-5" />
                </Link>
                <button
                  onClick={() => setAiOpen(true)}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-base font-semibold text-white backdrop-blur hover:bg-white/20 transition"
                >
                  <Mic className="h-5 w-5 text-[#F7B944]" /> Ask Mwanga AI
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom hero strip: rating + tools strip */}
        <div className="relative border-t border-white/10 bg-[#1F110B]/75 backdrop-blur-sm">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
            <div className="flex items-center gap-4">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#F5A623] to-[#E86C2C] text-white ring-2 ring-[#2A1810]">
                    <Star className="h-3.5 w-3.5" />
                  </div>
                ))}
              </div>
              <div>
                <div className="flex text-[#FBBF24] text-sm">★★★★★</div>
                <p className="text-xs text-white/80">Rated 4.9 by fellow professionals</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FIND YOUR TRADE */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Find Your <span className="text-[#E86C2C]">Trade</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[#6B6058]">
            Every skill matters. Every worker has value. Find your category and start building your profile.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {TRADES.map((t) => {
            const Icon = t.icon;
            return (
              <Link
                key={t.name}
                href={`/workers?trade=${encodeURIComponent(t.name)}`}
                className="group flex flex-col items-center rounded-2xl border border-black/5 bg-white px-4 py-6 text-center shadow-[0_2px_10px_rgba(0,0,0,0.03)] transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${t.color} text-white shadow-sm`}>
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mt-4 text-base font-bold text-[#1E1B18]">{t.name}</h3>
                <p className="mt-1 text-xs text-[#6B6058]">{t.desc}</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* YOUR PATH TO RECOGNITION */}
      <section className="bg-[#F5EFE8] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold sm:text-4xl">
              Your Path to <span className="text-[#E86C2C]">Recognition</span>
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-[#6B6058]">
              Simple steps to build your professional reputation. Works on any phone. Just speak—we understand Swahili and English.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.n} className="relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm">
                  <span className="pointer-events-none absolute right-3 top-2 text-6xl font-black text-[#F5EFE8] select-none">
                    {s.n}
                  </span>
                  <div className={`relative flex h-12 w-12 items-center justify-center rounded-xl ${s.color} text-white`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="relative mt-4 text-lg font-bold text-[#1E1B18]">{s.title}</h3>
                  <p className="relative mt-2 text-sm leading-relaxed text-[#6B6058]">{s.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BUILT ON TRUST */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F4F1] px-3 py-1 text-xs font-bold text-[#1F6F68]">
              <Shield className="h-3.5 w-3.5" /> Built on Trust
            </span>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Your Reputation is <span className="text-[#1F7A70]">Your Power</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#6B6058]">
              In the informal sector, trust is everything. Ujuuzi helps you build a verified digital reputation that travels with you. Clients can see your real skills, real experience, and real reviews.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-[#EDF5F3] p-5 text-center">
                <div className="text-3xl font-extrabold text-[#1F7A70]">98%</div>
                <div className="mt-1 text-xs text-[#6B6058]">Verification rate</div>
              </div>
              <div className="rounded-2xl bg-[#EDF5F3] p-5 text-center">
                <div className="text-3xl font-extrabold text-[#1F7A70]">4.8★</div>
                <div className="mt-1 text-xs text-[#6B6058]">Average rating</div>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {[
              { title: "ID Verified", desc: "National ID verification for real identity", icon: Shield },
              { title: "Skill Badges", desc: "Earn certificates from completed courses", icon: Award },
              { title: "Verified Reviews", desc: "Only real clients can leave reviews", icon: Eye },
              { title: "Safe Payments", desc: "Secure M-Pesa integration", icon: Lock },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-2xl border border-[#D9E6E3] bg-white p-6 shadow-sm">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E6F4F1] text-[#1F7A70]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-bold text-[#1E1B18]">{item.title}</h3>
                  <p className="mt-1 text-sm text-[#6B6058]">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* MWANGA LEARNING HUB */}
      <section className="bg-[#FDF6E9] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FBE8C4] px-3 py-1 text-xs font-bold text-[#7A4F0B]">
              <Sparkles className="h-3.5 w-3.5" /> Mwanga Learning Hub
            </span>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Invest in <span className="bg-gradient-to-r from-[#E86C2C] to-[#F4B93E] bg-clip-text text-transparent">Yourself</span>
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-[#6B6058]">
              Your skills are valuable. Our courses help you grow professionally—learn new techniques, earn recognized certificates, and open doors to better opportunities.
            </p>
          </div>

          {/* Watch / Listen / Achieve */}
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              { icon: Video, title: "Watch", sub: "Visual learning", bg: "bg-[#FDE8E0]", fg: "text-[#D9531E]" },
              { icon: Mic, title: "Listen", sub: "Voice lessons", bg: "bg-[#FEF3C7]", fg: "text-[#B45309]" },
              { icon: Award, title: "Achieve", sub: "Earn badges", bg: "bg-[#E6F4F1]", fg: "text-[#1F7A70]" },
            ].map((x) => {
              const Icon = x.icon;
              return (
                <div key={x.title} className="flex flex-col items-center rounded-2xl bg-white p-6 text-center shadow-sm">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-full ${x.bg} ${x.fg}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-3 font-bold">{x.title}</h3>
                  <p className="text-xs text-[#6B6058]">{x.sub}</p>
                </div>
              );
            })}
          </div>

          {/* Course Cards */}
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {COURSES.map((c) => (
              <div key={c.title} className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#F4A623] to-[#E86C2C] text-white">
                    <BookOpen className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-[#E6F4F1] px-2.5 py-0.5 text-xs font-semibold text-[#1F7A70]">
                    {c.tag}
                  </span>
                </div>
                <h3 className={`mt-4 text-lg font-bold ${c.highlight ? "text-[#D9531E]" : "text-[#1E1B18]"}`}>
                  {c.title}
                </h3>
                <p className="mt-1 text-sm text-[#6B6058]">{c.desc}</p>
                <div className="mt-4 flex items-center gap-2 text-xs text-[#8A7F76]">
                  <Clock className="h-3.5 w-3.5" /> {c.meta}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/learn"
              className="inline-flex items-center gap-2 rounded-xl bg-[#F4B93E] px-8 py-3.5 text-base font-extrabold text-[#1E1208] shadow-sm hover:bg-[#e5a92d] transition"
            >
              Start Learning Today <ArrowRight className="h-5 w-5" />
            </Link>
            <p className="mt-3 text-xs text-[#6B6058]">Courses included with subscription • Works on any phone</p>
          </div>
        </div>
      </section>

      {/* ORANGE CTA BANNER */}
      <section className="bg-gradient-to-br from-[#D9531E] via-[#C84B1A] to-[#7A2E12] py-16 text-center text-white">
        <div className="mx-auto max-w-3xl px-4">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
            <Sparkles className="h-7 w-7 text-white" />
          </div>
          <h2 className="mt-5 text-3xl font-extrabold sm:text-4xl">Your Skills Deserve Recognition</h2>
          <p className="mt-4 text-white/85">
            Join a community of skilled professionals who are being recognized for their expertise. Build your reputation, learn new skills, and connect with clients who appreciate quality work.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/signup" className="inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 font-bold text-[#C84B1A] shadow hover:bg-white/90">
              <Sparkles className="h-5 w-5" /> Join the Community
            </Link>
            <Link href="/learn" className="inline-flex items-center gap-2 rounded-xl border border-white/40 bg-white/10 px-7 py-3.5 font-bold text-white hover:bg-white/20">
              Explore Learning <ArrowRight className="h-5 w-5" />
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-6 text-xs text-white/85">
            <span>📱 Works on any phone</span>
            <span>📶 Saves your data</span>
            <span>🎙️ Voice-first design</span>
            <span>🔒 Your privacy protected</span>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#1F1612] text-[#D6CCC4]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <div className="grid gap-10 md:grid-cols-4">
            <div>
              <h3 className="text-xl font-extrabold text-[#E86C2C]">Ujuuzi</h3>
              <p className="mt-3 text-sm text-white/70">
                Empowering Kenya&apos;s informal workers with digital identity, skills, and opportunities.
              </p>
              <p className="mt-4 flex items-center gap-2 text-xs text-white/60">
                <MapPin className="h-4 w-4" /> Nairobi, Kenya
              </p>
            </div>

            <div>
              <h4 className="font-bold text-white">For Workers</h4>
              <ul className="mt-3 space-y-2 text-sm text-white/70">
                <li><Link href="/signup">Create Profile</Link></li>
                <li><Link href="/workers">Find Work</Link></li>
                <li><Link href="/learn">Learn Skills</Link></li>
                <li><Link href="/pricing">Pricing</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white">For Clients</h4>
              <ul className="mt-3 space-y-2 text-sm text-white/70">
                <li><Link href="/workers">Find Workers</Link></li>
                <li><Link href="/how-it-works">How It Works</Link></li>
                <li><Link href="/trust">Trust &amp; Safety</Link></li>
                <li><Link href="/pricing">Pricing</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white">Contact</h4>
              <ul className="mt-3 space-y-3 text-sm text-white/70">
                <li className="flex items-center gap-2"><Phone className="h-4 w-4" /> +254 700 000 000</li>
                <li className="flex items-center gap-2"><Mail className="h-4 w-4" /> hello@ujuuzi.co.ke</li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between border-t border-white/10 pt-6 text-xs text-white/50">
            <p>© 2025 Ujuuzi. Built with ♥ for Kenya&apos;s workers.</p>
            <div className="flex gap-5">
              <Link href="/privacy">Privacy</Link>
              <Link href="/terms">Terms</Link>
              <Link href="/help">Help</Link>
            </div>
          </div>
        </div>
      </footer>

      {/* AI TUTOR MODAL */}
      {aiOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#1E1B18]">Ask Mwanga AI</h3>
              <button onClick={() => setAiOpen(false)} className="text-sm text-gray-500 hover:text-black">Close</button>
            </div>
            <p className="mt-1 text-xs text-[#6B6058]">Voice or text • Swahili &amp; English supported</p>
            <textarea
              placeholder="Uliza kuhusu ujuzi wako, kazi, au masomo... (Ask about your trade, jobs, or courses...)"
              className="mt-4 h-28 w-full rounded-xl border border-gray-200 p-3 text-sm outline-none focus:border-[#E86C2C]"
            />
            <button className="mt-3 w-full rounded-xl bg-gradient-to-r from-[#E8501A] to-[#F4B93E] py-3 font-bold text-[#1E1208]">
              Send to Mwanga
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
