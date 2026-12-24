"use client";

interface AgentCursorProps {
  label?: string;
  className?: string;
}

export function AgentCursor({ label, className = "" }: AgentCursorProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none inline-flex items-start gap-1 ${className}`}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        className="shrink-0 drop-shadow-sm"
      >
        <path
          d="M2 1.5L13.5 7.5L8.2 9.1L6.6 14.5L2 1.5Z"
          fill="#8E3B3B"
          stroke="#fafafa"
          strokeWidth="1"
          strokeLinejoin="round"
        />
      </svg>
      {label && (
        <span className="mt-2 rounded-chip bg-accent px-2 py-0.5 font-body text-[10px] font-medium tracking-wide text-text tabular-nums">
          {label}
        </span>
      )}
    </div>
  );
}
