"use client";

import { motion, useReducedMotion } from "framer-motion";
import { profile } from "@/content/profile";
import { principles } from "@/content/about";
import { CanvasCard } from "@/components/canvas-card";

const EASE = [0.22, 1, 0.36, 1] as const;

export function About() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="mx-auto max-w-[1280px] px-6 py-24 md:px-16"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55, ease: EASE }}
      >
        <p className="text-xs font-medium uppercase tracking-widest text-accent">
          About
        </p>
        <h2 className="mt-2 font-display text-[36px] uppercase tracking-tight text-text md:text-[48px]">
          How I build products
        </h2>
        <p className="mt-5 max-w-2xl text-base leading-[1.6] text-muted md:text-lg">
          {profile.summary}
        </p>
      </motion.div>

      {principles.length > 0 && (
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {principles.map((item, idx) => (
            <CanvasCard key={item.number} delay={idx * 0.08}>
              <span className="font-body text-xs font-medium text-accent tabular-nums">
                {item.number}
              </span>
              <h3 className="mt-3 font-display text-2xl uppercase tracking-tight text-text">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-[1.6] text-muted">
                {item.description}
              </p>
            </CanvasCard>
          ))}
        </div>
      )}
    </section>
  );
}
