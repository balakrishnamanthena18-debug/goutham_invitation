"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "motion/react";
import { EntranceAtmosphere } from "@/components/effects/EntranceAtmosphere";
import { EntranceScene } from "@/components/entrance/EntranceScene";
import {
  entranceAnimation,
  hingeOrigin,
  totalSequenceDuration,
} from "@/config/entrance-animation";
import { entranceAudioManifest } from "@/config/entrance-audio";
import {
  flameAnchors,
  qualityProfiles,
  type EffectsQuality,
} from "@/config/entrance-effects";
import { useEntranceAudio } from "@/hooks/useEntranceAudio";
import { useEntranceSequence } from "@/hooks/useEntranceSequence";

const ANGLE_PRESETS = [
  { label: "0°", left: 0, right: 0 },
  { label: "25°", left: 25, right: -25 },
  { label: "45°", left: 45, right: -45 },
  { label: "65°", left: 65, right: -65 },
  {
    label: "Final",
    left: entranceAnimation.leftOpenDeg,
    right: entranceAnimation.rightOpenDeg,
  },
] as const;

/**
 * Development-only cinematic + atmosphere diagnostics.
 * Never mounted on the production homepage.
 */
export function EntranceSequenceLab() {
  const systemReduce = useReducedMotion();
  const typographyRef = useRef<HTMLDivElement>(null);
  const welcomeRef = useRef<HTMLDivElement>(null);
  const particleCountRef = useRef(0);
  const [showHinges, setShowHinges] = useState(true);
  const [showFlameAnchors, setShowFlameAnchors] = useState(false);
  const [previewReduce, setPreviewReduce] = useState(false);
  const [quality, setQuality] = useState<EffectsQuality>("standard");
  const [toggles, setToggles] = useState({
    flames: true,
    petals: true,
    dust: true,
    illumination: true,
  });
  const [petalCount, setPetalCount] = useState(0);

  const reduce = previewReduce || systemReduce;
  const audio = useEntranceAudio();

  const {
    phase,
    busy,
    paused,
    progress,
    angles,
    cameraProgress,
    open,
    replay,
    pause,
    resume,
    seek,
    poseDoors,
    skipToEntered,
    bindRefs,
  } = useEntranceSequence(reduce);

  useEffect(() => {
    bindRefs({
      typography: typographyRef.current,
      welcome: welcomeRef.current,
    });
  }, [bindRefs, phase]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setPetalCount(particleCountRef.current);
    }, 400);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="mt-10 rounded-[var(--radius-lg)] border border-[var(--border-decorative)] bg-[var(--color-soft-ivory)] p-5">
      <header className="mb-4">
        <p className="type-eyebrow text-[var(--text-accent-gold)]">
          Phase 04D · Sequence + atmosphere diagnostics
        </p>
        <h2 className="type-section mt-1">Cinematic entrance laboratory</h2>
        <p className="type-caption mt-2 text-[var(--text-muted)]">
          GSAP doors · inward open L {entranceAnimation.leftOpenDeg}° / R{" "}
          {entranceAnimation.rightOpenDeg}° · hinges {hingeOrigin("left")} /{" "}
          {hingeOrigin("right")} · ~{totalSequenceDuration().toFixed(2)}s ·{" "}
          {flameAnchors.length} flame anchors
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <div className="relative mx-auto aspect-[9/16] w-full max-w-md overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-decorative)] bg-[#12090c]">
          <EntranceScene
            bindRefs={bindRefs}
            phase={phase}
            reducedMotion={reduce}
            showHingeOverlay={showHinges}
            atmosphere={
              <EntranceAtmosphere
                phase={phase}
                reducedMotion={reduce}
                qualityOverride={quality}
                paused={paused}
                showFlameAnchors={showFlameAnchors}
                toggles={toggles}
                particleCountRef={particleCountRef}
              />
            }
          />
          <div
            ref={typographyRef}
            className="pointer-events-none absolute inset-0 z-[20] flex items-center justify-center px-4 text-center text-[var(--color-silk-ivory)]"
          >
            <p className="type-caption tracking-[0.2em]">INVITATION COPY</p>
          </div>
          <div
            ref={welcomeRef}
            className="pointer-events-none absolute inset-0 z-[20] flex items-center justify-center px-4 text-center text-[var(--color-silk-ivory)]"
            style={{ opacity: 0 }}
          >
            <p className="type-caption tracking-[0.2em]">WELCOME</p>
          </div>
        </div>

        <aside className="space-y-4 text-sm">
          <div className="flex flex-wrap gap-2">
            <LabBtn
              onClick={() => void open()}
              disabled={busy || phase !== "closed"}
            >
              Play
            </LabBtn>
            <LabBtn onClick={pause} disabled={!busy || paused}>
              Pause
            </LabBtn>
            <LabBtn onClick={resume} disabled={!paused}>
              Resume
            </LabBtn>
            <LabBtn onClick={replay}>Reset</LabBtn>
            <LabBtn onClick={skipToEntered}>Skip → entered</LabBtn>
            <LabBtn
              onClick={() => {
                replay();
                window.setTimeout(() => void open(), 50);
              }}
            >
              Replay shower
            </LabBtn>
          </div>

          <label className="block">
            <span className="type-caption text-[var(--text-muted)]">
              Timeline scrubber {Math.round(progress * 100)}%
            </span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={progress}
              onChange={(e) => seek(Number(e.target.value))}
              className="mt-1 w-full"
              disabled={!busy && progress === 0 && phase === "closed"}
            />
          </label>

          <dl className="grid grid-cols-2 gap-2 rounded-md border border-[var(--border-decorative)] bg-white/40 p-3 text-xs">
            <dt className="text-[var(--text-muted)]">State</dt>
            <dd className="font-semibold">{phase}</dd>
            <dt className="text-[var(--text-muted)]">Left °</dt>
            <dd className="font-mono">{angles.left.toFixed(1)}</dd>
            <dt className="text-[var(--text-muted)]">Right °</dt>
            <dd className="font-mono">{angles.right.toFixed(1)}</dd>
            <dt className="text-[var(--text-muted)]">Camera</dt>
            <dd className="font-mono">
              {(cameraProgress * 100).toFixed(0)}%
            </dd>
            <dt className="text-[var(--text-muted)]">Petals</dt>
            <dd className="font-mono">{petalCount}</dd>
            <dt className="text-[var(--text-muted)]">Quality</dt>
            <dd>
              {quality} · amb {qualityProfiles[quality].ambientPetals} / shower{" "}
              {qualityProfiles[quality].showerPetals}
            </dd>
          </dl>

          <div>
            <p className="type-caption mb-2 text-[var(--text-muted)]">
              Atmosphere toggles
            </p>
            <div className="flex flex-col gap-1.5 text-xs">
              {(
                [
                  ["flames", "Flame effects"],
                  ["petals", "Petal effects"],
                  ["dust", "Dust effects"],
                  ["illumination", "Ambient illumination"],
                ] as const
              ).map(([key, label]) => (
                <label key={key} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={toggles[key]}
                    onChange={(e) =>
                      setToggles((t) => ({ ...t, [key]: e.target.checked }))
                    }
                  />
                  {label}
                </label>
              ))}
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={showFlameAnchors}
                  onChange={(e) => setShowFlameAnchors(e.target.checked)}
                />
                Flame anchor visualization
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={showHinges}
                  onChange={(e) => setShowHinges(e.target.checked)}
                />
                Hinge overlays
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={previewReduce}
                  onChange={(e) => setPreviewReduce(e.target.checked)}
                />
                Reduced-motion preview
              </label>
            </div>
          </div>

          <label className="block text-xs">
            <span className="type-caption text-[var(--text-muted)]">
              Quality profile
            </span>
            <select
              className="mt-1 w-full rounded-md border border-[var(--border-decorative)] bg-white/70 px-2 py-1.5"
              value={quality}
              onChange={(e) => setQuality(e.target.value as EffectsQuality)}
            >
              <option value="low">Low</option>
              <option value="standard">Standard</option>
              <option value="high">High</option>
            </select>
          </label>

          <div>
            <p className="type-caption mb-2 text-[var(--text-muted)]">
              Door angle presets (inward)
            </p>
            <div className="flex flex-wrap gap-2">
              {ANGLE_PRESETS.map((p) => (
                <LabBtn
                  key={p.label}
                  onClick={() => poseDoors(p.left, p.right)}
                >
                  {p.label}
                </LabBtn>
              ))}
              <LabBtn onClick={skipToEntered}>Skip to entered</LabBtn>
            </div>
          </div>

          <div className="rounded-md border border-[var(--border-decorative)] bg-white/40 p-3 text-xs">
            <p className="font-medium">Audio availability</p>
            <p className="mt-1 text-[var(--text-muted)]">
              Playable files:{" "}
              {audio.playable
                ? audio.availability.filter((a) => a.available).length
                : 0}{" "}
              / {Object.keys(entranceAudioManifest).length}
            </p>
            <ul className="mt-2 space-y-1 text-[var(--text-secondary)]">
              {audio.availability.map((a) => (
                <li key={a.key}>
                  {a.key}: {a.available ? "ready" : "missing"}
                </li>
              ))}
              {audio.availability.length === 0 ? (
                <li>Probing…</li>
              ) : null}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}

function LabBtn({
  children,
  onClick,
  disabled,
}: {
  children: ReactNode;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className="rounded-md border border-gold/55 px-2.5 py-1.5 text-xs text-rosewood disabled:opacity-40"
    >
      {children}
    </button>
  );
}
