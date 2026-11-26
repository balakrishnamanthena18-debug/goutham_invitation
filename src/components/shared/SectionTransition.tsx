type TransitionVariant =
  | "ivory-burgundy"
  | "burgundy-ivory"
  | "ivory-champagne"
  | "burgundy-plum"
  | "silk-border"
  | "floral";

const gradients: Record<TransitionVariant, string> = {
  "ivory-burgundy":
    "linear-gradient(180deg, var(--color-silk-ivory) 0%, var(--color-deep-burgundy) 100%)",
  "burgundy-ivory":
    "linear-gradient(180deg, var(--color-deep-burgundy) 0%, var(--color-silk-ivory) 100%)",
  "ivory-champagne":
    "linear-gradient(180deg, var(--color-silk-ivory) 0%, var(--color-champagne) 100%)",
  "burgundy-plum":
    "linear-gradient(180deg, var(--color-deep-burgundy) 0%, var(--color-royal-plum) 100%)",
  "silk-border":
    "linear-gradient(180deg, transparent, var(--color-antique-gold), transparent)",
  floral:
    "linear-gradient(180deg, var(--color-champagne) 0%, var(--color-silk-ivory) 50%, var(--color-champagne) 100%)",
};

export function SectionTransition({
  variant = "ivory-burgundy",
  className = "",
}: {
  variant?: TransitionVariant;
  className?: string;
}) {
  const isLine = variant === "silk-border";

  return (
    <div
      className={`${isLine ? "h-px w-full opacity-60" : "h-16 w-full"} ${className}`.trim()}
      style={{ background: gradients[variant] }}
      aria-hidden
    />
  );
}
