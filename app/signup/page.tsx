"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, Eye, EyeOff, Phone, User, Briefcase } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

const TRADES = [
  "Fundi", "Electrician", "Mechanic", "Mason", "Tailor",
  "House Help", "Security", "Cleaner", "Gardener", "Caregiver",
];

export default function SignupPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState<"worker" | "client">("worker");
  const [trade, setTrade] = useState("Fundi");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const supabase = createClient();

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName, phone, trade: role === "client" ? "Client" : trade, role },
      },
    });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    if (!data.session) {
      router.push("/pending-approval");
      return;
    }
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FAF8F5] px-4 py-10">
      <div className="w-full max-w-md rounded-3xl border border-black/5 bg-white p-8 shadow-lg">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#F4A623] to-[#E86C2C] text-2xl font-extrabold text-white shadow">
            U
          </div>
          <h1 className="mt-4 text-2xl font-extrabold text-[#1E1B18]">Create Your Account</h1>
          <p className="mt-1 text-sm text-[#6B6058]">Join 10,000+ skilled professionals</p>
        </div>

        <form onSubmit={handleSignup} className="mt-8 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-[#1E1B18]">Full Name</label>
            <div className="relative mt-1.5">
              <User className="absolute left-3.5 top-3.5 h-5 w-5 text-gray-400" />
              <input
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. John Kamau"
                className="w-full rounded-xl border border-[#DCE4F2] bg-[#EEF3FC] py-3 pl-11 pr-4 text-sm outline-none focus:border-[#E86C2C]"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#1E1B18]">Email</label>
            <div className="relative mt-1.5">
              <Mail className="absolute left-3.5 top-3.5 h-5 w-5 text-gray-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-[#DCE4F2] bg-[#EEF3FC] py-3 pl-11 pr-4 text-sm outline-none focus:border-[#E86C2C]"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#1E1B18]">Phone (M-Pesa)</label>
            <div className="relative mt-1.5">
              <Phone className="absolute left-3.5 top-3.5 h-5 w-5 text-gray-400" />
              <input
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+2547XXXXXXXX"
                className="w-full rounded-xl border border-[#DCE4F2] bg-[#EEF3FC] py-3 pl-11 pr-4 text-sm outline-none focus:border-[#E86C2C]"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#1E1B18]">Account Type</label>
            <div className="mt-1.5 grid grid-cols-2 gap-3">
              <button type="button" onClick={() => setRole("worker")}
                className={`rounded-xl border py-3 text-sm font-bold transition ${role === "worker" ? "border-[#E86C2C] bg-[#FDF0D5] text-[#B45309]" : "border-black/10 bg-white text-[#6B6058]"}`}>
                I offer services
              </button>
              <button type="button" onClick={() => setRole("client")}
                className={`rounded-xl border py-3 text-sm font-bold transition ${role === "client" ? "border-[#E86C2C] bg-[#FDF0D5] text-[#B45309]" : "border-black/10 bg-white text-[#6B6058]"}`}>
                I need services
              </button>
            </div>
          </div>

          {role === "worker" && (
          <div>
            <label className="block text-sm font-semibold text-[#1E1B18]">Your Trade</label>
            <div className="relative mt-1.5">
              <Briefcase className="absolute left-3.5 top-3.5 h-5 w-5 text-gray-400" />
              <select
                value={trade}
                onChange={(e) => setTrade(e.target.value)}
                className="w-full rounded-xl border border-[#DCE4F2] bg-[#EEF3FC] py-3 pl-11 pr-4 text-sm outline-none focus:border-[#E86C2C]"
              >
                {TRADES.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>
          )}

          <div>
            <label className="block text-sm font-semibold text-[#1E1B18]">Password</label>
            <div className="relative mt-1.5">
              <Lock className="absolute left-3.5 top-3.5 h-5 w-5 text-gray-400" />
              <input
                type={showPw ? "text" : "password"}
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                className="w-full rounded-xl border border-[#DCE4F2] bg-[#EEF3FC] py-3 pl-11 pr-11 text-sm outline-none focus:border-[#E86C2C]"
              />
              <button
                type="button"
                onClick={() => setShowPw(!showPw)}
                className="absolute right-3.5 top-3.5 text-gray-500"
              >
                {showPw ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-gradient-to-r from-[#D9531E] to-[#F4B93E] py-3.5 text-base font-extrabold text-[#1E1208] shadow-md hover:opacity-95 transition disabled:opacity-60"
          >
            {loading ? "Creating profile..." : "Create Account"}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-[#6B6058]">
          Already have an account?{" "}
          <Link href="/login" className="font-bold text-[#D9531E] hover:underline">
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
