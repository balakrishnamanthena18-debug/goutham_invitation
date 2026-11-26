import type { CSSProperties } from "react";

type MonogramTone = "gold" | "kumkum" | "ivory" | "rosewood";

const toneFill: Record<MonogramTone, string> = {
  gold: "var(--color-antique-gold)",
  kumkum: "var(--color-royal-kumkum)",
  ivory: "var(--color-silk-ivory)",
  rosewood: "var(--color-rosewood)",
};

export function WeddingMonogram({
  size = 96,
  tone = "gold",
  className = "",
  title = "Goutham and Madhuri monogram",
}: {
  size?: number;
  tone?: MonogramTone;
  className?: string;
  title?: string;
}) {
  const fill = toneFill[tone];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      role="img"
      aria-label={title}
      className={className}
      style={{ color: fill } as CSSProperties}
    >
      <title>{title}</title>
      <circle
        cx="60"
        cy="60"
        r="54"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        opacity="0.7"
      />
      <circle
        cx="60"
        cy="60"
        r="48"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.75"
        opacity="0.45"
      />
      <path
        d="M60 18c2.2 8 3 16 3 24s-.8 16-3 24c-2.2-8-3-16-3-24s.8-16 3-24Z"
        fill="currentColor"
        opacity="0.35"
      />
      <text
        x="42"
        y="72"
        fill="currentColor"
        fontFamily="var(--font-script)"
        fontSize="42"
        textAnchor="middle"
      >
        G
      </text>
      <text
        x="78"
        y="78"
        fill="currentColor"
        fontFamily="var(--font-script)"
        fontSize="42"
        textAnchor="middle"
      >
        M
      </text>
      <circle cx="60" cy="96" r="2.2" fill="currentColor" />
    </svg>
  );
}
