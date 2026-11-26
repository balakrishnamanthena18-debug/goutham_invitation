import { weddingConfig } from "@/config/wedding";
import type { FamilyDetails, LocalizedName, PersonIdentity } from "@/types/wedding";

export type FamilySide = "groom" | "bride";

/**
 * Production readers — always weddingConfig.
 * Lab overrides must go through `useFamilyLabPerson` / `useFamilyLabFamily` in components.
 */
export function getPerson(side: FamilySide): PersonIdentity {
  return side === "groom"
    ? weddingConfig.couple.groom
    : weddingConfig.couple.bride;
}

export function getFamily(side: FamilySide): FamilyDetails {
  return side === "groom"
    ? weddingConfig.families.groom
    : weddingConfig.families.bride;
}

export function displayName(person: PersonIdentity): string {
  return person.fullName?.en?.trim() || person.firstName.en;
}

export function monogramInitial(person: PersonIdentity): string {
  const source = person.firstName.en.trim();
  return source ? source.charAt(0).toUpperCase() : "·";
}

export function formatParentsLine(parents: {
  father: LocalizedName | null;
  mother: LocalizedName | null;
}): string | null {
  const father = parents.father?.en?.trim() || null;
  const mother = parents.mother?.en?.trim() || null;
  if (father && mother) return `${father} & ${mother}`;
  if (father) return father;
  if (mother) return mother;
  return null;
}

export function hasAnyParent(family: FamilyDetails): boolean {
  return Boolean(
    family.parents.father?.en?.trim() || family.parents.mother?.en?.trim(),
  );
}

/** Prefer printed family display line; fall back to father & mother names. */
export function familyOfLine(family: FamilyDetails): string | null {
  const display = family.displayLine?.trim() || null;
  if (display) return display;
  return formatParentsLine(family.parents);
}

export function relationOfLabel(
  side: FamilySide,
  person: PersonIdentity,
  fallbackSon: string,
  fallbackDaughter: string,
): string {
  const order = person.birthOrder?.trim();
  if (order) return `${order} of`;
  return side === "groom" ? fallbackSon : fallbackDaughter;
}

export function coupleMonogramLetters(): { groom: string; bride: string } {
  if (weddingConfig.couple.monogram) {
    const parts = weddingConfig.couple.monogram
      .replace(/&/g, " ")
      .split(/\s+/)
      .filter(Boolean);
    if (parts.length >= 2) {
      return {
        groom: parts[0]!.charAt(0).toUpperCase(),
        bride: parts[1]!.charAt(0).toUpperCase(),
      };
    }
  }
  return {
    groom: monogramInitial(weddingConfig.couple.groom),
    bride: monogramInitial(weddingConfig.couple.bride),
  };
}

/** Remaining gaps — never invent these in UI. */
export const familyContentGaps = {
  groom: {
    fullName: true,
    nativePlace: true,
    portrait: true,
  },
  bride: {
    fullName: true,
    portrait: true,
  },
  confirmed: {
    groomFirstName: "Goutham",
    brideFirstName: "Madhuri",
    weddingDate: "2026-12-04",
    muhurtham: "2026-12-04T08:30:00+05:30",
    venue: "P.M. Convention, Seetharampur, Karimnagar",
  },
} as const;
