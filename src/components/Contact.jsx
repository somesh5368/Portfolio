"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { profile } from "@/lib/projectsData";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // { type: 'success' | 'error', text: string }
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    const apiKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

    if (!apiKey) {
      setSubmitStatus({
        type: "error",
        text: `Form endpoint isn't configured yet. Please email ${profile.email} directly.`,
      });
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: apiKey,
          name: formData.name,
          email: formData.email,
          message: formData.message,
          from_name: "Portfolio Contact Form",
          subject: `Portfolio Inquiry from ${formData.name}`,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setSubmitStatus({
          type: "success",
          text: "Message sent! Thanks for reaching out — I'll reply soon.",
        });
        setFormData({ name: "", email: "", message: "" });
      } else {
        setSubmitStatus({
          type: "error",
          text: result.message || "Failed to send message. Please try again.",
        });
      }
    } catch {
      setSubmitStatus({
        type: "error",
        text: "Network error. Please try again or email me directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section
      id="contact"
      className="py-24 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-6"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400 mb-3">
                Get In Touch
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                Let&apos;s build something solid.
              </h2>
            </div>

            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              Interested in hiring for SDE / full-stack / AI engineering roles,
              collaborating on a product, or discussing system architecture?
              Drop a message below or reach out directly.
            </p>

            {/* Quick contact cards */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#111114] px-4 py-3.5">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    Email
                  </p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="block truncate text-sm font-medium text-zinc-100 hover:text-emerald-400 transition-colors"
                  >
                    {profile.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="shrink-0 rounded-lg border border-white/15 px-3 py-1.5 font-mono text-[11px] text-zinc-300 hover:border-emerald-400/50 hover:text-emerald-300 transition-colors"
                >
                  {copied ? "Copied ✓" : "Copy"}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-white/10 bg-[#111114] px-4 py-3.5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    Location
                  </p>
                  <p className="mt-0.5 text-sm text-zinc-200">Lucknow, India</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#111114] px-4 py-3.5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    Phone
                  </p>
                  <a
                    href={profile.phoneHref}
                    className="mt-0.5 block text-sm text-zinc-200 hover:text-emerald-400 transition-colors"
                  >
                    {profile.phone}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right column: form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            viewport={{ once: true }}
            className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#111114] p-6 sm:p-8 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="name"
                  className="block mb-2 font-mono text-[11px] uppercase tracking-wider text-zinc-400"
                >
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  minLength={2}
                  autoComplete="name"
                  placeholder="Your name"
                  className="w-full rounded-lg border border-white/10 bg-[#0b0b0e] px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 focus:border-emerald-400/60 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block mb-2 font-mono text-[11px] uppercase tracking-wider text-zinc-400"
                >
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  autoComplete="email"
                  placeholder="you@company.com"
                  className="w-full rounded-lg border border-white/10 bg-[#0b0b0e] px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 focus:border-emerald-400/60 focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="message"
                className="block mb-2 font-mono text-[11px] uppercase tracking-wider text-zinc-400"
              >
                Message
              </label>
              <textarea
                name="message"
                id="message"
                value={formData.message}
                onChange={handleChange}
                required
                minLength={10}
                rows={5}
                placeholder="Tell me about the role, project, or idea..."
                className="w-full rounded-lg border border-white/10 bg-[#0b0b0e] px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 focus:border-emerald-400/60 focus:outline-none resize-none transition-colors"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-zinc-950 hover:bg-emerald-400 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Sending...
                </>
              ) : (
                <>
                  Send Message
                  <span aria-hidden="true">&rarr;</span>
                </>
              )}
            </button>

            {submitStatus && (
              <div
                role="status"
                aria-live="polite"
                className={`rounded-lg border px-4 py-3 text-sm ${
                  submitStatus.type === "success"
                    ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                    : "border-red-500/30 bg-red-500/10 text-red-300"
                }`}
              >
                {submitStatus.text}
              </div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
