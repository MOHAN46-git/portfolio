"use client";

import { motion, useReducedMotion } from "framer-motion";
import { certifications } from "@/content/certifications";
import { CanvasCard } from "@/components/canvas-card";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Certifications() {
  const prefersReducedMotion = useReducedMotion();

  if (certifications.length === 0) return null;

  return (
    <section
      id="certifications"
      className="mx-auto max-w-[1280px] border-t border-line px-6 py-24 md:px-16"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55, ease: EASE }}
      >
        <p className="text-xs font-medium uppercase tracking-widest text-accent">
          Certifications
        </p>
        <h2 className="mt-2 font-display text-[36px] uppercase tracking-tight text-text md:text-[48px]">
          Credentials &amp; learning
        </h2>
      </motion.div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert, idx) => (
          <CanvasCard key={cert.id} delay={idx * 0.05}>
            <div className="flex h-full flex-col justify-between gap-4">
              <div>
                <span className="font-body text-[11px] text-accent tabular-nums">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-display text-xl uppercase tracking-tight text-text">
                  {cert.title}
                </h3>
                {(cert.issuer || cert.date) && (
                  <p className="mt-1.5 text-xs text-muted tabular-nums">
                    {[cert.issuer, cert.date].filter(Boolean).join(" · ")}
                  </p>
                )}
              </div>

              {(cert.file || cert.credentialUrl) && (
                <div className="flex flex-wrap gap-3 border-t border-line pt-3">
                  {cert.file && (
                    <a
                      href={cert.file}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-text underline-offset-4 hover:underline"
                    >
                      View certificate &rarr;
                    </a>
                  )}
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-muted underline-offset-4 hover:text-text hover:underline"
                    >
                      Verify &rarr;
                    </a>
                  )}
                </div>
              )}
            </div>
          </CanvasCard>
        ))}
      </div>
    </section>
  );
}
