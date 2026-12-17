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
  { slug: "stegt-flaesk", name: "Vin til stegt flæsk" },
  { slug: "frikadeller", name: "Vin til frikadeller" },
  { slug: "medister", name: "Vin til medister" },
  { slug: "forloren-hare", name: "Vin til forloren hare" },
  { slug: "svinekoteletter", name: "Vin til svinekoteletter" },
  { slug: "spareribs", name: "Vin til spareribs" },
  { slug: "pulled-pork", name: "Vin til pulled pork" },
  { slug: "oksetykkam", name: "Vin til oksetykkam" },
  { slug: "gullasch", name: "Vin til gullasch" },
  { slug: "chili", name: "Vin til chili con carne" },
  { slug: "rejer", name: "Vin til rejer" },
  { slug: "hummer", name: "Vin til hummer" },
  { slug: "roedspaette", name: "Vin til rødspætte" },
  { slug: "sild", name: "Vin til sild" },
  { slug: "tun", name: "Vin til tun" },
  { slug: "karry", name: "Vin til karry" },
  { slug: "tacos", name: "Vin til tacos" },
  { slug: "sushi", name: "Vin til sushi" },
  { slug: "risotto", name: "Vin til risotto" },
  { slug: "carbonara", name: "Vin til carbonara" },
  { slug: "gaas", name: "Vin til gås" },
  { slug: "kalkun", name: "Vin til kalkun" },
  { slug: "vildt", name: "Vin til vildt" },
  { slug: "kalv", name: "Vin til kalv" },
  { slug: "roastbeef", name: "Vin til roastbeef" },
] as const;

/** Headeren viser kun de første 14. Resten ligger på /vin. */
export const WINE_NAV_HEADER_COUNT = 14;

export type WineNavSlug = (typeof WINE_NAV)[number]["slug"];
