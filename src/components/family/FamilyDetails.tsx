"use client";

import {
  useFamilyDetails,
  useFamilyPerson,
} from "@/components/family/FamilyDataContext";
import { familyConfig } from "@/config/family";
import type { FamilySide } from "@/lib/family";
import {
  familyOfLine,
  hasAnyParent,
  relationOfLabel,
} from "@/lib/family";
import { TeluguText } from "@/components/shared/TeluguText";

export function FamilyDetailsBlock({ side }: { side: FamilySide }) {
  const person = useFamilyPerson(side);
  const family = useFamilyDetails(side);
  const ofLine = familyOfLine(family);
  const showParents = hasAnyParent(family) || Boolean(family.displayLine?.trim());
  const relation = relationOfLabel(
    side,
    person,
    familyConfig.copy.sonOf,
    familyConfig.copy.daughterOf,
  );

  const hasBlock =
    showParents ||
    Boolean(family.nativePlace?.trim()) ||
    Boolean(family.teluguLine?.trim());

  if (!hasBlock) return null;

  return (
    <div className="mx-auto mt-3 max-w-[20rem] px-1 text-center">
      {showParents && ofLine ? (
        <>
          <p className="type-caption text-[var(--color-muted-brown)]">{relation}</p>
          <p
            className="mt-1 text-[clamp(0.88rem,3.2vw,1.05rem)] leading-snug text-[var(--color-rosewood)]"
            style={{ fontFamily: "var(--font-body)" }}
          >
            {ofLine}
          </p>
        </>
      ) : null}

      {family.nativePlace?.trim() ? (
        <p className="type-caption mt-2 text-[var(--color-muted-brown)]">
          {family.nativePlace.trim()}
        </p>
      ) : null}

      {family.teluguLine?.trim() ? (
        <TeluguText
          as="p"
          variant="body"
          className="mt-2 text-[clamp(0.82rem,3vw,0.98rem)] leading-relaxed text-[var(--color-rosewood)]"
        >
          {family.teluguLine.trim()}
        </TeluguText>
      ) : null}
    </div>
  );
}
