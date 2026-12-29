export default function WorkerProfileLoading() {
  return (
    <div className="min-h-screen bg-[#FAF8F5] px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <div className="rounded-3xl bg-white p-7 shadow-sm border border-black/5 animate-pulse">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-14 w-14 rounded-full bg-[#E86C2C]" />
            <div className="space-y-2">
              <div className="h-4 w-32 bg-[#F5EFE8] rounded" />
              <div className="h-4 w-16 bg-[#F5EFE8] rounded" />
            </div>
          </div>
          <div className="flex items-center justify-between text-xs text-[#6B6058] mb-6 border-t border-black/5 pt-4">
            <div className="h-4 w-24 bg-[#F5EFE8] rounded" />
            <div className="h-4 w-16 bg-[#F5EFE8] rounded" />
            <div className="h-4 w-12 bg-[#F5EFE8] rounded" />
          </div>
          <div className="h-4 w-full bg-[#F5EFE8] rounded mb-6" />
          <h3 className="mb-2 font-bold text-lg">Trade</h3>
          <div className="h-4 w-24 bg-[#F5EFE8] rounded mb-6" />
          <h3 className="mb-2 font-bold text-lg">About</h3>
          <div className="h-4 w-full bg-[#F5EFE8] rounded mb-2" />
          <div className="h-4 w-3/4 bg-[#F5EFE8] rounded mb-6" />
          <h3 className="mb-2 font-bold text-lg">Recent Reviews</h3>
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="rounded-xl border border-black/5 bg-[#FAF8F5] p-4">
                <div className="flex justify-between text-sm">
                  <div className="h-4 w-20 bg-[#F5EFE8] rounded" />
                  <div className="h-4 w-12 bg-[#F5EFE8] rounded" />
                </div>
                <div className="h-4 w-full bg-[#F5EFE8] rounded mt-1" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
