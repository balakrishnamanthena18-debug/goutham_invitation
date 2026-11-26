/**
 * Phase 09 — Telugu wedding ritual storytelling config.
 * Cultural descriptions only — not a confirmed family schedule or order.
 */

export type RitualAnimationPreset =
  | "gentleReveal"
  | "goldReflection"
  | "talambraluShower"
  | "sacredSteps";

export type RitualDefinition = {
  id: string;
  order: number;
  enabled: boolean;
  teluguTitle: string;
  englishTitle: string;
  subtitle: string;
  descriptionEn: string;
  descriptionTe: string | null;
  artworkAssetId: string | null;
  backgroundAssetId: string | null;
  decorationAssetIds: readonly string[];
  animationPreset: RitualAnimationPreset;
  /** When true, artwork is typographic/symbolic rather than photographic jewelry */
  symbolicArtwork: boolean;
  alt: string;
};

export const weddingRitualsConfig = {
  sectionId: "wedding-traditions",
  venueBoundaryId: "wedding-venue",
  disclaimer:
    "These are traditional Telugu wedding customs shared as cultural storytelling. The families have not yet confirmed which rituals or order will be part of this celebration.",
  copy: {
    eyebrow: "THE BEAUTY OF OUR TRADITIONS",
    teluguHeading: "వివాహ సంప్రదాయాలు",
    englishTitle: "Sacred Wedding Rituals",
    supporting:
      "Every ritual carries a blessing.\nEvery moment becomes a memory.",
    venueCueEn: "Be a part of our celebration",
    venueCueTe: "మా వివాహ వేడుకకు సాదర ఆహ్వానం",
    showVenueNavigation: true,
    replayBlessings: "Replay blessings",
  },
  sharedAssets: {
    botanicalShadow: "blessings.botanicalShadow",
    mandap: "rituals.mandapLamps",
  },
  missingAssets: {
    authenticMangalyam: true,
    homamSacredFire: true,
    isolatedPasupuKumkuma: true,
    arundhatiVisual: true,
  },
  saptapadiSteps: [
    { id: "nourishment", label: "Nourishment" },
    { id: "strength", label: "Strength" },
    { id: "prosperity", label: "Prosperity" },
    { id: "happiness", label: "Happiness" },
    { id: "wellbeing", label: "Well-being" },
    { id: "harmony", label: "Harmony" },
    { id: "companionship", label: "Companionship" },
  ] as const,
  rituals: [
    {
      id: "jeelakarra-bellam",
      order: 1,
      enabled: true,
      teluguTitle: "జీలకర్ర బెల్లం",
      englishTitle: "Jeelakarra Bellam",
      subtitle: "An Inseparable Bond",
      descriptionEn:
        "Cumin and jaggery symbolize an inseparable bond, embracing the different experiences of life together.",
      descriptionTe: null,
      artworkAssetId: "rituals.jeelakarraBellam",
      backgroundAssetId: null,
      decorationAssetIds: [] as const,
      animationPreset: "gentleReveal",
      symbolicArtwork: false,
      alt: "Brass tray with betel leaves, cumin and jaggery ritual offerings",
    },
    {
      id: "mangalya-dharana",
      order: 2,
      enabled: true,
      teluguTitle: "మాంగల్యధారణ",
      englishTitle: "Mangalya Dharana",
      subtitle: "The Sacred Promise",
      descriptionEn:
        "The tying of the sacred mangalyam represents love, commitment and the beginning of married life.",
      descriptionTe: null,
      /** No authentic mangalyam photograph in registry — ornamental gold frame + typography */
      artworkAssetId: "dateReveal.frame",
      backgroundAssetId: "sacred.burgundyMandap",
      decorationAssetIds: [] as const,
      animationPreset: "goldReflection",
      symbolicArtwork: true,
      alt: "Ornate gold wedding frame representing the sacred mangalyam tradition",
    },
    {
      id: "talambralu",
      order: 3,
      enabled: true,
      teluguTitle: "తలంబ్రాలు",
      englishTitle: "Talambralu",
      subtitle: "A Shower of Blessings",
      descriptionEn:
        "A joyful exchange of turmeric-colored rice, expressing blessings for happiness and prosperity.",
      descriptionTe: null,
      artworkAssetId: "rituals.talambraluBowl",
      backgroundAssetId: null,
      decorationAssetIds: [] as const,
      animationPreset: "talambraluShower",
      symbolicArtwork: false,
      alt: "Ornate brass bowl with turmeric-colored rice and floral offerings",
    },
    {
      id: "saptapadi",
      order: 4,
      enabled: true,
      teluguTitle: "సప్తపది",
      englishTitle: "Saptapadi",
      subtitle: "Seven Steps, One Journey",
      descriptionEn:
        "Seven sacred steps symbolize shared commitments and the journey of married life.",
      descriptionTe: null,
      artworkAssetId: "rituals.mandapLamps",
      backgroundAssetId: null,
      decorationAssetIds: [] as const,
      animationPreset: "sacredSteps",
      symbolicArtwork: false,
      alt: "Traditional wedding mandap representing the seven sacred steps",
    },
    {
      id: "arundhati-darshanam",
      order: 5,
      enabled: false,
      teluguTitle: "అరుంధతి దర్శనం",
      englishTitle: "Arundhati Darshanam",
      subtitle: "A Lifetime of Togetherness",
      descriptionEn:
        "A tradition associated with marital harmony, devotion and companionship.",
      descriptionTe: null,
      artworkAssetId: null,
      backgroundAssetId: null,
      decorationAssetIds: [] as const,
      animationPreset: "gentleReveal",
      symbolicArtwork: true,
      alt: "Symbolic presentation of Arundhati Darshanam",
    },
  ] satisfies RitualDefinition[],
  events: {
    ritualEntered: "wedding:ritual-entered",
    talambraluRevealed: "wedding:talambralu-revealed",
    saptapadiRevealed: "wedding:saptapadi-revealed",
  },
} as const;

export type WeddingRitualsConfig = typeof weddingRitualsConfig;

export function enabledRituals(): RitualDefinition[] {
  return weddingRitualsConfig.rituals
    .filter((r) => r.enabled)
    .slice()
    .sort((a, b) => a.order - b.order);
}
