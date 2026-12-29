"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Mail, ArrowLeft } from "lucide-react";
import { createBrowserClient } from "@supabase/ssr";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  async function handleReset(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    if (error) setError(error.message);
    else setSent(true);
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FAF8F5] px-4">
      <div className="w-full max-w-md rounded-3xl border border-black/5 bg-white p-8 shadow-lg">
        <Link href="/login" className="inline-flex items-center gap-1.5 text-sm text-[#6B6058] hover:text-[#D9531E]">
          <ArrowLeft className="h-4 w-4" /> Back to Sign In
        </Link>

        <h1 className="mt-5 text-2xl font-extrabold text-[#1E1B18]">Reset Password</h1>
        <p className="mt-1 text-sm text-[#6B6058]">
          Enter your email and we&apos;ll send you a secure reset link.
        </p>

        {sent ? (
          <div className="mt-6 rounded-xl bg-[#E6F4F1] p-4 text-sm text-[#1F7A70]">
            If an account exists for <strong>{email}</strong>, a reset link has been sent.
          </div>
        ) : (
          <form onSubmit={handleReset} className="mt-6 space-y-4">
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

            {error && <p className="text-sm text-red-600">{error}</p>}

            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-[#D9531E] to-[#F4B93E] py-3.5 text-base font-extrabold text-[#1E1208] shadow-md"
            >
              Send Reset Link
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
