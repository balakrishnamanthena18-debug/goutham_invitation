"use client";

import { ChevronDown } from "lucide-react";

export function ScrollIndicator({
  label = "Continue",
  onActivate,
  className = "",
}: {
  label?: string;
  onActivate?: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      className={`group inline-flex flex-col items-center gap-1 text-[var(--text-secondary)] transition-opacity hover:opacity-80 ${className}`}
      aria-label={label}
      onClick={onActivate}
    >
      <span className="type-eyebrow">{label}</span>
      <ChevronDown
        className="h-5 w-5 transition-transform duration-300 group-hover:translate-y-0.5"
        aria-hidden
      />
    </button>
  );
}
