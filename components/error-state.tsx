"use client";

import { useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

export function ErrorState({
  message = "Couldn't load this section",
  onRetry,
}: ErrorStateProps) {
  const prefersReducedMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoFailed, setVideoFailed] = useState(false);

  const handleRetry = () => {
    const video = videoRef.current;
    if (video) {
      video.currentTime = 0;
      void video.play().catch(() => undefined);
    }
    onRetry?.();
  };

  return (
    <div
      role="alert"
      className="flex flex-col items-center justify-center rounded-card border border-line bg-surface px-6 py-12 text-center"
    >
      {!prefersReducedMotion && !videoFailed && (
        <video
          ref={videoRef}
          aria-hidden="true"
          muted
          playsInline
          autoPlay
          poster="/images/error-poster/frame_001.jpg"
          onError={() => setVideoFailed(true)}
          className="mb-4 h-36 w-36 object-contain"
        >
          <source src="/videos/error-crash-landing.webm" type="video/webm" />
          <source src="/videos/error-crash-landing.mp4" type="video/mp4" />
        </video>
      )}

      <p className="font-display text-base font-medium text-text">{message}</p>

      {onRetry && (
        <button
          type="button"
          onClick={handleRetry}
          className="mt-4 rounded-btn border border-line bg-bg px-4 py-2 text-xs font-medium text-text transition-colors hover:border-muted"
        >
          Retry
        </button>
      )}
    </div>
  );
}
