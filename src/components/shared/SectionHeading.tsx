import type { ReactNode } from "react";
import { GoldDivider } from "@/components/shared/GoldDivider";
import { TeluguText } from "@/components/shared/TeluguText";

export function SectionHeading({
  eyebrow,
  heading,
  italicAccent,
  subtitle,
  teluguHeading,
  theme = "light",
  showDivider = true,
  align = "center",
  className = "",
}: {
  eyebrow?: string;
  heading: ReactNode;
  italicAccent?: ReactNode;
  subtitle?: ReactNode;
  teluguHeading?: string;
  theme?: "light" | "dark";
  showDivider?: boolean;
  align?: "center" | "left";
  className?: string;
}) {
  const alignClass = align === "center" ? "text-center items-center" : "text-left items-start";
  const themeClass = theme === "dark" ? "theme-dark" : "theme-light";

  return (
    <header
      className={`flex flex-col gap-[var(--gap-heading)] ${alignClass} ${themeClass} ${className}`.trim()}
    >
      {eyebrow ? <p className="type-eyebrow">{eyebrow}</p> : null}
      {teluguHeading ? (
        <TeluguText variant="heading" as="h2">
          {teluguHeading}
        </TeluguText>
      ) : null}
      <h2 className="type-section max-w-[var(--container-readable)]">{heading}</h2>
      {italicAccent ? (
        <p className="type-romantic max-w-[var(--container-readable)]">{italicAccent}</p>
      ) : null}
      {showDivider ? (
        <GoldDivider tone={theme === "dark" ? "ivory" : "gold"} />
      ) : null}
      {subtitle ? (
        <p
          className="type-body max-w-[var(--container-readable)]"
          style={{
            color:
              theme === "dark"
                ? "var(--text-on-dark-muted)"
                : "var(--text-secondary)",
          }}
        >
          {subtitle}
        </p>
      ) : null}
    </header>
  );
}
