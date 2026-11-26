/* Full-canvas registered plates — keep identical fit/position across layers. */
/* eslint-disable @next/next/no-img-element */

import type { CSSProperties } from "react";
import { getAsset } from "@/config/assets";

export function TempleDoorLayer({
  assetId,
  alt = "",
  priority = false,
  className = "",
  style,
  hidden = false,
}: {
  assetId: string;
  alt?: string;
  priority?: boolean;
  className?: string;
  style?: CSSProperties;
  hidden?: boolean;
}) {
  const asset = getAsset(assetId);
  const src = asset?.optimizedPath;
  if (!src || hidden) return null;

  return (
    <img
      src={src}
      alt={alt}
      className={`entrance-layer ${className}`.trim()}
      style={style}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : "auto"}
      draggable={false}
    />
  );
}
