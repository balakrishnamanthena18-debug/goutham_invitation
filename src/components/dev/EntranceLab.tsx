"use client";

/* Dev lab uses plain <img> for diagnostic overlays and alpha inspection. */
/* eslint-disable @next/next/no-img-element */

import { useMemo, useState } from "react";
import { DevStudioNav } from "@/components/dev/DevStudioNav";
import { EntranceSequenceLab } from "@/components/dev/EntranceSequenceLab";
import { getAsset } from "@/config/assets";
import {
  doorDiagnosticStyle,
  entranceLabDoorStates,
  entranceLabLayers,
  entranceLabMeta,
  entranceMissingLayers,
  listPetalSpriteAssets,
  resolveLabImage,
  type EntranceLabDoorState,
  type EntranceLabLayerId,
} from "@/config/entrance-lab";

type PreviewBg = "checker" | "light" | "dark";

export function EntranceLab() {
  const [bg, setBg] = useState<PreviewBg>("dark");
  const [opacity, setOpacity] = useState(1);
  const [showMasterCompare, setShowMasterCompare] = useState(false);
  const [alphaOnly, setAlphaOnly] = useState(false);
  const [fxEnabled, setFxEnabled] = useState(false);
  const [doorState, setDoorState] = useState<EntranceLabDoorState>("closed");
  const [visible, setVisible] = useState<Record<EntranceLabLayerId, boolean>>(
    () =>
      Object.fromEntries(
        entranceLabLayers.map((l) => [l.id, l.defaultVisible]),
      ) as Record<EntranceLabLayerId, boolean>,
  );

  const geom = entranceLabMeta.geometry.normalized;
  const primary = getAsset("entrance.primaryBackground");
  const flame = getAsset("effects.transparentFlame");
  const petalSprites = listPetalSpriteAssets();
  const alignment =
    entranceLabMeta.geometry.extractedAssets?.alignmentQuality ??
    entranceLabMeta.geometry.feasibility?.closedStateCompositeReady;
  const feasibility = entranceLabMeta.geometry.feasibility;

  const previewClass = useMemo(() => {
    if (bg === "light") return "bg-[var(--color-silk-ivory)]";
    if (bg === "dark") return "bg-[var(--color-royal-plum)]";
    return "bg-[length:16px_16px] bg-[linear-gradient(45deg,#d7c2a1_25%,transparent_25%),linear-gradient(-45deg,#d7c2a1_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#d7c2a1_75%),linear-gradient(-45deg,transparent_75%,#d7c2a1_75%)] bg-[position:0_0,0_8px,8px_-8px,-8px_0] bg-[#f5ebd6]";
  }, [bg]);

  /** Paint order: base → doors → frame → fx/compare (later = on top). */
  const paintOrder = useMemo(() => {
    const rank: Record<string, number> = {
      base: 10,
      door: 20,
      frame: 30,
      fx: 40,
      compare: 50,
    };
    return [...entranceLabLayers].sort(
      (a, b) =>
        (rank[a.compositeRole ?? "compare"] ?? 50) -
        (rank[b.compositeRole ?? "compare"] ?? 50),
    );
  }, []);

  function toggle(id: EntranceLabLayerId) {
    setVisible((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function applyDoorState(next: EntranceLabDoorState) {
    setDoorState(next);
    setVisible((prev) => {
      const updated = { ...prev };
      // Diagnostic presets — preserve manual toggles for compare layers.
      updated.closedReconstruction = false;
      updated.closedPlate = false;
      updated.geometryOverlay = false;
      if (next === "mandap") {
        updated.doorFrame = false;
        updated.leftDoor = false;
        updated.rightDoor = false;
        updated.emptyDoorway = false;
        updated.innerMandap = true;
      } else {
        updated.innerMandap = false;
        updated.doorFrame = true;
        updated.emptyDoorway = next === "partial" || next === "revealed";
        updated.leftDoor = next === "closed" || next === "partial";
        updated.rightDoor = next === "closed" || next === "partial";
      }
      return updated;
    });
  }

  return (
    <div className="min-h-dvh bg-[var(--bg-page)] text-[var(--text-primary)]">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <DevStudioNav current="entrance" />

        <header className="mb-8">
          <p className="type-eyebrow text-[var(--text-accent-gold)]">
            Development only · Phase 04C
          </p>
          <h1 className="type-hero mt-2">Entrance Laboratory</h1>
          <p className="type-romantic mt-3 max-w-2xl text-[var(--text-secondary)]">
            Masked door/frame validation plus production CSS 3D sequence
            diagnostics. Not exposed on the guest homepage.
          </p>
        </header>

        <EntranceSequenceLab />

        <section className="mb-8 rounded-[var(--radius-lg)] border border-[var(--border-decorative)] bg-[var(--color-soft-ivory)] p-5">
          <h2 className="type-section mb-3">Selected entrance</h2>
          <p className="type-body">
            <span className="font-semibold">Source file:</span>{" "}
            {entranceLabMeta.selectedSourceFilename}
          </p>
          <p className="type-caption mt-2 text-[var(--text-muted)]">
            Registry: {entranceLabMeta.selectedAssetId}
            {primary?.optimizedPath ? ` · ${primary.optimizedPath}` : null}
          </p>
          <p className="mt-3 text-sm text-[var(--text-secondary)]">
            Closed-state alignment:{" "}
            <span className="font-semibold text-[var(--color-royal-kumkum)]">
              {String(alignment)}
            </span>
            {typeof entranceLabMeta.geometry.extractedAssets
              ?.closedReconstructionDiff === "number"
              ? ` · mean RGB diff ${entranceLabMeta.geometry.extractedAssets.closedReconstructionDiff}`
              : null}
          </p>
          <ul className="mt-4 grid gap-2 text-sm text-[var(--text-secondary)] sm:grid-cols-2">
            <li>Door box: {JSON.stringify(geom.doorBox)}</li>
            <li>Center seam X: {geom.centerSeamX}</li>
            <li>
              Left hinge: ({geom.leftHinge.x}, {geom.leftHinge.y})
            </li>
            <li>
              Right hinge: ({geom.rightHinge.x}, {geom.rightHinge.y})
            </li>
            <li>Top arch Y: {geom.topArchBoundaryY}</li>
            <li>Threshold Y: {geom.bottomThresholdY}</li>
            <li>
              Flame ready: {String(feasibility?.flameSpriteReady ?? false)}
            </li>
            <li>
              Petal sprites:{" "}
              {feasibility?.petalSpriteCount ?? petalSprites.length}
            </li>
          </ul>
        </section>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <section>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="type-caption text-[var(--text-muted)]">
                Diagnostic door state
              </span>
              {entranceLabDoorStates.map((state) => (
                <button
                  key={state.id}
                  type="button"
                  className={`rounded-md px-3 py-1.5 text-xs ${
                    doorState === state.id
                      ? "bg-kumkum text-ivory"
                      : "border border-gold/55 text-rosewood"
                  }`}
                  onClick={() => applyDoorState(state.id)}
                  title={state.description}
                >
                  {state.label}
                </button>
              ))}
            </div>

            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="type-caption text-[var(--text-muted)]">
                Preview background
              </span>
              {(
                [
                  ["dark", "Dark"],
                  ["light", "Light"],
                  ["checker", "Checker"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  className={`rounded-md px-3 py-1.5 text-xs ${
                    bg === id
                      ? "bg-kumkum text-ivory"
                      : "border border-gold/55 text-rosewood"
                  }`}
                  onClick={() => setBg(id)}
                >
                  {label}
                </button>
              ))}
              <label className="ml-2 flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                <input
                  type="checkbox"
                  checked={showMasterCompare}
                  onChange={(e) => setShowMasterCompare(e.target.checked)}
                />
                Ghost original master
              </label>
              <label className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                <input
                  type="checkbox"
                  checked={alphaOnly}
                  onChange={(e) => setAlphaOnly(e.target.checked)}
                />
                Alpha inspection
              </label>
              <label className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                <input
                  type="checkbox"
                  checked={fxEnabled}
                  onChange={(e) => setFxEnabled(e.target.checked)}
                />
                Atmosphere FX
              </label>
            </div>

            <div className="mb-3 flex flex-wrap items-center gap-3">
              <label className="type-caption text-[var(--text-muted)]">
                Layer opacity {Math.round(opacity * 100)}%
              </label>
              <input
                type="range"
                min={0.2}
                max={1}
                step={0.05}
                value={opacity}
                onChange={(e) => setOpacity(Number(e.target.value))}
                className="w-40"
              />
            </div>

            <div
              className={`relative mx-auto aspect-[9/16] max-h-[78vh] w-full max-w-md overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-decorative)] ${previewClass}`}
              style={{ perspective: "1400px" }}
            >
              {showMasterCompare && primary?.optimizedPath ? (
                <img
                  src={primary.optimizedPath}
                  alt="Original master ghost"
                  className="absolute inset-0 h-full w-full object-cover opacity-40"
                />
              ) : null}

              {paintOrder.map((layer) => {
                if (!visible[layer.id]) return null;
                if (layer.id === "closedPlate" && showMasterCompare) return null;
                if (
                  !fxEnabled &&
                  (layer.id === "flame" || layer.id === "petals")
                ) {
                  return null;
                }
                if (
                  (layer.id === "leftDoor" || layer.id === "rightDoor") &&
                  (doorState === "revealed" || doorState === "mandap")
                ) {
                  return null;
                }
                const src = resolveLabImage(layer);
                if (!src) return null;

                const isDoor =
                  layer.id === "leftDoor" || layer.id === "rightDoor";
                const style = isDoor
                  ? {
                      opacity,
                      ...(alphaOnly
                        ? { filter: "brightness(0) invert(1)" }
                        : null),
                      ...doorDiagnosticStyle(
                        layer.id === "leftDoor" ? "left" : "right",
                        doorState,
                      ),
                    }
                  : {
                      opacity,
                      ...(alphaOnly
                        ? { filter: "brightness(0) invert(1)" }
                        : null),
                    };

                return (
                  <img
                    key={layer.id}
                    src={src}
                    alt={layer.label}
                    className="absolute inset-0 h-full w-full object-cover"
                    style={style}
                  />
                );
              })}
            </div>
            <p className="type-caption mt-3 text-[var(--text-muted)]">
              Closed / Opening / Revealed / Entered diagnostic presets. Opening
              uses temporary rotateY only — not production animation. Open
              doorway interior is aperture-masked; master exterior stays on the
              architecture frame. Alpha inspection silhouettes opaque pixels
              against the preview background. Atmosphere FX default off for
              compositing diagnosis.
            </p>

            <section className="mt-8">
              <h2 className="type-editorial mb-3">Flame sprite</h2>
              {flame?.optimizedPath ? (
                <div className="flex items-end gap-4 rounded-[var(--radius-lg)] border border-[var(--border-decorative)] bg-[var(--color-royal-plum)] p-4">
                  <img
                    src={flame.optimizedPath}
                    alt={flame.alt}
                    className="h-40 w-auto object-contain"
                  />
                  <p className="type-caption text-[var(--color-silk-ivory)]">
                    {flame.sourceFilename}
                    <span className="mt-1 block opacity-80">
                      {flame.width}×{flame.height} · true alpha · optional for
                      04B
                    </span>
                  </p>
                </div>
              ) : (
                <p className="type-caption text-[var(--text-muted)]">
                  Flame not registered.
                </p>
              )}
            </section>

            <section className="mt-8">
              <h2 className="type-editorial mb-3">
                Petal sprites ({petalSprites.length})
              </h2>
              {petalSprites.length > 0 ? (
                <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
                  {petalSprites.map((petal) => (
                    <div
                      key={petal.id}
                      className="flex aspect-square items-center justify-center rounded-md border border-[var(--border-decorative)] bg-[var(--color-royal-plum)] p-1"
                      title={petal.id}
                    >
                      {petal.optimizedPath ? (
                        <img
                          src={petal.optimizedPath}
                          alt={petal.alt}
                          className="max-h-full max-w-full object-contain"
                        />
                      ) : null}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="type-caption text-[var(--text-muted)]">
                  No petal sprites registered.
                </p>
              )}
            </section>
          </section>

          <aside className="space-y-6">
            <section>
              <h2 className="type-editorial mb-3">Layer visibility</h2>
              <ul className="space-y-2">
                {entranceLabLayers.map((layer) => {
                  const asset = layer.assetId ? getAsset(layer.assetId) : null;
                  const missing =
                    layer.status === "missing" ||
                    asset?.status === "missing" ||
                    (!layer.diagnosticSrc && !resolveLabImage(layer));
                  return (
                    <li key={layer.id}>
                      <label
                        className={`flex cursor-pointer items-start gap-2 rounded-md border border-[var(--border-decorative)] bg-white/40 px-3 py-2 text-sm ${
                          missing ? "opacity-60" : ""
                        }`}
                      >
                        <input
                          type="checkbox"
                          className="mt-1"
                          checked={visible[layer.id]}
                          disabled={missing && !layer.diagnosticSrc}
                          onChange={() => toggle(layer.id)}
                        />
                        <span>
                          <span className="block font-medium">{layer.label}</span>
                          <span className="block text-[var(--text-muted)]">
                            {layer.description}
                          </span>
                          <span className="mt-1 block text-[10px] uppercase tracking-wider text-[var(--text-accent-gold)]">
                            {missing ? "missing" : layer.status}
                            {asset?.sourceFilename
                              ? ` · ${asset.sourceFilename}`
                              : layer.diagnosticSrc
                                ? " · diagnostic"
                                : ""}
                          </span>
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </section>

            <section>
              <h2 className="type-editorial mb-3">04C readiness</h2>
              {entranceMissingLayers.length === 0 ? (
                <p className="rounded-md border border-[var(--border-decorative)] bg-white/40 px-3 py-2 text-sm text-[var(--text-secondary)]">
                  All required entrance layers are registered. Production door
                  sequence uses hinge-origin CSS 3D + GSAP (see lab above).
                </p>
              ) : (
                <ul className="space-y-2">
                  {entranceMissingLayers.map((item) => (
                    <li
                      key={item.id}
                      className="rounded-md border border-dashed border-[var(--border-decorative)] px-3 py-2 text-sm"
                    >
                      <span className="font-medium text-[var(--color-royal-kumkum)]">
                        Missing
                      </span>
                      <span className="mt-1 block">{item.label}</span>
                      <span className="type-caption text-[var(--text-muted)]">
                        {item.id}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              <p className="type-caption mt-3 text-[var(--text-muted)]">
                Flame ({feasibility?.flameSpriteReady ? "ready" : "pending"}) ·
                Petals ({petalSprites.length}) — optional for 04B / used in 04D.
              </p>
            </section>
          </aside>
        </div>

        <section className="mt-10 rounded-[var(--radius-lg)] border border-[var(--border-decorative)] p-5">
          <h2 className="type-section mb-3">04A.1 extraction notes</h2>
          <ul className="type-body list-disc space-y-2 pl-5 text-[var(--text-secondary)]">
            <li>
              Left/right doors and architecture frame extracted from the master
              (true alpha, full-canvas). Closed reconstruction RGB diff{" "}
              <strong>0</strong>.
            </li>
            <li>
              Open doorway aperture-masked — AI exterior drift discarded;
              master exterior preserved on the architecture frame.
            </li>
            <li>
              Inner mandap registered for Entered / blessings continuity.
              Central negative space reserved for Ganesha + typography.
            </li>
            <li>
              Flame + <strong>{petalSprites.length}</strong> petal sprites
              preserved.
            </li>
            <li>
              Production CSS 3D door animation is implemented in Phase 04C
              (`useEntranceSequence` + hinge-origin door leaves).
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}
