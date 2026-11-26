import type { ReactNode } from "react";

type TeluguVariant = "heading" | "devotional" | "body";

const variantClass: Record<TeluguVariant, string> = {
  heading: "type-telugu-heading",
  devotional: "type-telugu-devotional",
  body: "type-telugu-body",
};

export function TeluguText({
  children,
  variant = "body",
  as: Tag = "p",
  className = "",
}: {
  children: ReactNode;
  variant?: TeluguVariant;
  as?: "p" | "h2" | "h3" | "span" | "div";
  className?: string;
}) {
  return (
    <Tag lang="te" className={`${variantClass[variant]} ${className}`.trim()}>
      {children}
    </Tag>
  );
}
