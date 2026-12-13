/** Client-safe vin-hub til header (ingen fs). Slugs matcher content/vin. */

export const WINE_NAV = [
  { slug: "flaeskesteg", name: "Vin til flæskesteg" },
  { slug: "moerbrad", name: "Vin til svinemørbrad" },
  { slug: "culotte", name: "Vin til skinkeculotte" },
  { slug: "and", name: "Vin til and" },
  { slug: "lam", name: "Vin til lam" },
  { slug: "boef", name: "Vin til bøf" },
  { slug: "burger", name: "Vin til burger" },
  { slug: "kylling", name: "Vin til kylling" },
  { slug: "laks", name: "Vin til laks" },
  { slug: "torsk", name: "Vin til torsk" },
  { slug: "muslinger", name: "Vin til muslinger" },
  { slug: "pizza", name: "Vin til pizza" },
  { slug: "pasta", name: "Vin til pasta" },
  { slug: "nytaar", name: "Bobler til nytår" },
] as const;

export type WineNavSlug = (typeof WINE_NAV)[number]["slug"];
