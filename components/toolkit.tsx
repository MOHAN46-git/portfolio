"use client";

import { motion, useReducedMotion } from "framer-motion";
import { toolkitGroups } from "@/content/toolkit";
import { CanvasCard } from "@/components/canvas-card";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Toolkit() {
  const prefersReducedMotion = useReducedMotion();

  if (toolkitGroups.length === 0) return null;

  return (
    <section
      id="toolkit"
      className="mx-auto max-w-[1280px] border-t border-line px-6 py-24 md:px-16"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55, ease: EASE }}
      >
        <p className="text-xs font-medium uppercase tracking-widest text-accent">
          Toolkit
        </p>
        <h2 className="mt-2 font-display text-[36px] uppercase tracking-tight text-text md:text-[48px]">
          Six core domains
        </h2>
      </motion.div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {toolkitGroups.map((group, idx) => (
          <CanvasCard key={group.name} delay={idx * 0.05}>
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-xl uppercase tracking-tight text-text">
                {group.name}
              </h3>
              <span className="font-body text-[11px] text-accent tabular-nums">
                0{idx + 1}
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-chip border border-line bg-bg px-3 py-1 font-body text-xs text-muted tabular-nums transition-transform duration-200 hover:-translate-y-0.5 hover:scale-105 hover:border-accent/50 hover:text-text"
                >
                  {item}
                </span>
              ))}
            </div>
          </CanvasCard>
        ))}
      </div>
    </section>
  );
}
