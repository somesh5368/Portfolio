export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#09090b] px-6">
      <div className="flex flex-col items-center gap-4">
        <div className="relative h-10 w-10">
          <div className="absolute inset-0 rounded-full border border-white/10" />
          <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-emerald-400" />
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
          Loading portfolio
        </p>
      </div>
    </div>
  );
}
