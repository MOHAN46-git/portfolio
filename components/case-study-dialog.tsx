"use client";

import { useEffect, useRef } from "react";
import type { Project } from "@/content/projects";

interface CaseStudyDialogProps {
  project: Project | null;
  onClose: () => void;
}

export function CaseStudyDialog({ project, onClose }: CaseStudyDialogProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-bg/85 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-card border border-line bg-surface p-6 text-text md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
          <div>
            <span className="inline-block rounded-chip border border-line px-2.5 py-0.5 text-xs text-muted">
              {project.category}
            </span>
            <h3
              id="case-study-title"
              className="mt-2 font-display text-2xl font-semibold tracking-tight text-text md:text-3xl"
            >
              {project.title}
            </h3>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="rounded-btn border border-line px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:border-muted hover:text-text"
          >
            Close
          </button>
        </div>

        <div className="mt-6 space-y-5 text-sm leading-[1.6] text-muted md:text-base">
          <div>
            <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-text">
              Problem
            </h4>
            <p className="mt-1">{project.problem}</p>
          </div>

          <div>
            <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-text">
              Role
            </h4>
            <p className="mt-1">{project.role}</p>
          </div>

          <div>
            <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-text">
              Approach
            </h4>
            <p className="mt-1">{project.approach}</p>
          </div>

          <div>
            <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-text">
              Outcome
            </h4>
            <p className="mt-1">{project.outcome}</p>
          </div>

          {project.tech.length > 0 && (
            <div>
              <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-text">
                Stack
              </h4>
              <div className="mt-2 flex flex-wrap gap-2">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="rounded-chip border border-line bg-bg px-3 py-1 text-xs text-muted"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}

          {(project.links.live || project.links.github || project.links.caseStudy) && (
            <div className="flex flex-wrap gap-3 border-t border-line pt-5">
              {project.links.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-btn bg-accent px-4 py-2 text-sm font-medium text-text transition-opacity hover:opacity-90"
                >
                  Live demo
                </a>
              )}
              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-btn border border-line px-4 py-2 text-sm font-medium text-text transition-colors hover:border-muted"
                >
                  GitHub
                </a>
              )}
              {project.links.caseStudy && (
                <a
                  href={project.links.caseStudy}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-btn border border-line px-4 py-2 text-sm font-medium text-text transition-colors hover:border-muted"
                >
                  Read more
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
