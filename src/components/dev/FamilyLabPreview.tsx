"use client";

import type { ReactNode } from "react";
import { FamilyDataProvider } from "@/components/family/FamilyDataContext";
import {
  labFamilyWithParents,
  labLongBride,
  labLongGroom,
} from "@/components/dev/familyLabFixtures";
import { weddingConfig } from "@/config/wedding";
import type { FamilySide } from "@/lib/family";

export type FamilyLabMode = "production" | "longNames" | "withParents";

export function FamilyLabPreviewProvider({
  mode,
  children,
}: {
  mode: FamilyLabMode;
  children: ReactNode;
}) {
  if (mode === "production") {
    return <>{children}</>;
  }

  return (
    <FamilyDataProvider
      person={(side: FamilySide) =>
        side === "groom" ? labLongGroom : labLongBride
      }
      family={(side: FamilySide) => {
        if (mode === "withParents") {
          return {
            ...labFamilyWithParents,
            displayLine: side === "groom" ? "SHARMA FAMILY" : "REDDY FAMILY",
            nativePlace: side === "groom" ? "Vijayawada" : "Guntur",
          };
        }
        const base =
          side === "groom"
            ? weddingConfig.families.groom
            : weddingConfig.families.bride;
        return {
          ...base,
          displayLine: side === "groom" ? "SHARMA FAMILY" : "REDDY FAMILY",
          nativePlace:
            side === "groom"
              ? "Vijayawada, Andhra Pradesh"
              : "Guntur, Andhra Pradesh",
        };
      }}
    >
      {children}
    </FamilyDataProvider>
  );
}
