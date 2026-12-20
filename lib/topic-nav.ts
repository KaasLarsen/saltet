/** Client-safe emne-meta (ingen fs / recipes-import). */

export interface TopicNavItem {
  slug: string;
  name: string;
  /** Tag-slugs der knytter en opskrift til emnet. */
  matchTagSlugs: readonly string[];
}

export const TOPIC_NAV: readonly TopicNavItem[] = [
  {
    slug: "sovs",
    name: "Sovs",
    matchTagSlugs: [
      "sauce",
      "dip",
      "bearnaise",
      "bearnaisesovs",
      "brun-sovs",
      "remoulade",
      "aioli",
      "mayonnaise",
    ],
  },
  {
    slug: "olier",
    name: "Olier",
    matchTagSlugs: ["olie", "chiliolie", "urtesolie", "smagsolie"],
  },
  {
    slug: "kage",
    name: "Kage",
    matchTagSlugs: [
      "kage",
      "banankage",
      "klatkager",
      "scones",
      "muffins",
      "brownie",
      "pandekager",
    ],
  },
  {
    slug: "dessert",
    name: "Dessert",
    matchTagSlugs: ["dessert", "is", "chokolade"],
  },
  {
    slug: "kaffe",
    name: "Kaffe",
    matchTagSlugs: [
      "kaffe",
      "espresso",
      "koldbryg",
      "iskaffe",
      "cold-brew",
      "bulletproof",
      "dirty-chai",
      "espresso-tonic",
      "filterkaffe",
      "latte",
      "shakerato",
      "sirup",
      "irish-coffee",
      "french-press",
    ],
  },
  {
    slug: "mad-med-kaffe",
    name: "Mad med kaffe",
    matchTagSlugs: [
      "mad-med-kaffe",
      "affogato",
      "tiramisu",
      "coffee-rub",
      "kaffe-rub",
    ],
  },
  {
    slug: "pasta",
    name: "Pasta",
    matchTagSlugs: ["pasta"],
  },
  {
    slug: "suppe",
    name: "Suppe",
    matchTagSlugs: ["suppe"],
  },
  {
    slug: "salat",
    name: "Salat",
    matchTagSlugs: ["salat"],
  },
  {
    slug: "kylling",
    name: "Kylling",
    matchTagSlugs: [
      "kylling",
      "kyllingebryst",
      "kyllingelaar",
      "hel-kylling",
      "kyllingespyd",
    ],
  },
  {
    slug: "fisk",
    name: "Fisk",
    matchTagSlugs: [
      "fisk",
      "laks",
      "torsk",
      "oerred",
      "aborre",
      "makrel",
      "sild",
      "fiskefilet",
      "fiskefileter",
    ],
  },
  {
    slug: "vegetar",
    name: "Vegetar",
    matchTagSlugs: ["vegetar", "vegetarisk"],
  },
  {
    slug: "broed",
    name: "Brød",
    matchTagSlugs: [
      "broed",
      "rugbroed",
      "fladbroed",
      "focaccia",
      "boller",
      "surdej",
      "ciabatta",
      "lepinja",
    ],
  },
  {
    slug: "snack",
    name: "Snack",
    matchTagSlugs: ["snack", "snacks", "forret"],
  },
  {
    slug: "noedder",
    name: "Nødder",
    matchTagSlugs: [
      "noedder",
      "mandler",
      "cashew",
      "valnoedder",
      "jordnoedder",
      "peanuts",
      "pistacie",
      "pekan",
      "hasselnoedder",
      "kerner",
      "graeskarkerner",
      "solsikkekerner",
      "edamame",
      "favaboenner",
      "hesteboenner",
      "kikaerter",
      "hoerfroe",
      "sesam",
      "hampefroe",
      "linser",
      "majskorn",
      "aerter",
    ],
  },
  {
    slug: "palaeg",
    name: "Pålæg",
    matchTagSlugs: ["paalaeg"],
  },
  {
    slug: "kartofler",
    name: "Kartofler",
    matchTagSlugs: [
      "kartofler",
      "kartoffel",
      "roesti",
      "pommes",
      "fritter",
      "grovfritter",
      "pomfritter",
      "pommes-frites",
    ],
  },
  {
    slug: "ost",
    name: "Ost",
    matchTagSlugs: ["ost"],
  },
  {
    slug: "tilbehoer",
    name: "Tilbehør",
    matchTagSlugs: ["tilbehoer"],
  },
  {
    slug: "oksekoed",
    name: "Oksekød",
    matchTagSlugs: ["oksekoed", "bof", "entrecote", "moerkbrad"],
  },
  {
    slug: "svinekoed",
    name: "Svinekød",
    matchTagSlugs: ["svinekoed", "flaeskesteg", "ribben", "medister"],
  },
  {
    slug: "lam",
    name: "Lam",
    matchTagSlugs: ["lam", "lammekoelle", "lammekoteletter", "lammerack"],
  },
  {
    slug: "vildt",
    name: "Vildt",
    matchTagSlugs: ["vildt", "fasan", "vildsvin"],
  },
  {
    slug: "and",
    name: "And",
    matchTagSlugs: ["and", "andesteg", "andebryst", "andelaar"],
  },
  {
    slug: "frokost",
    name: "Frokost",
    matchTagSlugs: ["frokost"],
  },
  {
    slug: "morgenmad",
    name: "Morgenmad",
    matchTagSlugs: ["morgenmad", "brunch"],
  },
  {
    slug: "madpakke",
    name: "Madpakke",
    matchTagSlugs: ["madpakke"],
  },
  {
    slug: "aftensmad",
    name: "Aftensmad",
    matchTagSlugs: ["aftensmad"],
  },
  {
    slug: "vegansk",
    name: "Vegansk",
    matchTagSlugs: ["vegansk"],
  },
  {
    slug: "smoerrebroed",
    name: "Smørrebrød",
    matchTagSlugs: ["smoerrebroed"],
  },
  {
    slug: "bacon",
    name: "Bacon",
    matchTagSlugs: ["bacon"],
  },
  {
    slug: "deli",
    name: "Deli",
    matchTagSlugs: ["deli"],
  },
  {
    slug: "pizza",
    name: "Pizza",
    matchTagSlugs: ["pizza", "calzone"],
  },
  {
    slug: "chili",
    name: "Chili",
    matchTagSlugs: ["chili"],
  },
  {
    slug: "one-pot",
    name: "One pot",
    matchTagSlugs: ["one-pot", "one-pot-pasta"],
  },
  {
    slug: "dansk-klassiker",
    name: "Dansk klassiker",
    matchTagSlugs: ["dansk-klassiker", "mormormad", "hygge"],
  },
  {
    slug: "protein",
    name: "Protein & Funktionelt",
    matchTagSlugs: [
      "protein",
      "proteinrig",
      "proats",
      "proteinpandekager",
      "proteinboller",
      "proteinpulver",
      "whey",
      "kasein",
      "kollagen",
      "funktionel-bagning",
      "protein-bark",
    ],
  },
  {
    slug: "festmad",
    name: "Festmad",
    matchTagSlugs: ["festmad", "gourmet", "gastromad"],
  },
  {
    slug: "hvidloeg",
    name: "Hvidløg",
    matchTagSlugs: ["hvidloeg"],
  },
  {
    slug: "keto",
    name: "Low-Carb & Keto",
    matchTagSlugs: [
      "keto",
      "low-carb",
      "carnivore",
      "elektrolyt",
      "pemmican",
      "keto-flu",
    ],
  },
  {
    slug: "carnivore-koekken",
    name: "Carnivore-køkkenet",
    matchTagSlugs: [
      "carnivore",
      "keto",
      "chaffle",
      "ribeye",
      "toersaltning",
    ],
  },
  {
    slug: "low-carb-umami",
    name: "Low-carb umami",
    matchTagSlugs: ["low-carb", "uden-sukker", "saltcureret", "flaeskesvaer-panering"],
  },
  {
    slug: "elektrolyt-koekken",
    name: "Elektrolyt-køkkenet",
    matchTagSlugs: [
      "elektrolyt",
      "bone-broth",
      "keto-flu",
      "mineralsalt",
    ],
  },
];

export type TopicNavSlug = (typeof TOPIC_NAV)[number]["slug"];

export const TOPIC_NAV_LABELS: Record<string, string> = Object.fromEntries(
  TOPIC_NAV.map((t) => [t.slug, t.name])
);

export function topicNavLabel(slug: string): string {
  return TOPIC_NAV_LABELS[slug] ?? slug;
}

export function getTopicNav(slug: string): TopicNavItem | undefined {
  return TOPIC_NAV.find((t) => t.slug === slug);
}

export function isTopicTagSlug(slug: string): boolean {
  return TOPIC_NAV.some(
    (t) => t.slug === slug || t.matchTagSlugs.includes(slug)
  );
}

export function topicForTagSlug(tagSlug: string): TopicNavItem | undefined {
  return TOPIC_NAV.find(
    (t) => t.slug === tagSlug || t.matchTagSlugs.includes(tagSlug)
  );
}

export function recipeMatchesTopic(
  tags: readonly string[],
  topic: TopicNavItem,
  slugify: (tag: string) => string
): boolean {
  return tags.some((tag) => topic.matchTagSlugs.includes(slugify(tag)));
}
