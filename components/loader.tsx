"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

interface LoaderProps {
  ready?: boolean;
}

export function Loader({ ready = true }: LoaderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [fadingOut, setFadingOut] = useState(false);
  const [showSlowNotice, setShowSlowNotice] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const slowTimer = setTimeout(() => {
      if (!ready) setShowSlowNotice(true);
    }, 8000);
    return () => clearTimeout(slowTimer);
  }, [ready]);

  useEffect(() => {
    if (!ready) return;
    setFadingOut(true);
    const hideTimer = setTimeout(() => {
      setVisible(false);
    }, 500);
    return () => clearTimeout(hideTimer);
  }, [ready]);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-bg transition-opacity duration-500 ${
        fadingOut ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      {!prefersReducedMotion && !videoFailed ? (
        <video
          aria-hidden="true"
          muted
          playsInline
          autoPlay
          loop={!ready}
          poster="/images/loading-poster/frame_001.jpg"
          onError={() => setVideoFailed(true)}
          className="h-48 w-48 object-contain md:h-64 md:w-64"
        >
          <source src="/videos/loading-perfect-landing.webm" type="video/webm" />
          <source src="/videos/loading-perfect-landing.mp4" type="video/mp4" />
        </video>
      ) : (
        <div
          aria-hidden="true"
          className="h-8 w-8 animate-spin rounded-full border-2 border-line border-t-accent"
        />
      )}

      <p className="mt-4 text-xs tracking-wide text-muted">
        {showSlowNotice ? "Still loading…" : "Loading"}
      </p>
    </div>
  );
}
