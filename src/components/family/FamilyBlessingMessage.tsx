"use client";

import { FadeIn } from "@/components/animation/FadeIn";

export function FamilyBlessingMessage() {
  return (
    <div className="mx-auto max-w-md px-2 text-center">
      <FadeIn>
        <p
          className="type-caption tracking-[0.08em]"
          style={{ color: "#4b3022" }}
        >
          With the blessings of both families
        </p>
      </FadeIn>
    </div>
  );
}
