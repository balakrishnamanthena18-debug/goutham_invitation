import type { ReactNode } from "react";

export function SafeAreaContainer({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`safe-area-pad ${className}`.trim()}>{children}</div>;
}
