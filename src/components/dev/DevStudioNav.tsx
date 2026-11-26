import Link from "next/link";

type Studio =
  | "assets"
  | "design"
  | "entrance"
  | "blessings"
  | "date"
  | "family"
  | "sacred"
  | "rituals"
  | "venue"
  | "premium";

export function DevStudioNav({ current }: { current: Studio }) {
  const linkClass = (active: boolean) =>
    `rounded-md px-3 py-1.5 text-xs tracking-wide ${
      active
        ? "bg-kumkum text-ivory"
        : "border border-gold/55 text-rosewood"
    }`;

  return (
    <nav
      className="mb-6 flex flex-wrap items-center gap-2"
      aria-label="Development studios"
    >
      <Link href="/dev/assets" className={linkClass(current === "assets")}>
        Asset Studio
      </Link>
      <Link href="/dev/design-system" className={linkClass(current === "design")}>
        Design Studio
      </Link>
      <Link
        href="/dev/entrance-lab"
        className={linkClass(current === "entrance")}
      >
        Entrance Lab
      </Link>
      <Link
        href="/dev/blessings-lab"
        className={linkClass(current === "blessings")}
      >
        Blessings Lab
      </Link>
      <Link
        href="/dev/date-reveal-lab"
        className={linkClass(current === "date")}
      >
        Date Reveal Lab
      </Link>
      <Link
        href="/dev/family-lab"
        className={linkClass(current === "family")}
      >
        Family Lab
      </Link>
      <Link
        href="/dev/sacred-beginning-lab"
        className={linkClass(current === "sacred")}
      >
        Sacred Lab
      </Link>
      <Link
        href="/dev/rituals-lab"
        className={linkClass(current === "rituals")}
      >
        Rituals Lab
      </Link>
      <Link
        href="/dev/venue-lab"
        className={linkClass(current === "venue")}
      >
        Venue Lab
      </Link>
      <Link
        href="/dev/premium-redesign"
        className={linkClass(current === "premium")}
      >
        Premium Redesign
      </Link>
      <Link
        href="/"
        className="rounded-md px-3 py-1.5 text-xs tracking-wide text-[var(--text-muted)] underline-offset-2 hover:underline"
      >
        Invitation home
      </Link>
    </nav>
  );
}
