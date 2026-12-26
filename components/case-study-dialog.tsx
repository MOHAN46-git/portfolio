"use client";

import { useEffect, useRef, useState } from "react";
import type { Project } from "@/content/projects";

interface CaseStudyDialogProps {
  project: Project | null;
  onClose: () => void;
}

export function CaseStudyDialog({ project, onClose }: CaseStudyDialogProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    setSlideIndex(0);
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

  const screenshots = project.screenshots;
  const hasSlides = screenshots.length > 0;
  const currentSlide = hasSlides ? screenshots[slideIndex] : null;

  const softSkills = project.skills?.soft ?? [];
  const technicalSkills = project.skills?.technical ?? project.tech;
  const professionalSkills = project.skills?.professional ?? [];

  const handlePrev = () => {
    setSlideIndex((prev) =>
      prev === 0 ? screenshots.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setSlideIndex((prev) =>
      prev === screenshots.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-bg/90 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative grid max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-card border border-accent/30 bg-surface text-text lg:grid-cols-12 lg:overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left side: Image Carousel */}
        <div className="relative flex flex-col justify-between border-b border-line bg-bg p-5 lg:col-span-5 lg:border-b-0 lg:border-r">
          <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-btn border border-line bg-surface">
            {currentSlide ? (
              <img
                src={currentSlide.path}
                alt={currentSlide.alt}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="px-6 text-center">
                <p className="font-display text-xl uppercase tracking-tight text-accent">
                  {project.title}
                </p>
                <p className="mt-2 text-xs text-muted">
                  Add screenshots in{" "}
                  <code className="rounded bg-bg px-1 py-0.5 text-[11px] text-text">
                    content/projects.ts
                  </code>
                </p>
              </div>
            )}
          </div>

          {hasSlides && screenshots.length > 1 && (
            <div className="mt-4 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous image"
                className="rounded-btn border border-line bg-surface px-3 py-1.5 text-xs text-text transition-colors hover:border-accent"
              >
                &larr; Prev
              </button>

              <div className="flex items-center gap-1.5">
                {screenshots.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`Slide ${idx + 1}`}
                    onClick={() => setSlideIndex(idx)}
                    className={`h-2 w-2 rounded-full transition-colors ${
                      idx === slideIndex ? "bg-accent" : "bg-line"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next image"
                className="rounded-btn border border-line bg-surface px-3 py-1.5 text-xs text-text transition-colors hover:border-accent"
              >
                Next &rarr;
              </button>
            </div>
          )}
        </div>

        {/* Right side: Project Details (1 to 7) */}
        <div className="flex max-h-[90vh] flex-col overflow-y-auto p-6 lg:col-span-7 md:p-8">
          <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
            <div>
              <span className="inline-block rounded-chip border border-accent/35 px-2.5 py-0.5 text-[11px] text-accent">
                {project.outcomeBadge}
              </span>
              {/* 1. Name of the project */}
              <h3
                id="case-study-title"
                className="mt-2 font-display text-2xl uppercase tracking-tight text-text md:text-3xl"
              >
                {project.title}
              </h3>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="shrink-0 rounded-btn border border-line px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:border-muted hover:text-text"
            >
              Close
            </button>
          </div>

          <div className="mt-5 space-y-5 text-sm leading-[1.6] text-muted">
            {/* 2. Problem statement */}
            <div>
              <h4 className="font-body text-xs font-semibold uppercase tracking-wider text-text">
                Problem Statement
              </h4>
              <p className="mt-1">{project.problem}</p>
            </div>

            {/* 3. Role performed */}
            <div>
              <h4 className="font-body text-xs font-semibold uppercase tracking-wider text-text">
                Role Performed
              </h4>
              <p className="mt-1">{project.role}</p>
            </div>

            {/* 4. Approach taken */}
            <div>
              <h4 className="font-body text-xs font-semibold uppercase tracking-wider text-text">
                Approach Taken
              </h4>
              <p className="mt-1">{project.approach}</p>
            </div>

            {/* 5. Outcome */}
            <div>
              <h4 className="font-body text-xs font-semibold uppercase tracking-wider text-text">
                Outcome
              </h4>
              <p className="mt-1">{project.outcome}</p>
            </div>

            {/* 6. Tech stack worked in (a, b, c) */}
            <div>
              <h4 className="font-body text-xs font-semibold uppercase tracking-wider text-text">
                Skills &amp; Tech Stack
              </h4>
              <div className="mt-3 space-y-3">
                {softSkills.length > 0 && (
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-accent">
                      a) Soft Skills
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {softSkills.map((item) => (
                        <span
                          key={item}
                          className="rounded-chip border border-line bg-bg px-2.5 py-0.5 text-xs text-muted"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {technicalSkills.length > 0 && (
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-accent">
                      b) Technical Skills
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {technicalSkills.map((item) => (
                        <span
                          key={item}
                          className="rounded-chip border border-line bg-bg px-2.5 py-0.5 text-xs text-muted"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {professionalSkills.length > 0 && (
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-accent">
                      c) Professional Skills
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {professionalSkills.map((item) => (
                        <span
                          key={item}
                          className="rounded-chip border border-line bg-bg px-2.5 py-0.5 text-xs text-muted"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* 7. Live link and Git repo link */}
            {(project.links.live || project.links.github) && (
              <div className="flex flex-wrap gap-3 border-t border-line pt-5">
                {project.links.live && (
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-btn bg-accent px-4 py-2 text-xs font-medium text-text transition-opacity hover:opacity-90"
                  >
                    Live Link &rarr;
                  </a>
                )}
                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-btn border border-line bg-bg px-4 py-2 text-xs font-medium text-text transition-colors hover:border-muted"
                  >
                    Git Repo &rarr;
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
