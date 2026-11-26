import { getAsset } from "@/config/assets";
import { layerStyle } from "@/config/layers";

function pickVariant(
  variants: Record<string, string>,
  preferredWidth?: number,
): string | null {
  if (!preferredWidth) return null;
  const widths = Object.keys(variants)
    .map(Number)
    .filter((n) => !Number.isNaN(n))
    .sort((a, b) => a - b);
  if (!widths.length) return null;
  const match =
    widths.find((w) => w >= preferredWidth) ?? widths[widths.length - 1];
  return variants[String(match)] ?? null;
}

export function SceneBackground({
  assetId,
  preferredWidth = 768,
  objectFit = "cover",
  objectPosition,
  overlay = "none",
  vignette = false,
  priority = false,
  className = "",
}: {
  assetId: string;
  preferredWidth?: number;
  objectFit?: "cover" | "contain";
  objectPosition?: string;
  overlay?: "none" | "light" | "dark";
  vignette?: boolean;
  priority?: boolean;
  className?: string;
}) {
  const asset = getAsset(assetId);
  const variant = asset ? pickVariant(asset.variants, preferredWidth) : null;
  const src = variant ?? asset?.optimizedPath ?? null;

  return (
    <div
      className={`absolute inset-0 overflow-hidden ${className}`.trim()}
      style={layerStyle("baseBackground")}
      aria-hidden
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt=""
          className="absolute inset-0 h-full w-full"
          style={{
            objectFit,
            objectPosition: objectPosition ?? asset?.objectPosition ?? "center",
          }}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
        />
      ) : (
        <div className="absolute inset-0 bg-[var(--color-champagne)]" />
      )}
      {overlay === "light" ? (
        <div
          className="absolute inset-0 overlay-readability-light"
          style={layerStyle("readabilityOverlay")}
        />
      ) : null}
      {overlay === "dark" ? (
        <div
          className="absolute inset-0 overlay-readability-dark"
          style={layerStyle("readabilityOverlay")}
        />
      ) : null}
      {vignette ? (
        <div
          className="absolute inset-0 vignette-soft"
          style={layerStyle("ambientEffects")}
        />
      ) : null}
    </div>
  );
}
