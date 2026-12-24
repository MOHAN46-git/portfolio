"use client";

import { motion, useReducedMotion } from "framer-motion";
import { processSteps } from "@/content/process";

const EASE = [0.22, 1, 0.36, 1] as const;

export function HowIThink() {
  const prefersReducedMotion = useReducedMotion();

  if (processSteps.length === 0) return null;

  return (
    <section
      id="how-i-think"
      className="mx-auto max-w-[1280px] border-t border-line px-6 py-24 md:px-24"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        <p className="text-xs font-medium uppercase tracking-widest text-muted">
          Process
        </p>
        <h2 className="mt-2 font-display text-[32px] font-semibold tracking-tight text-text md:text-[40px]">
          How I think
        </h2>
      </motion.div>

      <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {processSteps.map((step, index) => (
          <motion.li
            key={step.number}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.6,
              delay: prefersReducedMotion ? 0 : index * 0.08,
              ease: EASE,
            }}
            className="rounded-card border border-line bg-surface p-5"
          >
            <span className="font-display text-xs font-semibold text-accent">
              {step.number}
            </span>
            <h3 className="mt-3 font-display text-base font-semibold text-text">
              {step.title}
            </h3>
            <p className="mt-2 text-xs leading-[1.6] text-muted md:text-sm">
              {step.description}
            </p>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
