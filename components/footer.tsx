"use client";

import { motion, useReducedMotion } from "framer-motion";
import { AgentCursor } from "@/components/agent-cursor";
import { profile } from "@/content/profile";

const SWARM_CURSORS = [
  { label: "UI", angle: 0, mobile: true },
  { label: "AI", angle: 60, mobile: true },
  { label: "API", angle: 120, mobile: true },
  { label: "OPS", angle: 180, mobile: false },
  { label: "EVAL", angle: 240, mobile: false },
  { label: "FLOW", angle: 300, mobile: false },
];

export function Footer() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <footer className="relative overflow-hidden border-t border-line bg-bg/60">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center px-6 py-20 md:px-16">
        {/* Circular AgentCursor swarm */}
        <div className="relative flex h-48 w-48 items-center justify-center">
          <span className="font-display text-5xl tracking-tight text-accent select-none">
            {profile.monogram}
          </span>

          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            animate={prefersReducedMotion ? undefined : { rotate: 360 }}
            transition={
              prefersReducedMotion
                ? undefined
                : { repeat: Infinity, duration: 18, ease: "linear" }
            }
          >
            {SWARM_CURSORS.map((cursor) => {
              const rad = (cursor.angle * Math.PI) / 180;
              const radius = 84;
              const x = Math.cos(rad) * radius;
              const y = Math.sin(rad) * radius;
              return (
                <div
                  key={cursor.label}
                  className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 ${
                    cursor.mobile ? "inline-flex" : "hidden sm:inline-flex"
                  }`}
                  style={{
                    transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                  }}
                >
                  <AgentCursor label={cursor.label} />
                </div>
              );
            })}
          </motion.div>
        </div>

        <div className="mt-10 flex w-full flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-xs text-muted">
          <span className="tabular-nums">
            &copy; {new Date().getFullYear()} {profile.name}
          </span>
          <div className="flex items-center gap-6">
            {profile.resumeFile && (
              <a
                href={profile.resumeFile}
                download
                className="transition-colors hover:text-text"
              >
                Download Resume
              </a>
            )}
            <a href="#top" className="transition-colors hover:text-text">
              Back to top &uarr;
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
