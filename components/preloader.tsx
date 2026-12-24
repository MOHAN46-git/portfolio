"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { AgentCursor } from "@/components/agent-cursor";

const ORBIT_CURSORS = [
  { label: "UI", angle: 0 },
  { label: "AI", angle: 90 },
  { label: "API", angle: 180 },
  { label: "EVAL", angle: 270 },
];

export function Preloader({ monogram = "MK" }: { monogram?: string }) {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, prefersReducedMotion ? 350 : 1200);
    return () => clearTimeout(timer);
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-bg"
        >
          <div className="relative flex h-44 w-44 items-center justify-center">
            <span className="font-display text-6xl tracking-tight text-accent select-none">
              {monogram}
            </span>

            {!prefersReducedMotion && (
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                animate={{ rotate: 360 }}
                transition={{
                  repeat: Infinity,
                  duration: 3.2,
                  ease: "linear",
                }}
              >
                {ORBIT_CURSORS.map((cursor) => {
                  const rad = (cursor.angle * Math.PI) / 180;
                  const radius = 78;
                  const x = Math.cos(rad) * radius;
                  const y = Math.sin(rad) * radius;
                  return (
                    <div
                      key={cursor.label}
                      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                      style={{
                        transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                      }}
                    >
                      <AgentCursor label={cursor.label} />
                    </div>
                  );
                })}
              </motion.div>
            )}
          </div>
          <span className="sr-only">Loading portfolio</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
