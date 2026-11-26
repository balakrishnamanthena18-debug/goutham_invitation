"use client";

import { useState } from "react";
import { CalendarPlus } from "lucide-react";
import { ElegantButton } from "@/components/shared/ElegantButton";
import {
  buildGoogleCalendarUrl,
  downloadWeddingIcs,
} from "@/lib/calendar";

export function AddToCalendarButton({ className = "" }: { className?: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`relative flex flex-col items-center ${className}`.trim()}>
      <ElegantButton
        variant="burgundy"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
      >
        <CalendarPlus className="h-4 w-4" aria-hidden />
        Add to Calendar
      </ElegantButton>

      {open ? (
        <div
          role="menu"
          className="mt-3 flex w-full max-w-xs flex-col gap-2 rounded-[var(--radius-md)] border border-[var(--border-decorative)] bg-[rgb(252_247_238_/0.96)] p-3 shadow-md"
        >
          <a
            role="menuitem"
            className="type-button rounded-md px-3 py-2 text-center text-[var(--color-royal-kumkum)] underline-offset-2 hover:underline"
            href={buildGoogleCalendarUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
          >
            Google Calendar
          </a>
          <ElegantButton
            role="menuitem"
            variant="gold-outline"
            className="w-full"
            onClick={() => {
              downloadWeddingIcs();
              setOpen(false);
            }}
          >
            Download .ics
          </ElegantButton>
        </div>
      ) : null}
    </div>
  );
}
