import { getAsset } from "@/config/assets";
import { layerStyle, type SceneLayerName } from "@/config/layers";

type Anchor =
  | "top-left"
  | "top-right"
  | "bottom-left"
  | "bottom-right"
  | "top-center"
  | "bottom-center"
  | "center";

const anchorClass: Record<Anchor, string> = {
  "top-left": "top-0 left-0",
  "top-right": "top-0 right-0",
  "bottom-left": "bottom-0 left-0",
  "bottom-right": "bottom-0 right-0",
  "top-center": "top-0 left-1/2 -translate-x-1/2",
  "bottom-center": "bottom-0 left-1/2 -translate-x-1/2",
  center: "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
};

export function DecorativeLayer({
  assetId,
  anchor = "center",
  width = "40%",
  opacity = 1,
  layer = "distantDecoration",
  className = "",
  hideOnMobile = false,
}: {
  assetId: string;
  anchor?: Anchor;
  width?: string | number;
  opacity?: number;
  layer?: SceneLayerName;
  className?: string;
  hideOnMobile?: boolean;
}) {
  const asset = getAsset(assetId);
  const src = asset?.optimizedPath;
  if (!src) return null;

  const widthValue = typeof width === "number" ? `${width}px` : width;

  return (
    <div
      className={`decorative-layer absolute ${anchorClass[anchor]} ${hideOnMobile ? "hidden sm:block" : ""} ${className}`.trim()}
      style={{
        ...layerStyle(layer),
        width: widthValue,
        opacity,
        transformOrigin: "center",
      }}
      aria-hidden
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        className="h-auto w-full object-contain"
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}
