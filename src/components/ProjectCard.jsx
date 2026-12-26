"use client";
import { motion } from "framer-motion";
import ProjectPreview from "./ProjectPreviews";

export default function ProjectCard({ project, index, onOpenCaseStudy }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.2 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111114] transition-colors duration-300 hover:border-white/20"
    >
      {/* Visual Preview Frame */}
      <button
        type="button"
        onClick={() => onOpenCaseStudy(project)}
        className="relative h-64 w-full text-left overflow-hidden border-b border-white/[0.07] focus-visible:outline-offset-[-2px]"
        aria-label={`Open case study for ${project.title}`}
      >
        <ProjectPreview project={project} />
      </button>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
          <span className="text-emerald-400">
            {project.index} · {project.category}
          </span>
          <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-zinc-400">
            {project.status}
          </span>
        </div>

        <h3 className="mt-3 text-xl font-semibold tracking-tight text-white">
          <button
            type="button"
            onClick={() => onOpenCaseStudy(project)}
            className="text-left hover:text-emerald-300 transition-colors"
          >
            {project.title}
          </button>
        </h3>
        <p className="mt-1 text-xs font-medium text-zinc-500">
          {project.subtitle}
        </p>

        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          {project.summary}
        </p>

        {/* Quick stats */}
        <div className="mt-5 grid grid-cols-3 gap-2 border-y border-white/[0.07] py-3">
          {project.stats.map((stat) => (
            <div key={stat.label}>
              <p className="font-mono text-xs font-medium text-zinc-200">
                {stat.value}
              </p>
              <p className="text-[10px] uppercase tracking-wider text-zinc-500">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Tech tags */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="rounded border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-zinc-400"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 6 && (
            <span className="rounded px-2 py-0.5 font-mono text-[11px] text-zinc-500">
              +{project.technologies.length - 6}
            </span>
          )}
        </div>

        {/* Always-visible accessible action bar */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-1">
          <button
            type="button"
            onClick={() => onOpenCaseStudy(project)}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-100 hover:text-emerald-400 transition-colors"
          >
            Case Study
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
              &rarr;
            </span>
          </button>

          <div className="flex items-center gap-2">
            {project.liveLink && (
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-zinc-100 px-3 py-1.5 text-xs font-medium text-zinc-950 hover:bg-emerald-400 transition-colors"
              >
                Live &#8599;
              </a>
            )}
            {project.githubLink && (
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-white/15 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:border-white/30 hover:text-white transition-colors"
              >
                Code &#8599;
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
