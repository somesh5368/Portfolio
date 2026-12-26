"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { profile } from "@/lib/projectsData";

const navItems = [
  { name: "Work", href: "#work" },
  { name: "Experience", href: "#experience" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-[#09090b]/85 backdrop-blur-xl border-b border-white/[0.08] py-3.5"
            : "bg-transparent border-b border-transparent py-5"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Monogram / Name */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group"
            aria-label={`${profile.name} — Home`}
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#111114] font-mono text-xs font-semibold text-emerald-400 group-hover:border-emerald-400/50 transition-colors">
              {profile.shortName}
            </span>
            <span className="text-sm font-semibold tracking-tight text-zinc-100">
              {profile.name}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-sm text-zinc-400 hover:text-zinc-100 transition-colors"
              >
                {item.name}
              </a>
            ))}
            <a
              href={profile.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-sm font-medium text-zinc-100 hover:border-emerald-400/50 hover:text-emerald-300 transition-colors"
            >
              Resume &#8599;
            </a>
          </nav>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="md:hidden rounded-lg border border-white/10 p-2 text-zinc-200 hover:bg-white/5 transition-colors"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* Mobile Menu Sheet */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close navigation menu"
              className="fixed inset-0 z-30 bg-black/70 backdrop-blur-sm md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.nav
              aria-label="Mobile"
              className="fixed top-[72px] left-4 right-4 z-40 rounded-2xl border border-white/10 bg-[#111114]/95 backdrop-blur-xl p-5 shadow-2xl md:hidden"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.18 }}
            >
              <div className="space-y-1">
                {navItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-300 hover:bg-white/5 hover:text-white transition-colors"
                  >
                    <span>{item.name}</span>
                    <span aria-hidden="true" className="text-zinc-600">&rarr;</span>
                  </a>
                ))}
              </div>
              <div className="mt-4 border-t border-white/10 pt-4 flex gap-2">
                <a
                  href={profile.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 rounded-lg border border-white/15 px-3 py-2.5 text-center text-sm font-medium text-zinc-100 hover:bg-white/5"
                >
                  View Resume
                </a>
                <a
                  href={profile.resumePath}
                  download={profile.resumeDownloadName}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 rounded-lg bg-emerald-500 px-3 py-2.5 text-center text-sm font-medium text-zinc-950 hover:bg-emerald-400"
                >
                  Download PDF
                </a>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
