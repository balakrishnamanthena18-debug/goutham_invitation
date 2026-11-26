"use client";

import type { ReactNode } from "react";

export function RoyalStack({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`royal-stack ${className}`}>{children}</div>;
}

export function RoyalLine({
  children,
  variant = "body",
  as: Tag = "p",
  className = "",
}: {
  children: ReactNode;
  variant?: "eyebrow" | "title" | "hero" | "body" | "caption" | "telugu" | "venue";
  as?: "p" | "h1" | "h2" | "h3";
  className?: string;
}) {
  return (
    <Tag className={`royal-line royal-line--${variant} ${className}`.trim()}>
      {children}
    </Tag>
  );
}
