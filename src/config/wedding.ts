import type { WeddingConfig } from "@/types/wedding";

/**
 * Centralized wedding configuration — single source of truth.
 * Confirmed from the original printed invitation (Phase 10).
 * Remaining nulls: portraits, ceremony end, RSVP contact, music, verified map pin, venue photo.
 */
export const weddingConfig: WeddingConfig = {
  couple: {
    groom: {
      firstName: { en: "Goutham", te: "గౌతమ్" },
      fullName: null,
      surname: "Chiranji",
      teluguName: "గౌతమ్",
      honorificEn: "Chi.",
      honorificTe: "చి॥",
      birthOrder: "Eldest son",
    },
    bride: {
      firstName: { en: "Madhuri", te: "మాధురి" },
      fullName: null,
      surname: "Miyapuram",
      teluguName: "మాధురి",
      honorificEn: "Chi. La. Sou.",
      honorificTe: "చి॥ల॥సౌ॥",
      birthOrder: "Youngest daughter",
    },
    /** GM monogram letters unchanged */
    monogram: "G M",
  },
  families: {
    groom: {
      label: { en: "Chiranji", te: "చిరంజి" },
      parents: {
        father: { en: "Chiranji Vaikuntam", te: "చిరంజి వైకుంఠం" },
        mother: { en: "Chiranji Vijaya", te: "చిరంజి విజయ" },
      },
      members: [],
      photographPaths: [],
      displayLine: "Smt. & Sri Chiranji Vijaya–Vaikuntam",
      nativePlace: null,
      teluguLine:
        "శ్రీమతి, శ్రీ చిరంజి విజయ–వైకుంఠం గార్ల ప్రథమ పుత్రుడు",
      portraitAssetId: null,
      portraitObjectPosition: "center center",
      blessingMessage: null,
    },
    bride: {
      label: { en: "Miyapuram", te: "మియాపురం" },
      parents: {
        father: {
          en: "Miyapuram Laxminarayana Chary",
          te: "మియాపురం లక్ష్మీనారాయణ చారి",
        },
        mother: { en: "Miyapuram Anjali", te: "మియాపురం అంజలి" },
      },
      members: [],
      photographPaths: [],
      displayLine: "Smt. & Sri Miyapuram Anjali–Laxminarayana Chary",
      nativePlace: "Karimnagar",
      teluguLine:
        "శ్రీమతి, శ్రీ మియాపురం అంజలి–లక్ష్మీనారాయణ చారి గార్ల కనిష్ఠ పుత్రిక",
      portraitAssetId: null,
      portraitObjectPosition: "center center",
      blessingMessage: null,
    },
  },
  weddingDate: {
    isoDate: "2026-12-04",
    weekdayEn: "Friday",
    displayEn: "04 December 2026",
    displayTe: "04-12-2026 శుక్రవారం",
    displayPrinted: "04-12-2026",
  },
  /** Confirmed Sumuhurtham — same instant as muhurtham.startsAt */
  weddingDateISO: "2026-12-04T08:30:00+05:30",
  timezone: "Asia/Kolkata",
  languages: ["en", "te"],
  muhurtham: {
    startsAt: "2026-12-04T08:30:00+05:30",
    endsAt: null,
    label: { en: "Sumuhurtham", te: "శుభ ముహూర్తం" },
    timeDisplayEn: "08:30 AM IST",
    timeDisplayTe: "ఉదయం 8:30 గంటలకు",
    lagnam: { en: "Vrushabha Lagnam", te: "వృషభ లగ్నం" },
    nakshatram: { en: "Hastha Nakshatram", te: "హస్తా నక్షత్రం" },
    presentationTe: [
      "శుభ ముహూర్తం",
      "04-12-2026 శుక్రవారం",
      "ఉదయం 8:30 గంటలకు",
      "హస్తా నక్షత్రయుక్త వృషభ లగ్నం",
    ],
  },
  venue: {
    name: "P.M. Convention",
    address: "P.M. Convention,\nNear D-Mart,\nSeetharampur, Karimnagar.",
    landmark: "Near D-Mart",
    locality: "Seetharampur",
    city: "Karimnagar",
    headingTe: "కళ్యాణవేదిక",
    addressTe:
      "P.M. కన్వెన్షన్,\nడి-మార్ట్ దగ్గర,\nసీతారాంపూర్, కరీంనగర్.",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=P.M.%20Convention%2C%20Near%20D-Mart%2C%20Seetharampur%2C%20Karimnagar",
    googleMapsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=P.M.%20Convention%2C%20Near%20D-Mart%2C%20Seetharampur%2C%20Karimnagar",
    googleMapsEmbedUrl: null,
    exactPinVerified: false,
  },
  ancestralBlessings: {
    en: "Divine Blessings of Late Chiranji Agamma-Rajaiah",
    te: "కీ.శే. చిరంజి ఆగమ్మ–రాజయ్య గార్ల దివ్యాశీస్సులతో...",
  },
  auspiciousInvocation: {
    en: ["Srirasthu!", "Shubhamasthu!!", "Kalyanamasthu!!!"],
    te: ["శ్రీరస్తు!", "శుభమస్తు!!", "కళ్యాణమస్తు!!!"],
  },
  lunch: {
    followsCeremony: true,
    labelEn: "Lunch",
    labelTe: "విందు",
    detailEn: "Lunch follows the wedding ceremony.",
    detailTe: "వివాహానంతరం",
  },
  hosts: {
    invitedByEn: "Smt. & Sri Chiranji Vijaya–Vaikuntam",
    invitedByTe: "శ్రీమతి, శ్రీ చిరంజి విజయ–వైకుంఠం",
    invitedByLabelTe: "ఆహ్వానించువారు",
    complimentsEn: "Near & Dear",
    complimentsTe: "బంధు–మిత్రుల అభినందనలతో...",
  },
  specialInvitation: {
    en: "Please join us for my elder brother's wedding.",
    te: "మా అన్నయ్య పెళ్ళికి తప్పక రాగలరు...",
    fromEn: "Chiranji Ganesh",
    fromTe: "చిరంజి గణేష్",
  },
  contentSource: {
    printedInvitation: true,
    note: "Extracted from the original printed wedding invitation (Phase 10).",
  },
  functions: [],
  photographs: {
    couple: [],
    family: [],
  },
  audio: {
    backgroundMusicPath: "/assets/audio/wedding-theme.mp3",
    soundEffectPaths: {},
    autoplayAllowed: false,
    defaultMuted: true,
  },
  rsvp: {
    enabled: false,
    guestCountLimit: null,
    collectWishes: true,
    successMessage: null,
  },
  socialSharing: {
    enabled: false,
    title: null,
    description: null,
    imagePath: null,
  },
  productionUrl: null,
  features: {
    bilingual: true,
    scratchReveal: true,
    countdown: true,
    families: true,
    rituals: true,
    functions: true,
    venue: true,
    rsvp: true,
    audio: true,
    thankYou: true,
  },
};

export default weddingConfig;
