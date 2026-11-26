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
  /**
   * CSS 3D door leaves require ancestors without overflow:hidden / isolate,
   * which flatten preserve-3d in WebKit/Blink.
   */
  allowOverflow = false,
}: {
  id?: string;
  children: ReactNode;
  theme?: SectionTheme;
  minHeight?: "auto" | "screen" | "comfortable";
  className?: string;
  ariaLabel?: string;
  allowOverflow?: boolean;
}) {
  const heightClass =
    minHeight === "screen"
      ? "min-h-dvh"
      : minHeight === "comfortable"
        ? "min-h-[70dvh]"
        : "";

  const containment = allowOverflow ? "overflow-visible" : "isolate overflow-hidden";

  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={`relative ${containment} ${themeClass[theme]} ${heightClass} ${className}`.trim()}
    >
      {children}
    </section>
  );
}
