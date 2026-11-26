"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "burgundy" | "ivory" | "gold-outline" | "text" | "icon";

const variantClass: Record<ButtonVariant, string> = {
  burgundy: "btn-elegant-burgundy",
  ivory: "btn-elegant-ivory",
  "gold-outline": "btn-elegant-gold",
  text: "btn-elegant-text",
  icon: "btn-elegant-icon",
};

export function ElegantButton({
  children,
  variant = "burgundy",
  loading = false,
  className = "",
  disabled,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: ButtonVariant;
  loading?: boolean;
}) {
  const isDisabled = disabled || loading;

  return (
    <button
      type="button"
      className={`type-button inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius-md)] px-5 py-2.5 transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${variantClass[variant]} ${className}`.trim()}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading ? <span className="type-caption">Please wait…</span> : children}
    </button>
  );
}
