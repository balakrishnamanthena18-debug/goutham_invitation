"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { getAsset } from "@/config/assets";
import {
  entranceAnimation,
  type EntrancePhase,
} from "@/config/entrance-animation";
import { livingEntranceMotion } from "@/config/living-entrance";
import {
  dispatchEntranceComplete,
  dispatchEntrancePhase,
} from "@/lib/entrance-events";

export type EntranceSequenceOptions = {
  onComplete?: () => void;
  onPhaseChange?: (phase: EntrancePhase) => void;
};

export type EntranceSceneRefs = {
  camera: HTMLElement | null;
  leftDoor: HTMLElement | null;
  rightDoor: HTMLElement | null;
  openDoorway: HTMLElement | null;
  mandap: HTMLElement | null;
  typography: HTMLElement | null;
  readability: HTMLElement | null;
  welcome: HTMLElement | null;
};

function setIf(el: HTMLElement | null | undefined, vars: gsap.TweenVars) {
  if (el) gsap.set(el, vars);
}

function preloadSrc(src: string | null | undefined): Promise<void> {
  if (!src) return Promise.resolve();
  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => resolve();
    img.onerror = () => resolve();
    img.src = src;
  });
}

async function preloadEntranceInteriors() {
  const open = getAsset("entrance.emptyDoorway");
  const mandap = getAsset("entrance.innerMandap");
  await Promise.all([
    preloadSrc(open?.optimizedPath),
    preloadSrc(mandap?.optimizedPath),
  ]);
}

function readAngles(r: EntranceSceneRefs) {
  const left = Number(gsap.getProperty(r.leftDoor, "rotateY")) || 0;
  const right = Number(gsap.getProperty(r.rightDoor, "rotateY")) || 0;
  return { left, right };
}

export function useEntranceSequence(
  reducedMotion: boolean | null,
  options: EntranceSequenceOptions = {},
) {
  const [phase, setPhase] = useState<EntrancePhase>("closed");
  const [busy, setBusy] = useState(false);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [angles, setAngles] = useState({ left: 0, right: 0 });
  const [cameraProgress, setCameraProgress] = useState(0);

  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const idleCameraRef = useRef<gsap.core.Tween | null>(null);
  const refsRef = useRef<EntranceSceneRefs>({
    camera: null,
    leftDoor: null,
    rightDoor: null,
    openDoorway: null,
    mandap: null,
    typography: null,
    readability: null,
    welcome: null,
  });
  const phaseRef = useRef<EntrancePhase>("closed");
  const optionsRef = useRef(options);
  const reduce = Boolean(reducedMotion);
  const completedRef = useRef(false);

  const stopIdleCamera = useCallback(() => {
    idleCameraRef.current?.kill();
    idleCameraRef.current = null;
  }, []);

  useEffect(() => {
    optionsRef.current = options;
  }, [options]);

  const notifyComplete = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    dispatchEntranceComplete(reduce);
    optionsRef.current.onComplete?.();
  }, [reduce]);

  const setPhaseSafe = useCallback((next: EntrancePhase) => {
    phaseRef.current = next;
    setPhase(next);
    dispatchEntrancePhase(next);
    optionsRef.current.onPhaseChange?.(next);
    if (next === "entered") {
      notifyComplete();
    }
    if (next === "closed") {
      completedRef.current = false;
    }
  }, [notifyComplete]);

  const killTimeline = useCallback(() => {
    stopIdleCamera();
    timelineRef.current?.kill();
    timelineRef.current = null;
    setPaused(false);
  }, [stopIdleCamera]);

  const syncDiagnostics = useCallback((tl?: gsap.core.Timeline | null) => {
    const r = refsRef.current;
    setAngles(readAngles(r));
    if (tl) setProgress(tl.progress());
    const scale = Number(gsap.getProperty(r.camera, "scale")) || 1;
    const { scale: target } = entranceAnimation.camera;
    setCameraProgress(
      Math.max(0, Math.min(1, (scale - 1) / Math.max(0.001, target - 1))),
    );
  }, []);

  const resetTransforms = useCallback(() => {
    const r = refsRef.current;
    const persp = entranceAnimation.doorTransformPerspective;
    setIf(r.leftDoor, {
      rotateY: 0,
      transformPerspective: persp,
      force3D: true,
    });
    setIf(r.rightDoor, {
      rotateY: 0,
      transformPerspective: persp,
      force3D: true,
    });
    setIf(r.camera, { scale: 1, xPercent: 0, yPercent: 0, force3D: true });
    setIf(r.openDoorway, { opacity: 1 });
    setIf(r.typography, { opacity: 1, y: 0 });
    setIf(r.readability, { opacity: 1 });
    setIf(r.welcome, { opacity: 0, y: 12 });
    setAngles({ left: 0, right: 0 });
    setProgress(0);
    setCameraProgress(0);
  }, []);

  const bindRefs = useCallback((partial: Partial<EntranceSceneRefs>) => {
    refsRef.current = { ...refsRef.current, ...partial };
  }, []);

  const replay = useCallback(() => {
    killTimeline();
    resetTransforms();
    setBusy(false);
    setPhaseSafe("closed");
  }, [killTimeline, resetTransforms, setPhaseSafe]);

  const skipToEntered = useCallback(() => {
    killTimeline();
    const r = refsRef.current;
    const { leftOpenDeg, rightOpenDeg, camera, doorTransformPerspective } =
      entranceAnimation;
    setIf(r.leftDoor, {
      rotateY: leftOpenDeg,
      transformPerspective: doorTransformPerspective,
      force3D: true,
    });
    setIf(r.rightDoor, {
      rotateY: rightOpenDeg,
      transformPerspective: doorTransformPerspective,
      force3D: true,
    });
    setIf(r.camera, {
      scale: camera.scale,
      yPercent: camera.yPercent,
      force3D: true,
    });
    setIf(r.openDoorway, { opacity: 1 });
    setIf(r.typography, { opacity: 0 });
    setIf(r.readability, { opacity: 0 });
    setIf(r.welcome, { opacity: 1, y: 0 });
    setAngles({ left: leftOpenDeg, right: rightOpenDeg });
    setProgress(1);
    setCameraProgress(1);
    setBusy(false);
    setPhaseSafe("entered");
  }, [killTimeline, setPhaseSafe]);

  const pause = useCallback(() => {
    timelineRef.current?.pause();
    setPaused(true);
  }, []);

  const resume = useCallback(() => {
    if (!timelineRef.current) return;
    timelineRef.current.resume();
    setPaused(false);
  }, []);

  const seek = useCallback(
    (value: number) => {
      const tl = timelineRef.current;
      if (!tl) return;
      const clamped = Math.max(0, Math.min(1, value));
      tl.progress(clamped).pause();
      setPaused(true);
      syncDiagnostics(tl);
    },
    [syncDiagnostics],
  );

  /** Lab helper: pose doors at a specific absolute angle without timeline. */
  const poseDoors = useCallback(
    (leftDeg: number, rightDeg: number) => {
      killTimeline();
      const r = refsRef.current;
      const persp = entranceAnimation.doorTransformPerspective;
      const openAmt = Math.min(
        1,
        Math.max(Math.abs(leftDeg), Math.abs(rightDeg)) /
          Math.abs(entranceAnimation.leftOpenDeg),
      );
      setIf(r.leftDoor, {
        rotateY: leftDeg,
        transformPerspective: persp,
        force3D: true,
      });
      setIf(r.rightDoor, {
        rotateY: rightDeg,
        transformPerspective: persp,
        force3D: true,
      });
      setIf(r.camera, { scale: 1, xPercent: 0, yPercent: 0, force3D: true });
      /* Corridor only through the physical gap — not through wood alpha. */
      setIf(r.openDoorway, { opacity: 0.55 + openAmt * 0.45 });
      setIf(r.typography, { opacity: openAmt < 0.08 ? 1 : 0 });
      setIf(r.readability, { opacity: openAmt < 0.08 ? 1 : 0.15 });
      setIf(r.welcome, { opacity: 0 });
      setAngles({ left: leftDeg, right: rightDeg });
      setProgress(openAmt);
      setCameraProgress(0);
      setBusy(false);
      setPhaseSafe(leftDeg === 0 && rightDeg === 0 ? "closed" : "opening");
    },
    [killTimeline, setPhaseSafe],
  );

  const open = useCallback(async () => {
    if (busy || phaseRef.current !== "closed") return;
    setBusy(true);
    setPhaseSafe("preparing");
    stopIdleCamera();

    await preloadEntranceInteriors();

    const r = refsRef.current;
    if (!r.leftDoor || !r.rightDoor || !r.camera) {
      skipToEntered();
      return;
    }

    killTimeline();
    resetTransforms();

    const t = entranceAnimation.timing;
    const { leftOpenDeg, rightOpenDeg, camera, doorTransformPerspective } =
      entranceAnimation;

    // Ensure perspective is stamped before any rotation (ancestor overflow can fail alone)
    setIf(r.leftDoor, {
      rotateY: 0,
      transformPerspective: doorTransformPerspective,
      force3D: true,
    });
    setIf(r.rightDoor, {
      rotateY: 0,
      transformPerspective: doorTransformPerspective,
      force3D: true,
    });

    if (reduce) {
      const doorDur = entranceAnimation.reducedMotionDoorDuration;
      const tl = gsap.timeline({
        defaults: { ease: "power2.out" },
        onUpdate: () => syncDiagnostics(tl),
        onComplete: () => {
          setBusy(false);
          setPhaseSafe("entered");
          setProgress(1);
          setCameraProgress(1);
        },
      });
      timelineRef.current = tl;
      tl.add(() => setPhaseSafe("preparing"), 0);
      tl.to([r.typography, r.readability].filter(Boolean), {
        opacity: 0,
        duration: entranceAnimation.reducedMotionDuration * 0.45,
      });
      tl.add(() => setPhaseSafe("opening"));
      tl.to(
        r.leftDoor,
        {
          rotateY: leftOpenDeg,
          duration: doorDur,
          ease: "power2.out",
          force3D: true,
        },
        "doors",
      );
      tl.to(
        r.rightDoor,
        {
          rotateY: rightOpenDeg,
          duration: doorDur,
          ease: "power2.out",
          force3D: true,
        },
        "doors",
      );
      tl.add(() => setPhaseSafe("revealed"));
      tl.add(() => setPhaseSafe("entering"));
      tl.to(r.camera, {
        scale: camera.scale,
        yPercent: camera.yPercent,
        duration: 0.28,
        force3D: true,
      });
      tl.to(r.welcome, { opacity: 1, y: 0, duration: 0.15 }, "-=0.05");
      return;
    }

    const tl = gsap.timeline({
      defaults: { ease: "power2.inOut" },
      onUpdate: () => syncDiagnostics(tl),
      onComplete: () => {
        setBusy(false);
        setPaused(false);
        setPhaseSafe("entered");
        setProgress(1);
        setCameraProgress(1);
      },
    });
    timelineRef.current = tl;

    // Typography dissolves; architecture + closed doors stay
    tl.add(() => setPhaseSafe("preparing"), 0);
    tl.to(
      [r.typography, r.readability].filter(Boolean),
      { opacity: 0, y: -6, duration: t.typographyFade, ease: "power2.out" },
      0,
    );

    tl.to({}, { duration: t.anticipation });

    // Heavy wooden doors open inward — must complete before handoff
    tl.add(() => setPhaseSafe("opening"));
    tl.to(
      r.leftDoor,
      {
        rotateY: leftOpenDeg,
        duration: t.doorOpen,
        ease: "power3.inOut",
        force3D: true,
      },
      "doors",
    );
    tl.to(
      r.rightDoor,
      {
        rotateY: rightOpenDeg,
        duration: t.doorOpen,
        ease: "power3.inOut",
        force3D: true,
      },
      `doors+=${t.doorStagger}`,
    );

    // Hold clean open doorway so the corridor is readable
    tl.add(() => setPhaseSafe("revealed"));
    tl.to({}, { duration: t.holdRevealed });

    // Camera push only after doors are fully open (modest scale avoids edge bleed)
    tl.add(() => setPhaseSafe("entering"));
    tl.to(
      r.camera,
      {
        scale: camera.scale,
        yPercent: camera.yPercent,
        duration: t.cameraEnter,
        ease: "power2.inOut",
        force3D: true,
      },
      "enter",
    );
    /* Keep corridor fully opaque during dolly */
    tl.set(r.openDoorway, { opacity: 1 }, "enter");

    tl.to({}, { duration: t.settle });
    tl.to(
      r.welcome,
      {
        opacity: 1,
        y: 0,
        duration: Math.max(0.15, t.settle),
        ease: "power2.out",
      },
      "-=0.1",
    );
  }, [
    busy,
    killTimeline,
    reduce,
    resetTransforms,
    setPhaseSafe,
    skipToEntered,
    stopIdleCamera,
    syncDiagnostics,
  ]);

  /** Subtle closed-door camera breath — independent of full-scene zoom. */
  useEffect(() => {
    stopIdleCamera();
    if (reduce || phase !== "closed" || busy) return;

    let attempts = 0;
    let raf = 0;
    const start = () => {
      const cam = refsRef.current.camera;
      if (!cam) {
        if (attempts++ < 40) raf = window.requestAnimationFrame(start);
        return;
      }
      const { scale, yPercent, durationSec } = livingEntranceMotion.idleCamera;
      gsap.set(cam, { scale: 1, yPercent: 0, force3D: true });
      idleCameraRef.current = gsap.to(cam, {
        scale,
        yPercent,
        duration: durationSec,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
        force3D: true,
      });
    };
    raf = window.requestAnimationFrame(start);
    return () => {
      window.cancelAnimationFrame(raf);
      stopIdleCamera();
    };
  }, [busy, phase, reduce, stopIdleCamera]);

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) {
        timelineRef.current?.pause();
        idleCameraRef.current?.pause();
        setPaused(true);
      } else if (
        phaseRef.current !== "closed" &&
        phaseRef.current !== "entered" &&
        timelineRef.current
      ) {
        timelineRef.current.resume();
        setPaused(false);
      } else if (phaseRef.current === "closed") {
        idleCameraRef.current?.resume();
        setPaused(false);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      killTimeline();
    };
  }, [killTimeline]);

  useEffect(() => {
    if (busy) {
      const prev = document.documentElement.style.overflow;
      document.documentElement.style.overflow = "hidden";
      return () => {
        document.documentElement.style.overflow = prev;
      };
    }
    return undefined;
  }, [busy]);

  return {
    phase,
    busy,
    paused,
    progress,
    angles,
    cameraProgress,
    open,
    replay,
    skipToEntered,
    pause,
    resume,
    seek,
    poseDoors,
    bindRefs,
    isInteractive: phase === "closed" || phase === "entered",
    showOpenButton: phase === "closed" || phase === "preparing",
    showReplay: phase === "entered",
    showTypography: phase === "closed",
    showWelcome: phase === "entered",
  };
}
