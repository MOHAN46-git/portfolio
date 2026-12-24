"use client";

import { motion, useReducedMotion } from "framer-motion";
import { mantra } from "@/content/mantra";

export function Mantra() {
  const prefersReducedMotion = useReducedMotion();

  if (!mantra.quote) return null;

  return (
    <section
      aria-label="Mantra"
      className="mx-auto max-w-[1280px] border-t border-line px-6 py-24 md:px-16"
    >
      <motion.blockquote
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-card border border-accent/25 bg-surface px-6 py-12 text-center md:px-16 md:py-16"
      >
        <p className="mx-auto max-w-3xl font-display text-3xl uppercase leading-[1.12] tracking-tight text-text md:text-5xl">
          &ldquo;{mantra.quote}&rdquo;
        </p>
        {mantra.attribution && (
          <footer className="mt-6 font-body text-xs uppercase tracking-widest text-accent">
            &mdash; {mantra.attribution}
          </footer>
        )}
      </motion.blockquote>
    </section>
  );
}
