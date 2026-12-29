import React from "react";
import { Shield, Eye, Lock, Award } from "lucide-react";
export default function TrustPage() {
  return (
    <div className="min-h-screen bg-[#FAF8F5] px-4 py-14">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-extrabold">Trust &amp; <span className="text-[#1F7A70]">Safety</span></h1>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {[
            { icon: Shield, t: "ID Verification", d: "National ID checks for real identity." },
            { icon: Award, t: "Skill Badges", d: "Certificates from completed courses." },
            { icon: Eye, t: "Verified Reviews", d: "Only real clients can leave reviews." },
            { icon: Lock, t: "Safe Payments", d: "M-Pesa escrow protection." },
          ].map((x) => {
            const Icon = x.icon;
            return (
              <div key={x.t} className="rounded-2xl bg-white p-6 shadow-sm">
                <Icon className="h-6 w-6 text-[#1F7A70]" />
                <h2 className="mt-3 font-bold">{x.t}</h2>
                <p className="mt-1 text-sm text-[#6B6058]">{x.d}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
