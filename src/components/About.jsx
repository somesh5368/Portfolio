"use client";
import { motion } from "framer-motion";
import {
  experience,
  education,
  achievements,
  skillGroups,
  profile,
} from "@/lib/projectsData";

export default function About() {
  return (
    <>
      {/* Experience, Education & Achievements */}
      <section
        id="experience"
        className="py-24 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]"
      >
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            viewport={{ once: true }}
            className="mb-14"
          >
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400 mb-3">
              Track Record
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white">
              Experience &amp; Education
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-12 gap-10">
            {/* Experience */}
            <div className="lg:col-span-7 space-y-6">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500">
                Work Experience
              </p>

              {experience.map((job) => (
                <motion.div
                  key={job.company}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45 }}
                  viewport={{ once: true }}
                  className="rounded-2xl border border-white/10 bg-[#111114] p-6 sm:p-7 space-y-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-semibold text-white">
                        {job.role}
                      </h3>
                      <p className="mt-1 text-sm text-emerald-400">
                        {job.company} ·{" "}
                        <span className="text-zinc-400">{job.mode}</span>
                      </p>
                    </div>
                    <span className="rounded-full border border-emerald-500/25 bg-emerald-500/[0.08] px-3 py-1 font-mono text-[11px] text-emerald-300">
                      {job.period}
                    </span>
                  </div>

                  <ul className="space-y-2.5">
                    {job.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex gap-3 text-sm leading-relaxed text-zinc-300"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/[0.07]">
                    {job.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-zinc-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}

              {/* Achievements grid */}
              <div className="pt-4 space-y-4">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500">
                  Achievements &amp; Coding Profile
                </p>
                <div className="grid sm:grid-cols-3 gap-3">
                  {achievements.map((item, idx) => (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: idx * 0.06 }}
                      viewport={{ once: true }}
                      className="rounded-xl border border-white/10 bg-[#111114] p-4"
                    >
                      <p className="font-mono text-[10px] uppercase tracking-wider text-emerald-400">
                        {item.label}
                      </p>
                      <h4 className="mt-2 text-sm font-semibold text-white">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                        {item.detail}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Education */}
            <div className="lg:col-span-5 space-y-6">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500">
                Education
              </p>
              <div className="space-y-3">
                {education.map((edu, idx) => (
                  <motion.div
                    key={edu.degree}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: idx * 0.06 }}
                    viewport={{ once: true }}
                    className="rounded-2xl border border-white/10 bg-[#111114] p-5"
                  >
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                      <span className="text-zinc-500">{edu.period}</span>
                      <span className="text-emerald-400">{edu.score}</span>
                    </div>
                    <h3 className="mt-2 text-base font-semibold text-white">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm text-zinc-400">{edu.school}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About & Technical Stack */}
      <section
        id="about"
        className="py-24 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06] bg-[#0c0c10]"
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            {/* Bio */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              viewport={{ once: true }}
              className="lg:col-span-5 space-y-6"
            >
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400 mb-3">
                  About &amp; Stack
                </p>
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                  Systems-first engineering, clean product craft.
                </h2>
              </div>

              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                I enjoy owning features end-to-end — from schema design, auth,
                and real-time transport layers to responsive interfaces and
                automated test suites.
              </p>
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                Lately I&apos;ve been building agentic AI pipelines with
                LangGraph.js and Claude alongside production full-stack apps
                backed by PostgreSQL and MongoDB.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={profile.resumePath}
                  download={profile.resumeDownloadName}
                  className="inline-flex items-center gap-2 rounded-lg bg-zinc-100 px-5 py-2.5 text-sm font-medium text-zinc-950 hover:bg-emerald-400 transition-colors"
                >
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M12 4v12m0 0l-4-4m4 4l4-4M4 20h16" />
                  </svg>
                  Download Resume
                </a>
                <a
                  href={profile.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-5 py-2.5 text-sm font-medium text-zinc-200 hover:border-white/30 hover:text-white transition-colors"
                >
                  Open PDF &#8599;
                </a>
              </div>
            </motion.div>

            {/* Grouped skills */}
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
              {skillGroups.map((group, idx) => (
                <motion.div
                  key={group.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  viewport={{ once: true }}
                  className="rounded-2xl border border-white/10 bg-[#111114] p-5 space-y-4"
                >
                  <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-emerald-400">
                    {group.title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-zinc-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
