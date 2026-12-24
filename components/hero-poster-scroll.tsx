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

  const { scrollYProgress } = useScroll();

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

    // Cover-fit image cleanly across any device aspect ratio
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

    const observer = new ResizeObserver(handleResize);
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    window.addEventListener("resize", handleResize);
    window.addEventListener("orientationchange", handleResize);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("orientationchange", handleResize);
    };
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

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-bg"
    >
      {prefersReducedMotion ? (
        <img
          src={FRAME_PATHS[0]}
          alt=""
          className="h-full w-full object-cover object-center opacity-85 md:translate-x-[10%]"
        />
      ) : (
        <canvas
          ref={canvasRef}
          className="h-full w-full opacity-85 md:translate-x-[10%]"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-bg/25 via-bg/10 to-bg/40" />
    </div>
  );
}
