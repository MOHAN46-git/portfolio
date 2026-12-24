"use client";

import { motion, useReducedMotion } from "framer-motion";
import { skillGroups } from "@/content/skills";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Skills() {
  const prefersReducedMotion = useReducedMotion();

  if (skillGroups.length === 0) return null;

  return (
    <section
      id="skills"
      className="mx-auto max-w-[1280px] border-t border-line px-6 py-24 md:px-24"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        <p className="text-xs font-medium uppercase tracking-widest text-muted">
          Skills
        </p>
        <h2 className="mt-2 font-display text-[32px] font-semibold tracking-tight text-text md:text-[40px]">
          Tools &amp; stack
        </h2>
      </motion.div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {skillGroups.map((group, index) => (
          <motion.div
            key={group.name}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.6,
              delay: prefersReducedMotion ? 0 : index * 0.08,
              ease: EASE,
            }}
            className="rounded-card border border-line bg-surface p-6"
          >
            <h3 className="font-display text-lg font-semibold text-text">
              {group.name}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-chip border border-line bg-bg px-3 py-1 text-xs text-muted"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
