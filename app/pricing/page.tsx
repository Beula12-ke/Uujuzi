import React from "react";
import Link from "next/link";
import { Check } from "lucide-react";

const PLANS = [
  { name: "Free", price: "KSh 0", period: "forever", features: ["Public worker profile", "Up to 3 course previews", "Basic client messaging"], cta: "Get Started" },
  { name: "Pro", price: "KSh 499", period: "/month", features: ["All Mwanga courses", "Priority search visibility", "Skill badges & certificates", "Mwanga AI Tutor unlimited"], cta: "Go Pro", featured: true },
  { name: "Premium", price: "KSh 999", period: "/month", features: ["Everything in Pro", "ID verification fast-track", "Featured profile badge", "M-Pesa escrow protection"], cta: "Go Premium" },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-[#FAF8F5] px-4 py-14">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <h1 className="text-3xl font-extrabold sm:text-4xl">Simple, Honest <span className="text-[#E86C2C]">Pricing</span></h1>
          <p className="mt-2 text-sm text-[#6B6058]">Pay via M-Pesa anytime. Cancel anytime.</p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {PLANS.map((p) => (
            <div key={p.name} className={`rounded-3xl bg-white p-7 shadow-sm border ${p.featured ? "border-[#E86C2C] ring-2 ring-[#E86C2C]/20" : "border-black/5"}`}>
              {p.featured && <span className="rounded-full bg-[#FDF0D5] px-3 py-1 text-xs font-bold text-[#B45309]">Most Popular</span>}
              <h2 className="mt-3 text-xl font-extrabold">{p.name}</h2>
              <p className="mt-2 text-3xl font-extrabold text-[#D9531E]">{p.price}<span className="text-sm font-medium text-[#6B6058]"> {p.period}</span></p>
              <ul className="mt-5 space-y-2.5 text-sm text-[#5C524A]">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 text-[#1F7A70]" /> {f}</li>
                ))}
              </ul>
              <Link href="/signup" className={`mt-6 block rounded-xl py-3 text-center text-sm font-bold ${p.featured ? "bg-gradient-to-r from-[#D9531E] to-[#F4B93E] text-[#1E1208]" : "bg-[#1E1B18] text-white"}`}>
                {p.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
