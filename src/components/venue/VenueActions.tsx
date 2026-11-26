"use client";

import { useState } from "react";
import { buildGoogleCalendarUrl, downloadWeddingIcs } from "@/lib/calendar";
import { copyVenueAddress, venueDirectionsUrl } from "@/lib/venue";
import { weddingVenueConfig } from "@/config/wedding-venue";

export function VenueActions() {
  const { copy } = weddingVenueConfig;
  const directions = venueDirectionsUrl();
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  const onCopy = async () => {
    const result = await copyVenueAddress();
    setStatus(result);
    window.setTimeout(() => setStatus("idle"), 2800);
  };

  return (
    <div className="mx-auto mt-8 flex w-full max-w-sm flex-col gap-3 px-2">
      {directions ? (
        <a
          href={directions}
          target="_blank"
          rel="noopener noreferrer"
          className="venue-action-btn venue-action-primary"
        >
          {copy.directions}
        </a>
      ) : null}

      <button type="button" className="venue-action-btn" onClick={onCopy}>
        {copy.copyAddress}
      </button>

      <a
        href={buildGoogleCalendarUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="venue-action-btn"
      >
        {copy.googleCalendar}
      </a>
      <p className="type-caption text-center text-[0.62rem] text-[var(--color-muted-brown)]">
        {copy.googleCalendarNote}
      </p>

      <button
        type="button"
        className="venue-action-btn"
        onClick={() => downloadWeddingIcs()}
      >
        {copy.downloadIcs}
      </button>

      <p
        className="type-caption min-h-[1.25rem] text-center text-[var(--color-muted-brown)]"
        role="status"
        aria-live="polite"
      >
        {status === "copied"
          ? copy.copied
          : status === "failed"
            ? copy.copyFailed
            : ""}
      </p>
    </div>
  );
}
