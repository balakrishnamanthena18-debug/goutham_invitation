/**
 * Illustrated V2C — Stage B production plates.
 * Art direction approved; production design NOT final-approved.
 * Photographic Royal V2 files remain on disk under /wedding/royal-v2/.
 */

const I = "/wedding/illustrated-v2/scenes";

export const illustratedV2Assets = {
  sacred: `${I}/01-sacred-ganesha.jpg`,
  family: `${I}/02-family-invitation.jpg`,
  couple: `${I}/03-couple-reveal.jpg`,
  jeelakarra: `${I}/04-jeelakarra-bellam.jpg`,
  mangalyadharana: `${I}/05-mangalyadharana.jpg`,
  /** Authentic Mangalyam product plate (detail overlay; not a scene background). */
  mangalyam: "/wedding/royal-v2/ceremonial/traditional-gold-mangalyam.png",
  talambralu: `${I}/06-talambralu.jpg`,
  homam: `${I}/07-homam.jpg`,
  saptapadi: `${I}/08-saptapadi.jpg`,
  date: `${I}/09-date-muhurtham.jpg`,
  finale: `${I}/10-grand-finale.jpg`,
} as const;

export type IllustratedV2Assets = typeof illustratedV2Assets;
