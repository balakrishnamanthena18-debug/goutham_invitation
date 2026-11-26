import type { FamilyDetails, PersonIdentity } from "@/types/wedding";

/** Development-only sample identities — never imported by production invitation. */
export const labLongGroom: PersonIdentity = {
  firstName: { en: "Goutham", te: "గౌతమ్" },
  fullName: {
    en: "Goutham Venkata Subrahmanya Sharma",
    te: null,
  },
  surname: "Sharma",
  teluguName: "గౌతమ్",
  honorificEn: "Chi.",
  honorificTe: "చి॥",
  birthOrder: "Eldest son",
};

export const labLongBride: PersonIdentity = {
  firstName: { en: "Madhuri", te: "మాధురి" },
  fullName: {
    en: "Madhuri Lakshmi Venkata Sowjanya",
    te: null,
  },
  surname: "Reddy",
  teluguName: "మాధురి",
  honorificEn: "Chi. La. Sou.",
  honorificTe: "చి॥ల॥సౌ॥",
  birthOrder: "Youngest daughter",
};

export const labFamilyWithParents: FamilyDetails = {
  label: null,
  parents: {
    father: { en: "Sri Venkata Rama Krishna", te: null },
    mother: { en: "Smt. Lakshmi Narayanamma", te: null },
  },
  members: [],
  photographPaths: [],
  displayLine: "Smt. & Sri Lakshmi Narayanamma–Venkata Rama Krishna",
  nativePlace: "Vijayawada",
  teluguLine: "విజయవాడ",
  portraitAssetId: null,
  portraitObjectPosition: "center center",
  blessingMessage: null,
};
