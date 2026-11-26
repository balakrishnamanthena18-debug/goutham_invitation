type DividerVariant = "diamond" | "lotus" | "floral" | "line";

export function GoldDivider({
  variant = "diamond",
  className = "",
  tone = "gold",
}: {
  variant?: DividerVariant;
  className?: string;
  tone?: "gold" | "ivory";
}) {
  const stroke = tone === "ivory" ? "var(--color-silk-ivory)" : "var(--ornament-gold)";

  if (variant === "line") {
    return (
      <div
        className={`mx-auto h-px w-24 ${className}`}
        style={{ background: stroke }}
        aria-hidden
      />
    );
  }

  return (
    <svg
      className={`mx-auto block ${className}`}
      width="160"
      height="24"
      viewBox="0 0 160 24"
      aria-hidden
    >
      <line
        x1="8"
        y1="12"
        x2="62"
        y2="12"
        stroke={stroke}
        strokeWidth="1"
        opacity="0.75"
      />
      <line
        x1="98"
        y1="12"
        x2="152"
        y2="12"
        stroke={stroke}
        strokeWidth="1"
        opacity="0.75"
      />
      {variant === "diamond" ? (
        <path
          d="M80 4 L88 12 L80 20 L72 12 Z"
          fill="none"
          stroke={stroke}
          strokeWidth="1.25"
        />
      ) : null}
      {variant === "lotus" ? (
        <path
          d="M80 18c-4-4-7-7-7-10a7 7 0 0 1 14 0c0 3-3 6-7 10Z"
          fill="none"
          stroke={stroke}
          strokeWidth="1.2"
        />
      ) : null}
      {variant === "floral" ? (
        <>
          <circle cx="80" cy="12" r="3" fill="none" stroke={stroke} />
          <circle cx="80" cy="12" r="6.5" fill="none" stroke={stroke} opacity="0.55" />
        </>
      ) : null}
    </svg>
  );
}
