/** Client-safe vin-hub til header (ingen fs). Slugs matcher content/vin. */

export const WINE_NAV = [
  { slug: "flaeskesteg", name: "Vin til flæskesteg" },
  { slug: "and", name: "Vin til and" },
  { slug: "nytaar", name: "Bobler til nytår" },
] as const;

export type WineNavSlug = (typeof WINE_NAV)[number]["slug"];
