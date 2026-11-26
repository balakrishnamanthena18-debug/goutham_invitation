import { weddingConfig } from "@/config/wedding";

export function venueDirectionsUrl(): string | null {
  const v = weddingConfig.venue;
  return v.directionsUrl || v.googleMapsUrl || null;
}

export function venueAddressPlain(): string {
  const v = weddingConfig.venue;
  if (v.address?.trim()) {
    return v.address
      .split("\n")
      .map((l) => l.trim().replace(/,$/, ""))
      .filter(Boolean)
      .join(", ");
  }
  return [v.name, v.landmark, v.locality, v.city].filter(Boolean).join(", ");
}

export function venueAddressLines(): string[] {
  const v = weddingConfig.venue;
  if (v.address?.trim()) {
    return v.address
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
  }
  return [v.name, v.landmark, [v.locality, v.city].filter(Boolean).join(", ")]
    .filter(Boolean) as string[];
}

export async function copyVenueAddress(): Promise<"copied" | "failed"> {
  const text = venueAddressPlain();
  if (!text) return "failed";
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return "copied";
    }
  } catch {
    /* fall through */
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok ? "copied" : "failed";
  } catch {
    return "failed";
  }
}
