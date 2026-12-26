"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { experience } from "@/content/experience";
import { Counter } from "@/components/counter";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Experience() {
  const prefersReducedMotion = useReducedMotion();

  if (experience.length === 0) return null;

  return (
    <section
      id="experience"
      className="mx-auto max-w-[1280px] border-t border-line px-6 py-24 md:px-16"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55, ease: EASE }}
      >
        <p className="text-xs font-medium uppercase tracking-widest text-accent">
          Experience
        </p>
        <h2 className="mt-2 font-display text-[36px] uppercase tracking-tight text-text md:text-[48px]">
          Timeline
        </h2>
      </motion.div>

      <div className="relative mt-10 pl-6 md:pl-8">
        {/* Static vertical line */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 top-0 w-px bg-accent/25"
        />

        {/* Animated light wave flowing down the line */}
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute left-[-1px] top-0 h-28 w-[3px] rounded-full bg-gradient-to-b from-transparent via-accent to-transparent opacity-90"
            animate={{ y: ["0%", "340%"] }}
            transition={{
              repeat: Infinity,
              duration: 4.5,
              ease: "linear",
            }}
          />
        )}

        <ol className="space-y-8">
          {experience.map((entry, index) => (
            <motion.li
              key={entry.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={
                prefersReducedMotion ? undefined : { x: 4 }
              }
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.4,
                delay: prefersReducedMotion ? 0 : index * 0.05,
                ease: EASE,
              }}
              className="relative grid gap-4 md:grid-cols-12 md:items-start"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[29px] top-2 h-2.5 w-2.5 rounded-full bg-accent md:-left-[37px]"
              />

              <div className="md:col-span-9">
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="rounded-chip border border-line bg-surface px-2.5 py-0.5 font-body text-[11px] font-medium text-accent tabular-nums">
                    {entry.year}
                  </span>
                  <span className="text-xs text-muted tabular-nums">
                    {entry.period}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-2xl uppercase tracking-tight text-text">
                  {entry.role}
                </h3>
                <p className="text-sm font-medium text-muted">
                  {entry.company}
                </p>
                <p className="mt-2 max-w-2xl text-sm leading-[1.6] text-muted">
                  {entry.summary}
                </p>

                {entry.highlights.length > 0 && (
                  <ul className="mt-3 space-y-1 text-sm text-muted">
                    {entry.highlights.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="text-accent" aria-hidden="true">
                          &ndash;
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-4">
                  <Link
                    href={`/experience/${entry.id}`}
                    className="inline-flex items-center rounded-btn border border-accent/30 bg-surface px-3.5 py-1.5 text-xs font-medium text-text transition-colors hover:border-accent hover:bg-accent/15"
                  >
                    View Detail &rarr;
                  </Link>
                </div>
              </div>

              {entry.metric && (
                <div className="md:col-span-3 md:text-right">
                  <div className="font-display text-3xl text-text tabular-nums">
                    <Counter
                      value={entry.metric.value}
                      suffix={entry.metric.suffix}
                    />
                  </div>
                  <div className="text-xs text-muted">{entry.metric.label}</div>
                </div>
              )}
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
