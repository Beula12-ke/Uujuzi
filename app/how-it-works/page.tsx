import Link from "next/link";
export default function HowItWorks() {
  return (
    <div className="min-h-screen bg-[#FAF8F5] px-4 py-14">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-extrabold">How <span className="text-[#E86C2C]">Ujuuzi</span> Works</h1>
        <ol className="mt-6 space-y-4 text-sm text-[#5C524A]">
          <li><strong>1. Create a profile</strong> — share your trade, experience, and portfolio.</li>
          <li><strong>2. Get verified</strong> — upload your National ID and earn trust badges.</li>
          <li><strong>3. Learn &amp; grow</strong> — complete Mwanga courses by video or voice.</li>
          <li><strong>4. Get hired</strong> — connect with clients, get paid safely via M-Pesa.</li>
        </ol>
        <Link href="/signup" className="mt-8 inline-block rounded-xl bg-[#D9531E] px-6 py-3 font-bold text-white">Get Started</Link>
      </div>
    </div>
  );
}
