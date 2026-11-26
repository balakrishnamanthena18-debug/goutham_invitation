/**
 * Shared wedding domain types.
 * Confirmed fields are required; unconfirmed details stay nullable.
 */

export type SupportedLanguage = "en" | "te";

export interface LocalizedName {
  en: string;
  te: string | null;
}

export interface PersonIdentity {
  firstName: LocalizedName;
  fullName: LocalizedName | null;
  /** Family surname — null until confirmed */
  surname: string | null;
  /** Optional Telugu personal name — never invent */
  teluguName: string | null;
  /** Traditional English honorific prefix (e.g. Chi.) — optional display */
  honorificEn: string | null;
  /** Traditional Telugu honorific prefix — optional display */
  honorificTe: string | null;
  /** Birth-order phrase, e.g. "Eldest son" — null until confirmed */
  birthOrder: string | null;
}

export interface ParentNames {
  father: LocalizedName | null;
  mother: LocalizedName | null;
}

export interface FamilyDetails {
  label: LocalizedName | null;
  parents: ParentNames;
  members: LocalizedName[];
  photographPaths: string[];
  /** e.g. Smt. & Sri … — null until confirmed */
  displayLine: string | null;
  /** Native place / hometown — null until confirmed */
  nativePlace: string | null;
  /** Optional Telugu family information line */
  teluguLine: string | null;
  /** Registry asset id for portrait; null → monogram fallback */
  portraitAssetId: string | null;
  /** CSS object-position for portrait crop */
  portraitObjectPosition: string | null;
  /** Optional short family blessing — do not invent parent attributions */
  blessingMessage: string | null;
}

export interface WeddingFunction {
  id: string;
  name: LocalizedName;
  /** ISO-8601 datetime in Asia/Kolkata wall time with offset, when confirmed */
  startsAt: string | null;
  endsAt: string | null;
  venueName: string | null;
  notes: string | null;
}

export interface VenueConfig {
  name: string | null;
  /** Printed multi-line address (English) */
  address: string | null;
  landmark: string | null;
  locality: string | null;
  city: string | null;
  /** Telugu venue heading (e.g. కళ్యాణవేదిక) */
  headingTe: string | null;
  /** Telugu venue name / address block */
  addressTe: string | null;
  /**
   * Directions URL (address-based or owner-approved share link).
   * Prefer this over googleMapsUrl for the Get Directions control.
   */
  directionsUrl: string | null;
  googleMapsUrl: string | null;
  googleMapsEmbedUrl: string | null;
  /** True only when owner verifies an exact map pin */
  exactPinVerified: boolean;
}

export interface MuhurthamConfig {
  /** ISO-8601 datetime with Asia/Kolkata offset when confirmed */
  startsAt: string | null;
  /** Ceremony end — null when unknown; never invent */
  endsAt: string | null;
  label: LocalizedName | null;
  timeDisplayEn: string | null;
  timeDisplayTe: string | null;
  lagnam: LocalizedName | null;
  nakshatram: LocalizedName | null;
  /** Printed Telugu ceremony block lines */
  presentationTe: readonly string[] | null;
}

export interface AncestralBlessing {
  en: string;
  te: string | null;
}

export interface AuspiciousInvocation {
  en: readonly string[];
  te: readonly string[];
}

export interface LunchConfig {
  followsCeremony: boolean;
  labelEn: string;
  labelTe: string;
  detailEn: string;
  detailTe: string;
}

export interface HostsConfig {
  invitedByEn: string;
  invitedByTe: string | null;
  invitedByLabelTe: string;
  complimentsEn: string;
  complimentsTe: string | null;
}

export interface SpecialInvitation {
  /** Reserved for Phase 12 finale — not shown until then */
  en: string;
  te: string | null;
  fromEn: string;
  fromTe: string | null;
}

export interface AudioConfig {
  backgroundMusicPath: string | null;
  soundEffectPaths: Record<string, string>;
  autoplayAllowed: boolean;
  defaultMuted: boolean;
}

export interface RsvpConfig {
  enabled: boolean;
  guestCountLimit: number | null;
  collectWishes: boolean;
  successMessage: LocalizedName | null;
}

export interface SocialSharingConfig {
  enabled: boolean;
  title: string | null;
  description: string | null;
  imagePath: string | null;
}

export interface FeatureFlags {
  bilingual: boolean;
  scratchReveal: boolean;
  countdown: boolean;
  families: boolean;
  rituals: boolean;
  functions: boolean;
  venue: boolean;
  rsvp: boolean;
  audio: boolean;
  thankYou: boolean;
}

export interface WeddingConfig {
  couple: {
    groom: PersonIdentity;
    bride: PersonIdentity;
    monogram: string | null;
  };
  families: {
    groom: FamilyDetails;
    bride: FamilyDetails;
  };
  /**
   * Calendar date of the wedding (Asia/Kolkata).
   * Prefer weddingDateISO / muhurtham.startsAt for absolute instants.
   */
  weddingDate: {
    /** YYYY-MM-DD in Asia/Kolkata */
    isoDate: string;
    weekdayEn: string;
    displayEn: string;
    displayTe: string | null;
    /** Printed invitation date form DD-MM-YYYY */
    displayPrinted: string | null;
  };
  /**
   * Absolute wedding instant used for countdown / calendars.
   * Same as muhurtham.startsAt when ceremony time is confirmed.
   */
  weddingDateISO: string | null;
  timezone: "Asia/Kolkata";
  languages: SupportedLanguage[];
  muhurtham: MuhurthamConfig;
  venue: VenueConfig;
  ancestralBlessings: AncestralBlessing | null;
  auspiciousInvocation: AuspiciousInvocation | null;
  lunch: LunchConfig | null;
  hosts: HostsConfig | null;
  /** Stored for Phase 12 — do not surface until finale */
  specialInvitation: SpecialInvitation | null;
  /** Content provenance */
  contentSource: {
    printedInvitation: boolean;
    note: string;
  };
  functions: WeddingFunction[];
  photographs: {
    couple: string[];
    family: string[];
  };
  audio: AudioConfig;
  rsvp: RsvpConfig;
  socialSharing: SocialSharingConfig;
  productionUrl: string | null;
  features: FeatureFlags;
}
