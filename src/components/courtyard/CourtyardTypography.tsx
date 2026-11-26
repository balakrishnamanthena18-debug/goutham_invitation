"use client";

import { forwardRef } from "react";
import { TeluguText } from "@/components/shared/TeluguText";
import { courtyardAnimation } from "@/config/courtyard-entrance";

export const CourtyardTypography = forwardRef<
  HTMLDivElement,
  { active: boolean }
>(function CourtyardTypography({ active }, ref) {
  return (
    <div
      ref={ref}
      className={[
        "courtyard-typography",
        active ? "courtyard-typography--active" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      aria-hidden={!active}
    >
      <div className="courtyard-invocation">
        <span className="courtyard-invocation-ornament" aria-hidden>
          ✦
        </span>
        <TeluguText
          as="p"
          variant="body"
          className="courtyard-invocation-text"
        >
          {courtyardAnimation.invocation}
        </TeluguText>
        <span className="courtyard-invocation-ornament" aria-hidden>
          ✦
        </span>
      </div>
    </div>
  );
});
