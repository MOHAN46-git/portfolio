"use client";

import { motion, useReducedMotion } from "framer-motion";

interface CanvasCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function CanvasCard({
  children,
  className = "",
  delay = 0,
}: CanvasCardProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      whileHover={prefersReducedMotion ? undefined : { y: -5, scale: 1.02 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: 0.35,
        delay: prefersReducedMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`group relative rounded-card border border-accent/20 bg-surface p-6 transition-colors hover:border-accent/60 ${className}`}
    >
      {/* Corner selection handles on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-1 -top-1 h-2 w-2 border border-accent bg-bg opacity-0 transition-opacity duration-200 group-hover:opacity-100"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-1 -top-1 h-2 w-2 border border-accent bg-bg opacity-0 transition-opacity duration-200 group-hover:opacity-100"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-1 -left-1 h-2 w-2 border border-accent bg-bg opacity-0 transition-opacity duration-200 group-hover:opacity-100"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-1 -right-1 h-2 w-2 border border-accent bg-bg opacity-0 transition-opacity duration-200 group-hover:opacity-100"
      />

      {children}
    </motion.div>
  );
}
