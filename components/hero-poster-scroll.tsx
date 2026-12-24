"use client";

import { useEffect, useRef } from "react";
import {
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";

const FRAME_NUMBERS = [
  ...Array.from({ length: 68 }, (_, i) => i + 1),
  70,
  71,
];

const FRAME_PATHS = FRAME_NUMBERS.map(
  (n) => `/images/hero-poster/frame_${String(n).padStart(3, "0")}.jpg`
);

export function HeroPosterScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const lastFrameRef = useRef<number>(-1);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const drawFrame = (index: number) => {
    const canvas = canvasRef.current;
    const img = imagesRef.current[index];
    if (!canvas || !img || !img.complete || img.naturalWidth === 0) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const targetW = Math.max(1, Math.round(rect.width * dpr));
    const targetH = Math.max(1, Math.round(rect.height * dpr));

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    // Cover-fit image into canvas
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = targetW / targetH;
    let drawW = targetW;
    let drawH = targetH;
    let offsetX = 0;
    let offsetY = 0;

    if (imgRatio > canvasRatio) {
      drawW = targetH * imgRatio;
      offsetX = (targetW - drawW) / 2;
    } else {
      drawH = targetW / imgRatio;
      offsetY = (targetH - drawH) / 2;
    }

    ctx.clearRect(0, 0, targetW, targetH);
    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  };

  useEffect(() => {
    if (prefersReducedMotion) return;

    const loadedImages: HTMLImageElement[] = FRAME_PATHS.map((src, idx) => {
      const img = new Image();
      img.decoding = "async";
      img.src = src;
      if (idx === 0) {
        img.onload = () => drawFrame(0);
      }
      return img;
    });

    imagesRef.current = loadedImages;

    const handleResize = () => {
      const index = Math.max(0, lastFrameRef.current);
      drawFrame(index);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [prefersReducedMotion]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (prefersReducedMotion) return;
    const index = Math.min(
      FRAME_PATHS.length - 1,
      Math.max(0, Math.round(latest * (FRAME_PATHS.length - 1)))
    );
    if (index !== lastFrameRef.current) {
      lastFrameRef.current = index;
      drawFrame(index);
    }
  });

  if (prefersReducedMotion) {
    return (
      <section
        aria-label="Portrait showcase"
        className="relative w-full overflow-hidden border-b border-line bg-bg"
      >
        <div className="relative mx-auto max-w-[1280px] aspect-[16/9]">
          <img
            src={FRAME_PATHS[0]}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover opacity-80"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg via-transparent to-bg"
          />
        </div>
      </section>
    );
  }

  return (
    <div ref={containerRef} className="relative h-[220vh] w-full bg-bg">
      <section
        aria-label="Scroll-driven portrait sequence"
        className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden bg-bg"
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="h-full w-full object-cover opacity-85"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg via-transparent to-bg"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-bg/70 via-transparent to-bg/70"
        />
      </section>
    </div>
  );
}
