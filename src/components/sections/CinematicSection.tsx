import type { ReactNode } from "react";

type SectionTheme = "light" | "champagne" | "dark" | "finale";

const themeClass: Record<SectionTheme, string> = {
  light: "atmosphere-ivory theme-light",
  champagne: "atmosphere-champagne theme-light",
  dark: "atmosphere-burgundy theme-dark",
  finale: "atmosphere-finale theme-dark",
};

export function CinematicSection({
  id,
  children,
  theme = "light",
  minHeight = "auto",
  className = "",
  ariaLabel,
}: {
  id?: string;
  children: ReactNode;
  theme?: SectionTheme;
  minHeight?: "auto" | "screen" | "comfortable";
  className?: string;
  ariaLabel?: string;
}) {
  const heightClass =
    minHeight === "screen"
      ? "min-h-dvh"
      : minHeight === "comfortable"
        ? "min-h-[70dvh]"
        : "";

  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={`relative isolate overflow-hidden ${themeClass[theme]} ${heightClass} ${className}`.trim()}
    >
      {children}
    </section>
  );
}
