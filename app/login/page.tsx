"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { createBrowserClient } from "@supabase/ssr";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      window.location.href = "/dashboard";
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FAF8F5] px-4">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-lg border border-black/5">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#F4A623] to-[#E86C2C] text-2xl font-extrabold text-white shadow">
            U
          </div>
          <h1 className="mt-4 text-2xl font-extrabold text-[#1E1B18]">Welcome Back</h1>
          <p className="mt-1 text-sm text-[#6B6058]">Sign in to access your account</p>
        </div>

        <form onSubmit={handleLogin} className="mt-8 space-y-5">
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
                className="w-full rounded-xl border border-[#DCE4F2] bg-[#EEF3FC] py-3 pl-11 pr-4 text-sm text-[#1E1B18] outline-none focus:border-[#E86C2C]"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#1E1B18]">Password</label>
            <div className="relative mt-1.5">
              <Lock className="absolute left-3.5 top-3.5 h-5 w-5 text-gray-400" />
              <input
                type={showPw ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-[#DCE4F2] bg-[#EEF3FC] py-3 pl-11 pr-11 text-sm text-[#1E1B18] outline-none focus:border-[#E86C2C]"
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
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <div className="mt-6 text-center text-sm">
          <Link href="/forgot-password" className="text-[#5C524A] hover:text-[#D9531E]">
            Forgot your password?
          </Link>
        </div>

        <div className="mt-6 text-center text-sm text-[#6B6058]">
          Don&apos;t have an account?{" "}
          <Link href="/signup" className="font-bold text-[#D9531E] hover:underline">
            Create an account
          </Link>
        </div>
      </div>
    </div>
  );
}
