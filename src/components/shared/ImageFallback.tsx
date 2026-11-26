"use client";

import { useState } from "react";

export function ImageFallback({
  src,
  alt,
  className = "",
  fallbackLabel = "Image unavailable",
}: {
  src: string | null | undefined;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex items-center justify-center bg-[var(--color-champagne)] text-[var(--text-muted)] ${className}`}
        role="img"
        aria-label={fallbackLabel}
      >
        <span className="type-caption px-3 text-center">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
