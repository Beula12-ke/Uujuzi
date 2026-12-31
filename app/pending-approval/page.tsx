export default function PendingApprovalPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FAF8F5] px-4">
      <div className="max-w-md rounded-3xl bg-white p-8 text-center shadow-lg">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FDF0D5] text-[#B45309]">
          <span className="text-2xl">⏳</span>
        </div>
        <h1 className="mt-4 text-xl font-extrabold">Account Pending Approval</h1>
        <p className="mt-2 text-sm text-[#6B6058]">
          Your account has been created. An administrator will confirm your email shortly.
        </p>
        <a href="/login" className="mt-5 inline-block rounded-xl bg-[#D9531E] px-5 py-2.5 text-sm font-bold text-white">
          Back to Login
        </a>
      </div>
    </div>
  );
}
