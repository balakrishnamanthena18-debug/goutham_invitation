import { coupleDisplayNames, getWeddingDateParts } from "@/lib/wedding-date";

/** Hidden (and revealed) ivory date card — real HTML beneath the scratch canvas. */
export function DateRevealContent({ className = "" }: { className?: string }) {
  const parts = getWeddingDateParts();
  const names = coupleDisplayNames();

  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center bg-[linear-gradient(180deg,#fbf6eb_0%,#f3ead6_55%,#efe4cc_100%)] px-4 py-6 text-center ${className}`.trim()}
    >
      <p
        className="text-[0.68rem] font-medium uppercase tracking-[0.28em]"
        style={{ color: "#8a6a2f", fontFamily: "var(--font-display)" }}
      >
        {parts.monthEn}
      </p>
      <p
        className="mt-1 text-[clamp(3.5rem,18vw,5.5rem)] font-medium leading-none"
        style={{ color: "#6b1d2a", fontFamily: "var(--font-display)" }}
      >
        {parts.dayNum}
      </p>
      <p
        className="mt-3 text-[0.68rem] font-medium uppercase tracking-[0.18em]"
        style={{ color: "#5c3d2e", fontFamily: "var(--font-display)" }}
      >
        {parts.weekdayEn} · {parts.year}
      </p>
      <p
        className="mt-4 text-[0.8rem]"
        style={{ color: "#5c3d2e", fontFamily: "var(--font-body)" }}
      >
        {names}
      </p>
    </div>
  );
}
