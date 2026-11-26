"use client";

import { useMemo, useState, type ReactNode } from "react";
import { DevStudioNav } from "@/components/dev/DevStudioNav";
import type { ProductionAsset } from "@/types/assets";

type PreviewMode = "light" | "dark" | "checker";

function formatBytes(n: number | null) {
  if (n == null) return "—";
  if (n < 1024) return `${n} B`;
  if (n < 1_048_576) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / 1_048_576).toFixed(2)} MB`;
}

function CheckerBg({ children }: { children: ReactNode }) {
  return (
    <div
      className="relative flex min-h-40 items-center justify-center overflow-hidden rounded-md"
      style={{
        backgroundImage:
          "linear-gradient(45deg,#ccc 25%,transparent 25%),linear-gradient(-45deg,#ccc 25%,transparent 25%),linear-gradient(45deg,transparent 75%,#ccc 75%),linear-gradient(-45deg,transparent 75%,#ccc 75%)",
        backgroundSize: "16px 16px",
        backgroundPosition: "0 0,0 8px,8px -8px,-8px 0",
      }}
    >
      {children}
    </div>
  );
}

function PreviewShell({
  mode,
  children,
}: {
  mode: PreviewMode;
  children: ReactNode;
}) {
  if (mode === "checker") return <CheckerBg>{children}</CheckerBg>;
  const bg = mode === "dark" ? "bg-neutral-900" : "bg-[#f7f1e8]";
  return (
    <div className={`flex min-h-40 items-center justify-center rounded-md ${bg}`}>
      {children}
    </div>
  );
}

export function AssetGallery({
  assets,
  totals,
}: {
  assets: ProductionAsset[];
  totals: {
    sourceFiles: number;
    uniqueSources: number;
    duplicates: number;
    registered: number;
    ready: number;
    provisional: number;
    missing: number;
  };
}) {
  const [query, setQuery] = useState("");
  const [screen, setScreen] = useState("all");
  const [category, setCategory] = useState("all");
  const [previewMode, setPreviewMode] = useState<PreviewMode>("checker");
  const [expanded, setExpanded] = useState<ProductionAsset | null>(null);

  const screens = useMemo(() => {
    const s = new Set<string>();
    assets.forEach((a) => a.screens.forEach((x) => s.add(x)));
    return ["all", ...Array.from(s).sort()];
  }, [assets]);

  const categories = useMemo(() => {
    const s = new Set(assets.map((a) => a.category));
    return ["all", ...Array.from(s).sort()];
  }, [assets]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return assets.filter((a) => {
      if (screen !== "all" && !a.screens.includes(screen)) return false;
      if (category !== "all" && a.category !== category) return false;
      if (!q) return true;
      return (
        a.id.toLowerCase().includes(q) ||
        (a.sourceFilename ?? "").toLowerCase().includes(q) ||
        a.alt.toLowerCase().includes(q) ||
        (a.optimizedPath ?? "").toLowerCase().includes(q)
      );
    });
  }, [assets, query, screen, category]);

  const byScreen = useMemo(() => {
    const map = new Map<string, ProductionAsset[]>();
    for (const a of filtered) {
      const keys = a.screens.length ? a.screens : ["unassigned"];
      for (const k of keys) {
        if (screen !== "all" && k !== screen) continue;
        if (!map.has(k)) map.set(k, []);
        map.get(k)!.push(a);
      }
    }
    return Array.from(map.entries()).sort(([a], [b]) => a.localeCompare(b));
  }, [filtered, screen]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 text-[var(--text-primary)]">
      <DevStudioNav current="assets" />
      <header className="mb-8">
        <p className="text-xs uppercase tracking-[0.25em] text-[var(--text-muted)]">
          Development only
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">
          Wedding Asset Studio
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[var(--color-royal-kumkum)]/80">
          Asset management and visual inspection for the Goutham & Madhuri invitation.
          Not part of the public wedding experience.
        </p>
      </header>

      <section className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
        {[
          ["Source files", totals.sourceFiles],
          ["Unique", totals.uniqueSources],
          ["Duplicates", totals.duplicates],
          ["Registered", totals.registered],
          ["Ready", totals.ready],
          ["Provisional", totals.provisional],
          ["Missing", totals.missing],
        ].map(([label, value]) => (
          <div
            key={label}
            className="rounded-lg border border-[var(--color-royal-kumkum)]/15 bg-white/50 px-3 py-3"
          >
            <p className="text-[10px] uppercase tracking-wider text-[var(--color-royal-kumkum)]/60">
              {label}
            </p>
            <p className="mt-1 text-2xl font-semibold">{value}</p>
          </div>
        ))}
      </section>

      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end">
        <label className="flex-1 text-xs">
          Search
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="mt-1 w-full rounded-md border border-[var(--color-royal-kumkum)]/20 bg-white px-3 py-2 text-sm"
            placeholder="id, filename, alt…"
          />
        </label>
        <label className="text-xs">
          Screen
          <select
            value={screen}
            onChange={(e) => setScreen(e.target.value)}
            className="mt-1 block w-full rounded-md border border-[var(--color-royal-kumkum)]/20 bg-white px-3 py-2 text-sm sm:w-40"
          >
            {screens.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <label className="text-xs">
          Category
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="mt-1 block w-full rounded-md border border-[var(--color-royal-kumkum)]/20 bg-white px-3 py-2 text-sm sm:w-44"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
        <label className="text-xs">
          Preview
          <select
            value={previewMode}
            onChange={(e) => setPreviewMode(e.target.value as PreviewMode)}
            className="mt-1 block w-full rounded-md border border-[var(--color-royal-kumkum)]/20 bg-white px-3 py-2 text-sm sm:w-36"
          >
            <option value="checker">Checkerboard</option>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </label>
      </div>

      <p className="mb-4 text-xs text-[var(--color-royal-kumkum)]/60">
        Showing {filtered.length} of {assets.length} registered entries
      </p>

      {byScreen.map(([screenKey, list]) => (
        <section key={screenKey} className="mb-10">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-[0.2em]">
            Screen {screenKey}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((asset) => (
              <article
                key={`${screenKey}-${asset.id}`}
                className="overflow-hidden rounded-xl border border-[var(--color-royal-kumkum)]/15 bg-white/60"
              >
                <button
                  type="button"
                  className="block w-full text-left"
                  onClick={() => setExpanded(asset)}
                >
                  <PreviewShell mode={previewMode}>
                    {asset.optimizedPath ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={asset.optimizedPath}
                        alt={asset.alt}
                        className="max-h-48 max-w-full object-contain p-2"
                      />
                    ) : (
                      <p className="px-4 py-8 text-center text-xs text-[var(--color-royal-kumkum)]/50">
                        Missing asset
                      </p>
                    )}
                  </PreviewShell>
                </button>
                <div className="space-y-1 px-3 py-3 text-xs">
                  <p className="font-semibold">{asset.id}</p>
                  <p className="truncate text-[var(--color-royal-kumkum)]/70">
                    {asset.sourceFilename ?? "—"}
                  </p>
                  <p className="truncate text-[var(--color-royal-kumkum)]/70">
                    {asset.optimizedPath ?? "unavailable"}
                  </p>
                  <p>
                    {asset.width && asset.height
                      ? `${asset.width}×${asset.height}`
                      : "—"}{" "}
                    · {formatBytes(asset.optimizedBytes)}{" "}
                    {asset.originalBytes
                      ? `(was ${formatBytes(asset.originalBytes)})`
                      : ""}
                  </p>
                  <p>
                    Screens: {asset.screens.join(", ") || "—"} ·{" "}
                    {asset.transparency} · {asset.status}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}

      {expanded ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setExpanded(null)}
          onKeyDown={(e) => {
            if (e.key === "Escape") setExpanded(null);
          }}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-auto rounded-xl bg-[var(--wedding-ivory)] p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-semibold">{expanded.id}</h3>
                <p className="text-xs text-[var(--color-royal-kumkum)]/70">
                  {expanded.sourceFilename}
                </p>
              </div>
              <button
                type="button"
                className="rounded-md border border-[var(--color-royal-kumkum)]/30 px-3 py-1 text-xs"
                onClick={() => setExpanded(null)}
              >
                Close
              </button>
            </div>
            <PreviewShell mode={previewMode}>
              {expanded.optimizedPath ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={expanded.optimizedPath}
                  alt={expanded.alt}
                  className="max-h-[60vh] max-w-full object-contain p-3"
                />
              ) : null}
            </PreviewShell>
            <dl className="mt-4 grid gap-2 text-xs sm:grid-cols-2">
              <div>
                <dt className="opacity-60">Optimized</dt>
                <dd>{expanded.optimizedPath}</dd>
              </div>
              <div>
                <dt className="opacity-60">Dimensions</dt>
                <dd>
                  {expanded.width}×{expanded.height}
                </dd>
              </div>
              <div>
                <dt className="opacity-60">Sizes</dt>
                <dd>
                  {formatBytes(expanded.optimizedBytes)} / orig{" "}
                  {formatBytes(expanded.originalBytes)}
                </dd>
              </div>
              <div>
                <dt className="opacity-60">Transparency</dt>
                <dd>{expanded.transparency}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="opacity-60">Notes</dt>
                <dd>{expanded.notes ?? "—"}</dd>
              </div>
            </dl>
          </div>
        </div>
      ) : null}
    </div>
  );
}
