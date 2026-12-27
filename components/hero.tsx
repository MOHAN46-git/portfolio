"use client";

import { motion, useReducedMotion } from "framer-motion";
import { AVAILABILITY_LABELS, profile } from "@/content/profile";
import { HeroGrid } from "@/components/hero-grid";
import { AgentCursor } from "@/components/agent-cursor";
import { Counter } from "@/components/counter";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative flex min-h-screen w-full items-center overflow-hidden bg-transparent pt-24 pb-20">
      <HeroGrid />

      {/* Subtle scattered multiplayer cursors in empty outer space */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto max-w-[1440px]"
      >
        <AgentCursor
          label="ARCH"
          className="absolute right-[7%] top-[19%] -rotate-6 opacity-75 md:right-[11%] md:top-[22%]"
        />
        <AgentCursor
          label="UI"
          className="hidden sm:inline-flex absolute right-[24%] top-[36%] rotate-3 opacity-60 lg:right-[27%]"
        />
        <AgentCursor
          label="AI"
          className="absolute bottom-[14%] right-[9%] -rotate-3 opacity-70 md:bottom-[18%] md:right-[6%]"
        />
        <AgentCursor
          label="EVAL"
          className="hidden lg:inline-flex absolute bottom-[9%] right-[31%] rotate-6 opacity-55"
        />
        <AgentCursor
          label="FLOW"
          className="hidden xl:inline-flex absolute left-[3%] top-[16%] -rotate-12 opacity-50"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 md:px-16">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="lg:col-span-8"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-chip border border-accent/30 bg-surface px-3 py-1 text-xs text-muted">
              <span
                className="h-1.5 w-1.5 rounded-full bg-accent"
                aria-hidden="true"
              />
              <span>{AVAILABILITY_LABELS[profile.availability]}</span>
            </div>

            <h1 className="font-display text-[56px] uppercase leading-[0.95] tracking-tight text-text mix-blend-difference sm:text-[78px] lg:text-[104px]">
              {profile.name}
            </h1>

            <p className="mt-3 font-display text-[26px] uppercase leading-[1.05] tracking-tight text-text/90 sm:text-[36px] lg:text-[44px]">
              {profile.role}
            </p>

            <p className="mt-6 max-w-xl font-body text-base leading-[1.6] text-muted md:text-lg">
              {profile.pitch}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="rounded-btn bg-accent px-5 py-3 text-sm font-medium text-text transition-opacity hover:opacity-90"
              >
                View Projects
              </a>
              {profile.resumeFile && (
                <a
                  href={profile.resumeFile}
                  download
                  className="rounded-btn border border-line bg-surface px-5 py-3 text-sm font-medium text-text transition-colors hover:border-muted"
                >
                  Download Resume
                </a>
              )}
              <a
                href="#contact"
                className="rounded-btn border border-line bg-surface px-5 py-3 text-sm font-medium text-muted transition-colors hover:border-muted hover:text-text"
              >
                Let&apos;s Talk
              </a>
            </div>
          </motion.div>

          {/* NOW status card */}
          {profile.nowStatus && (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12, ease: EASE }}
              className="lg:col-span-4"
            >
              <div className="rounded-card border border-accent/25 bg-surface/90 p-5 backdrop-blur-sm">
                <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-widest text-accent tabular-nums">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  <span>{profile.nowStatus.label}</span>
                </div>
                <p className="mt-2 font-display text-2xl uppercase tracking-tight text-text">
                  {profile.nowStatus.project}
                </p>
                <p className="mt-1.5 text-sm leading-[1.6] text-muted">
                  {profile.nowStatus.description}
                </p>
              </div>
            </motion.div>
          )}
        </div>

        {/* 3 hero metrics */}
        {profile.heroMetrics.length > 0 && (
          <div className="mt-14 grid grid-cols-3 gap-4 border-t border-line pt-8 max-w-xl">
            {profile.heroMetrics.slice(0, 3).map((metric) => (
              <div key={metric.label}>
                <div className="font-display text-3xl text-text tabular-nums md:text-4xl">
                  <Counter value={metric.value} suffix={metric.suffix} />
                </div>
                <div className="mt-1 text-xs text-muted">{metric.label}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
