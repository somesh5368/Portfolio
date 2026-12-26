"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { profile } from "@/lib/projectsData";

const quickMetrics = [
  { value: "150+", label: "LeetCode DSA" },
  { value: "21", label: "Public Repos" },
  { value: "8.2", label: "B.Tech CGPA" },
  { value: "04", label: "Flagship Systems" },
];

export default function Hero() {
  return (
    <section className="relative min-h-[92vh] flex items-center pt-28 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Subtle architectural grid & ambient glow */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_75%_60%_at_50%_20%,#000_55%,transparent_100%)]" />
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[420px] w-[720px] rounded-full bg-emerald-500/[0.08] blur-[120px]" />

      <div className="relative z-10 max-w-6xl mx-auto w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left column: editorial pitch */}
          <div className="lg:col-span-7 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/[0.08] px-3.5 py-1.5 font-mono text-xs text-emerald-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                {profile.availability}
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="space-y-4"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white leading-[1.08]">
                I build resilient{" "}
                <span className="text-emerald-400">full-stack</span> platforms
                &amp; agentic AI systems.
              </h1>
              <p className="max-w-xl text-base sm:text-lg text-zinc-400 leading-relaxed">
                I&apos;m <span className="text-zinc-100 font-medium">{profile.name}</span>,
                a Software Development Engineer and B.Tech CSE (AI) student at
                University of Lucknow. Recently a Full-Stack Developer Intern at{" "}
                <span className="text-zinc-200">ModelSuite AI</span> — shipping
                real-time messaging, multi-surface monorepos, and LangGraph.js
                workflows.
              </p>
            </motion.div>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16 }}
              className="flex flex-wrap items-center gap-3"
            >
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-lg bg-zinc-100 px-5 py-3 text-sm font-medium text-zinc-950 hover:bg-emerald-400 transition-colors"
              >
                Explore Work
                <span aria-hidden="true">&darr;</span>
              </a>
              <a
                href={profile.resumePath}
                download={profile.resumeDownloadName}
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-5 py-3 text-sm font-medium text-zinc-100 hover:border-white/30 hover:bg-white/[0.06] transition-colors"
              >
                <svg className="h-4 w-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M12 4v12m0 0l-4-4m4 4l4-4M4 20h16" />
                </svg>
                Download Resume
              </a>
              <a
                href={profile.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-3 text-sm font-medium text-zinc-400 hover:text-zinc-100 transition-colors"
              >
                Preview PDF &#8599;
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.24 }}
              className="flex flex-wrap items-center gap-5 pt-2 font-mono text-xs text-zinc-500"
            >
              <a
                href={profile.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-zinc-100 transition-colors"
              >
                GitHub &#8599;
              </a>
              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-zinc-100 transition-colors"
              >
                LinkedIn &#8599;
              </a>
              <a
                href={profile.social.x}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-zinc-100 transition-colors"
              >
                X / Twitter &#8599;
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="hover:text-emerald-400 transition-colors"
              >
                {profile.email}
              </a>
            </motion.div>
          </div>

          {/* Right column: engineering snapshot card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-white/10 bg-[#111114]/90 backdrop-blur-sm p-6 space-y-6 shadow-2xl shadow-black/40">
              <div className="flex items-center gap-4 border-b border-white/[0.08] pb-5">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-white ring-2 ring-emerald-500/25 shadow-lg">
                  <Image
                    src="/photo.jpeg"
                    alt={profile.name}
                    width={160}
                    height={200}
                    priority
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-emerald-400">
                    Engineer Snapshot
                  </p>
                  <h2 className="mt-1 truncate text-lg font-semibold text-white">
                    {profile.name}
                  </h2>
                  <p className="text-xs text-zinc-400">
                    {profile.role} · Lucknow, IN
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-xs text-zinc-500 shrink-0">Latest</span>
                  <div className="text-right">
                    <p className="font-medium text-zinc-100">ModelSuite AI</p>
                    <p className="text-xs text-zinc-400">Full-Stack Intern · Jul 2026</p>
                  </div>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-xs text-zinc-500 shrink-0">Focus</span>
                  <div className="text-right">
                    <p className="font-medium text-zinc-100">MERN + PostgreSQL</p>
                    <p className="text-xs text-zinc-400">LangGraph.js · Socket.io</p>
                  </div>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-xs text-zinc-500 shrink-0">Degree</span>
                  <div className="text-right">
                    <p className="font-medium text-zinc-100">B.Tech CSE (AI)</p>
                    <p className="text-xs text-zinc-400">Univ. of Lucknow · 2027</p>
                  </div>
                </div>
              </div>

              {/* Metric strip */}
              <div className="grid grid-cols-2 gap-3 border-t border-white/[0.08] pt-5">
                {quickMetrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-white/[0.07] bg-[#16161b] px-4 py-3"
                  >
                    <p className="font-mono text-xl font-semibold text-white">
                      {metric.value}
                    </p>
                    <p className="mt-0.5 text-[11px] text-zinc-500">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
