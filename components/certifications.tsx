"use client";

import { motion, useReducedMotion } from "framer-motion";
import { certifications } from "@/content/certifications";
import { CanvasCard } from "@/components/canvas-card";

const EASE = [0.22, 1, 0.36, 1] as const;

function isImagePath(path?: string) {
  if (!path) return false;
  return /\.(png|jpe?g|webp|gif|avif|svg|bmp|jfif)$/i.test(path);
}

function isPdfPath(path?: string) {
  if (!path) return false;
  return /\.pdf$/i.test(path);
}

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
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: EASE }}
      >
        <p className="text-xs font-medium uppercase tracking-widest text-accent">
          Certifications
        </p>
        <h2 className="mt-2 font-display text-[36px] uppercase tracking-tight text-text md:text-[48px]">
          Credentials &amp; learning
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-muted">
          Add certificate images or PDFs to{" "}
          <code className="rounded bg-surface px-1.5 py-0.5 text-xs text-text">
            public/certificates/
          </code>{" "}
          and reference them in{" "}
          <code className="rounded bg-surface px-1.5 py-0.5 text-xs text-text">
            content/certifications.ts
          </code>
          .
        </p>
      </motion.div>

      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {certifications.map((cert, idx) => (
          <CanvasCard
            key={cert.id}
            delay={Math.min(idx * 0.03, 0.25)}
            className="p-4"
          >
            <div className="flex h-full flex-col justify-between gap-3">
              <div>
                {/* Dedicated image preview slot for each certificate */}
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-btn border border-line bg-bg">
                  {isImagePath(cert.file) ? (
                    <img
                      src={cert.file}
                      alt={cert.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : isPdfPath(cert.file) ? (
                    <iframe
                      src={`${cert.file}#toolbar=0&navpanes=0&scrollbar=0`}
                      title={cert.title}
                      loading="lazy"
                      className="pointer-events-none h-full w-full bg-surface"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center px-3 text-center">
                      <span className="font-body text-[11px] uppercase tracking-wider text-muted/70">
                        {cert.file ? "Certificate File" : "Image Slot"}
                      </span>
                    </div>
                  )}
                </div>

                <div className="mt-3 flex items-center justify-between gap-2">
                  <span className="font-body text-[11px] text-accent tabular-nums">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  {cert.date && (
                    <span className="font-body text-[11px] text-muted tabular-nums">
                      {cert.date}
                    </span>
                  )}
                </div>

                <h3 className="mt-1 font-display text-lg uppercase leading-snug tracking-tight text-text">
                  {cert.title}
                </h3>
                {cert.issuer && (
                  <p className="mt-0.5 text-xs text-muted">{cert.issuer}</p>
                )}
              </div>

              {(cert.file || cert.credentialUrl) && (
                <div className="flex flex-wrap gap-3 border-t border-line pt-2.5">
                  {cert.file && (
                    <a
                      href={cert.file}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-text underline-offset-4 hover:underline"
                    >
                      View &rarr;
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
