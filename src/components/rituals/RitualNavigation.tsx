"use client";

import type { RitualDefinition } from "@/config/wedding-rituals";

export function RitualNavigation({
  rituals,
  activeId,
  onSelect,
}: {
  rituals: RitualDefinition[];
  activeId: string;
  onSelect: (id: string) => void;
}) {
  const index = Math.max(
    0,
    rituals.findIndex((r) => r.id === activeId),
  );
  const prev = rituals[index - 1];
  const next = rituals[index + 1];

  return (
    <nav
      className="ritual-nav mx-auto mt-4 flex max-w-md items-center justify-between gap-3 px-2"
      aria-label="Ritual navigator"
    >
      <button
        type="button"
        className="ritual-nav-btn"
        disabled={!prev}
        onClick={() => prev && onSelect(prev.id)}
      >
        Previous
      </button>

      <div className="flex items-center gap-1.5" role="tablist" aria-label="Rituals">
        {rituals.map((r) => (
          <button
            key={r.id}
            type="button"
            role="tab"
            aria-selected={r.id === activeId}
            aria-label={r.englishTitle}
            className={`ritual-nav-dot ${r.id === activeId ? "is-active" : ""}`}
            onClick={() => onSelect(r.id)}
          />
        ))}
      </div>

      <button
        type="button"
        className="ritual-nav-btn"
        disabled={!next}
        onClick={() => next && onSelect(next.id)}
      >
        Next
      </button>
    </nav>
  );
}
