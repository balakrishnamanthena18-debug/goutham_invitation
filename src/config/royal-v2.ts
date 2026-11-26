import { illustratedV2Assets } from "@/config/illustrated-v2";
import { weddingConfig } from "@/config/wedding";

/** Photographic Royal V2 plates — preserved on disk; not active in Stage B. */
const R = "/wedding/royal-v2";

export const royalV2PhotographicAssets = {
  sacred: `${R}/backgrounds/refined/01-sacred-devotional.jpg`,
  family: `${R}/backgrounds/refined/02-family-stationery.jpg`,
  couple: `${R}/backgrounds/refined/03-couple-reveal-grand.jpg`,
  jeelakarra: `${R}/rituals/jeelakarra-bellam-ceremony.jpg`,
  mangalyadharana: `${R}/backgrounds/refined/05-mangalyadharana-dramatic.jpg`,
  mangalyam: `${R}/ceremonial/traditional-gold-mangalyam.png`,
  talambralu: `${R}/backgrounds/refined/06-talambralu-joyful.jpg`,
  homam: `${R}/backgrounds/refined/07-homam-firelight.jpg`,
  saptapadi: `${R}/backgrounds/refined/07b-saptapadi-steps.jpg`,
  date: `${R}/backgrounds/refined/08-date-clean.jpg`,
  finale: `${R}/backgrounds/refined/09-finale-grand.jpg`,
} as const;

/**
 * Stage B production plates — Illustrated V2C (no baked UI text).
 * Art direction approved; production design not final-approved.
 */
export const royalV2Assets = illustratedV2Assets;

const { couple, families, muhurtham, venue, hosts, ancestralBlessings, lunch } =
  weddingConfig;

export const royalV2Config = {
  sectionIds: {
    sacred: "royal-sacred-blessings",
    familyHosts: "royal-family-hosts",
    familyBride: "royal-family-bride",
    couple: "royal-couple-reveal",
    jeelakarra: "royal-jeelakarra",
    mangalyadharana: "royal-mangalyadharana",
    talambralu: "royal-talambralu",
    homam: "royal-homam",
    saptapadi: "royal-saptapadi",
    date: "royal-date-muhurtham",
    finale: "royal-finale-venue",
  },
  assets: royalV2Assets,
  copy: {
    sacred: {
      invocationTe: "శ్రీ గణేశాయ నమః",
      blessingEn: "With divine blessings, we begin our sacred journey.",
    },
    familyHosts: {
      ancestralEn:
        ancestralBlessings?.en ??
        "Divine Blessings of Late Chiranji Agamma-Rajaiah",
      ancestralTe: ancestralBlessings?.te ?? "",
      eyebrow: "WITH THE BLESSINGS OF OUR FAMILIES",
      hostsLine: hosts?.invitedByEn ?? "Smt. & Sri Chiranji Vijaya–Vaikuntam",
      inviteLead: "invite you to the marriage of",
      groomLead: "Our Eldest Son",
      groomName: `Chi. ${couple.groom.firstName.en}`,
      groomTe: couple.groom.teluguName,
    },
    familyBride: {
      with: "with",
      brideName: `Chi. La. Sou. ${couple.bride.firstName.en}`,
      brideTe: couple.bride.teluguName,
      relation: "Youngest Daughter of",
      brideParents: families.bride.displayLine,
      place: families.bride.nativePlace ?? "Karimnagar",
      solicit:
        "We solicit your gracious presence with family and friends.",
    },
    couple: {
      groom: couple.groom.firstName.en,
      bride: couple.bride.firstName.en,
      telugu: "శుభ వివాహం",
    },
    jeelakarra: {
      title: "Jeelakarra Bellam",
      titleTe: "జీలకర్ర బెల్లం",
      caption: "Cumin and jaggery — an inseparable bond",
    },
    mangalyadharana: {
      title: "Mangalyadharana",
      titleTe: "మాంగల్యధారణ",
      caption: "The sacred Mangalyam",
    },
    talambralu: {
      title: "Talambralu",
      titleTe: "తలంబ్రాలు",
      caption: "A shower of joy & blessings",
    },
    homam: {
      title: "Homam",
      titleTe: "హోమం",
      caption: "Sacred fire",
    },
    saptapadi: {
      title: "Saptapadi",
      titleTe: "సప్తపది",
      caption: "Seven sacred steps beside the fire",
    },
    date: {
      weekday: weddingConfig.weddingDate.weekdayEn,
      display: "4 December 2026",
      sumuhurtham: muhurtham.label?.en ?? "Sumuhurtham",
      time: "8:30 AM",
      lagnam: muhurtham.lagnam?.en ?? "Vrushabha Lagnam",
      /** Telugu panel of printed invitation */
      hasthaTe: "హస్తా నక్షత్రయుక్త వృషభ లగ్నం",
    },
    finale: {
      names: `${couple.groom.firstName.en} & ${couple.bride.firstName.en}`,
      venueName: venue.name,
      landmark: venue.landmark ?? "Near D-Mart",
      locality: `${venue.locality}, ${venue.city}`,
      invitedByLabel: "Invited by",
      invitedBy: hosts?.invitedByEn ?? "Smt. & Sri Chiranji Vijaya–Vaikuntam",
      lunch: lunch?.detailEn ?? "Lunch follows the wedding ceremony.",
    },
  },
} as const;

export type RoyalV2Config = typeof royalV2Config;
