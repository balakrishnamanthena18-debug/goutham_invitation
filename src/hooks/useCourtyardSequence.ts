"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import {
  courtyardAnimation,
  courtyardToEntrancePhase,
  type CourtyardPhase,
} from "@/config/courtyard-entrance";
import {
  dispatchEntranceComplete,
  dispatchEntrancePhase,
} from "@/lib/entrance-events";

export type CourtyardSceneRefs = {
  far: HTMLElement | null;
  mid: HTMLElement | null;
  near: HTMLElement | null;
  typography: HTMLElement | null;
  controls: HTMLElement | null;
};

export type CourtyardSequenceOptions = {
  onComplete?: () => void;
  onPhaseChange?: (
    phase: ReturnType<typeof courtyardToEntrancePhase>,
  ) => void;
};

function setIf(el: HTMLElement | null | undefined, vars: gsap.TweenVars) {
  if (el) gsap.set(el, vars);
}

export function useCourtyardSequence(
  reducedMotion: boolean | null,
  options: CourtyardSequenceOptions = {},
) {
  const [phase, setPhase] = useState<CourtyardPhase>("idle");
  const [busy, setBusy] = useState(false);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const idleRef = useRef<gsap.core.Tween | null>(null);
  const refsRef = useRef<CourtyardSceneRefs>({
    far: null,
    mid: null,
    near: null,
    typography: null,
    controls: null,
  });
  const phaseRef = useRef<CourtyardPhase>("idle");
  const optionsRef = useRef(options);
  const completedRef = useRef(false);
  const reduce = Boolean(reducedMotion);

  useEffect(() => {
    optionsRef.current = options;
  }, [options]);

  const emitLegacy = useCallback((next: CourtyardPhase) => {
    const mapped = courtyardToEntrancePhase(next);
    dispatchEntrancePhase(mapped);
    optionsRef.current.onPhaseChange?.(mapped);
  }, []);

  const setPhaseSafe = useCallback(
    (next: CourtyardPhase) => {
      phaseRef.current = next;
      setPhase(next);
      emitLegacy(next);
      if (next === "entered" && !completedRef.current) {
        completedRef.current = true;
        dispatchEntranceComplete(reduce);
        optionsRef.current.onComplete?.();
      }
      if (next === "idle") completedRef.current = false;
    },
    [emitLegacy, reduce],
  );

  const stopIdle = useCallback(() => {
    idleRef.current?.kill();
    idleRef.current = null;
  }, []);

  const killTimeline = useCallback(() => {
    stopIdle();
    timelineRef.current?.kill();
    timelineRef.current = null;
  }, [stopIdle]);

  const resetTransforms = useCallback(() => {
    const r = refsRef.current;
    setIf(r.far, { scale: 1, yPercent: 0, xPercent: 0, force3D: true });
    setIf(r.mid, { scale: 1, yPercent: 0, xPercent: 0, force3D: true });
    setIf(r.near, { scale: 1, yPercent: 0, xPercent: 0, force3D: true });
    setIf(r.typography, { opacity: 1, y: 0 });
    setIf(r.controls, { opacity: 1, y: 0 });
  }, []);

  const bindRefs = useCallback((partial: Partial<CourtyardSceneRefs>) => {
    refsRef.current = { ...refsRef.current, ...partial };
  }, []);

  const replay = useCallback(() => {
    killTimeline();
    resetTransforms();
    setBusy(false);
    setPhaseSafe("idle");
  }, [killTimeline, resetTransforms, setPhaseSafe]);

  const skipToEntered = useCallback(() => {
    killTimeline();
    const r = refsRef.current;
    const { far, mid, near } = courtyardAnimation.camera;
    setIf(r.far, { scale: far.scale, yPercent: far.yPercent, force3D: true });
    setIf(r.mid, { scale: mid.scale, yPercent: mid.yPercent, force3D: true });
    setIf(r.near, { scale: near.scale, yPercent: near.yPercent, force3D: true });
    setIf(r.typography, { opacity: 0 });
    setIf(r.controls, { opacity: 0 });
    setBusy(false);
    setPhaseSafe("entered");
  }, [killTimeline, setPhaseSafe]);

  const open = useCallback(() => {
    if (busy || phaseRef.current !== "idle") return;
    setBusy(true);
    stopIdle();
    setPhaseSafe("preparing");

    const r = refsRef.current;
    if (!r.far || !r.mid || !r.near) {
      skipToEntered();
      return;
    }

    killTimeline();
    resetTransforms();

    const t = courtyardAnimation.timing;
    const cam = courtyardAnimation.camera;

    if (reduce) {
      const tl = gsap.timeline({
        defaults: { ease: "power2.out" },
        onComplete: () => {
          setBusy(false);
          setPhaseSafe("entered");
        },
      });
      timelineRef.current = tl;
      tl.to([r.typography, r.controls].filter(Boolean), {
        opacity: 0,
        duration: courtyardAnimation.reducedMotionDuration * 0.4,
      });
      tl.add(() => setPhaseSafe("journeying"));
      tl.to(r.far, {
        scale: cam.far.scale,
        yPercent: cam.far.yPercent,
        duration: courtyardAnimation.reducedMotionDuration,
        force3D: true,
      }, "go");
      tl.to(r.mid, {
        scale: cam.mid.scale,
        yPercent: cam.mid.yPercent,
        duration: courtyardAnimation.reducedMotionDuration,
        force3D: true,
      }, "go");
      tl.to(r.near, {
        scale: cam.near.scale,
        yPercent: cam.near.yPercent,
        duration: courtyardAnimation.reducedMotionDuration,
        force3D: true,
      }, "go");
      tl.add(() => setPhaseSafe("transitioning"));
      return;
    }

    const tl = gsap.timeline({
      defaults: { ease: "power2.inOut" },
      onComplete: () => {
        setBusy(false);
        setPhaseSafe("entered");
      },
    });
    timelineRef.current = tl;

    tl.add(() => setPhaseSafe("preparing"), 0);
    tl.to(
      [r.typography, r.controls].filter(Boolean),
      { opacity: 0, y: -8, duration: t.uiFade, ease: "power2.out" },
      0,
    );

    tl.add(() => setPhaseSafe("journeying"));
    tl.to(
      r.far,
      {
        scale: cam.far.scale,
        yPercent: cam.far.yPercent,
        duration: t.approach,
        ease: "power3.inOut",
        force3D: true,
      },
      "path",
    );
    tl.to(
      r.mid,
      {
        scale: cam.mid.scale,
        yPercent: cam.mid.yPercent,
        duration: t.approach,
        ease: "power3.inOut",
        force3D: true,
      },
      "path",
    );
    tl.to(
      r.near,
      {
        scale: cam.near.scale,
        yPercent: cam.near.yPercent,
        duration: t.approach,
        ease: "power3.inOut",
        force3D: true,
      },
      "path",
    );

    tl.add(() => setPhaseSafe("approaching"));
    tl.to({}, { duration: t.mandapHold });
    tl.add(() => setPhaseSafe("transitioning"));
    tl.to({}, { duration: t.settle });
  }, [
    busy,
    killTimeline,
    reduce,
    resetTransforms,
    setPhaseSafe,
    skipToEntered,
    stopIdle,
  ]);

  /** Gentle idle breath on depth layers */
  useEffect(() => {
    stopIdle();
    if (reduce || phase !== "idle" || busy) return;
    let attempts = 0;
    let raf = 0;
    const start = () => {
      const far = refsRef.current.far;
      if (!far) {
        if (attempts++ < 40) raf = window.requestAnimationFrame(start);
        return;
      }
      gsap.set(far, { scale: 1, yPercent: 0, force3D: true });
      idleRef.current = gsap.to(far, {
        scale: 1.012,
        yPercent: -0.25,
        duration: 5.6,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
        force3D: true,
      });
    };
    raf = window.requestAnimationFrame(start);
    return () => {
      window.cancelAnimationFrame(raf);
      stopIdle();
    };
  }, [busy, phase, reduce, stopIdle]);

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) {
        timelineRef.current?.pause();
        idleRef.current?.pause();
      } else if (phaseRef.current === "idle") {
        idleRef.current?.resume();
      } else if (timelineRef.current) {
        timelineRef.current.resume();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      killTimeline();
    };
  }, [killTimeline]);

  return {
    phase,
    busy,
    open,
    replay,
    skipToEntered,
    bindRefs,
    entrancePhase: courtyardToEntrancePhase(phase),
  };
}
