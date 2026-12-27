"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { projects, type Project } from "@/content/projects";
import { CaseStudyDialog } from "@/components/case-study-dialog";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Projects() {
  const prefersReducedMotion = useReducedMotion();
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const visibleProjects = projects.filter(
    (project) =>
      project.id !== "next-build-slot" &&
      project.title.trim().toLowerCase() !== "next build" &&
      project.summary.trim().length > 0 &&
      !project.summary.toLowerCase().includes("reserved slot")
  );

  if (visibleProjects.length === 0) return null;

  return (
    <section
      id="work"
      className="mx-auto max-w-[1280px] border-t border-line px-6 py-24 md:px-16"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55, ease: EASE }}
      >
        <p className="text-xs font-medium uppercase tracking-widest text-muted">
          Projects
        </p>
        <h2 className="mt-2 font-display text-[36px] uppercase tracking-tight text-text md:text-[48px]">
          Selected work
        </h2>
      </motion.div>

      <div className="mt-10 divide-y divide-line border-y border-line">
        {visibleProjects.map((project, index) => (
          <motion.article
            key={project.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={prefersReducedMotion ? undefined : { y: -4, scale: 1.01 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.35,
              delay: prefersReducedMotion ? 0 : index * 0.05,
              ease: EASE,
            }}
            className="group flex flex-col justify-between gap-4 rounded-btn py-6 transition-colors hover:bg-surface/80 sm:px-4 md:flex-row md:items-center"
          >
            <div className="flex items-start gap-4 md:items-center">
              <span className="font-body text-xs text-muted tabular-nums">
                0{index + 1}
              </span>
              <div>
                <h3 className="font-display text-2xl uppercase tracking-tight text-text md:text-3xl">
                  {project.title}
                </h3>
                <p className="mt-1 max-w-xl text-sm text-muted">
                  {project.summary}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 pl-8 md:pl-0">
              <span className="rounded-chip border border-accent/35 bg-surface px-3 py-1 font-body text-[11px] font-medium text-text tabular-nums">
                {project.outcomeBadge}
              </span>

              <button
                type="button"
                onClick={() => setActiveProject(project)}
                className="shrink-0 text-xs font-medium text-muted underline-offset-4 transition-colors hover:text-text hover:underline"
              >
                Open &rarr;
              </button>
            </div>
          </motion.article>
        ))}
      </div>

      <CaseStudyDialog
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
