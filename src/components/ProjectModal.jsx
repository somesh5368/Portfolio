"use client";
import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ProjectPreview from "./ProjectPreviews";

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          {/* Backdrop */}
          <motion.button
            type="button"
            aria-label="Close case study"
            className="fixed inset-0 bg-black/75 backdrop-blur-sm cursor-default"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/10 bg-[#111114] shadow-2xl"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            {/* Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-[#111114]/95 backdrop-blur-md px-6 py-4">
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-xs text-emerald-400">
                  {project.index}
                </span>
                <span className="text-zinc-600">/</span>
                <span className="truncate font-mono text-xs uppercase tracking-wider text-zinc-400">
                  {project.category} · {project.year}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="rounded-lg border border-white/10 p-1.5 text-zinc-400 hover:bg-white/5 hover:text-white transition-colors"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8 space-y-8">
              <div>
                <h3
                  id="project-modal-title"
                  className="text-2xl sm:text-3xl font-semibold tracking-tight text-white"
                >
                  {project.title}
                </h3>
                <p className="mt-1.5 text-sm sm:text-base text-zinc-400">
                  {project.subtitle}
                </p>

                {/* Primary links */}
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {project.liveLink && (
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-medium text-zinc-950 hover:bg-emerald-400 transition-colors"
                    >
                      Live App
                      <span aria-hidden="true">&#8599;</span>
                    </a>
                  )}
                  {project.adminLink && (
                    <a
                      href={project.adminLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2 text-sm font-medium text-zinc-100 hover:bg-white/10 transition-colors"
                    >
                      Admin Dashboard
                      <span aria-hidden="true">&#8599;</span>
                    </a>
                  )}
                  {project.githubLink && (
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-zinc-200 hover:border-white/30 hover:text-white transition-colors"
                    >
                      Source Code
                      <span aria-hidden="true">&#8599;</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Visual frame */}
              <div className="h-60 sm:h-64 overflow-hidden rounded-xl border border-white/10">
                <ProjectPreview project={project} />
              </div>

              {/* Problem */}
              <div className="space-y-2">
                <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500">
                  Problem
                </h4>
                <p className="text-sm sm:text-[15px] leading-relaxed text-zinc-300">
                  {project.problem}
                </p>
              </div>

              {/* Architecture */}
              <div className="space-y-3">
                <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500">
                  System Architecture
                </h4>
                <div className="grid sm:grid-cols-2 gap-3">
                  {project.architecture.map((layer, idx) => (
                    <div
                      key={layer.label}
                      className="rounded-xl border border-white/10 bg-[#16161b] p-4"
                    >
                      <p className="font-mono text-[11px] text-emerald-400">
                        0{idx + 1} · {layer.label}
                      </p>
                      <p className="mt-1 text-sm text-zinc-300">{layer.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Engineering highlights */}
              <div className="space-y-3">
                <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500">
                  Engineering Highlights
                </h4>
                <ul className="space-y-2.5">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-sm leading-relaxed text-zinc-300"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stack */}
              <div className="space-y-3 border-t border-white/10 pt-6">
                <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
