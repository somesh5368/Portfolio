import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#09090b] text-zinc-100 flex items-center justify-center px-6">
      <div className="max-w-md w-full text-center space-y-6 border border-white/10 bg-[#111114] rounded-2xl p-10">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
          Error 404
        </p>
        <h1 className="text-3xl font-semibold tracking-tight">
          Page not found
        </h1>
        <p className="text-sm text-zinc-400 leading-relaxed">
          The route you requested doesn&apos;t exist or may have been moved.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-zinc-100 text-zinc-950 text-sm font-medium hover:bg-white transition-colors"
          >
            Back to portfolio
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
