/** Client-safe grej-kategorier (ingen fs). Hold synk med grej.ts-forbrug. */

import { categoryNavLabel } from "./category-nav";

/** Opskriftskategori → grej-slugs (krydslinks + nav-filtre). */
export const CATEGORY_GREJ: Record<string, readonly string[]> = {
  airfryer: [
    "vaelg-airfryer",
    "bedste-airfryer",
    "airfryer-vs-ovn-opgoer",
    "airfryer-tilbehoer",
    "airfryer-tilbehoer-test",
    "oliesprayflasker-airfryer",
    "airfryer-rengoering",
    "instant-read-vs-bluetooth-termometer",
    "thermapen-vs-billigt-stegetermometer",
    "sukkertermometer",
    "tangsaet-pincet-grilltang",
    "koekkenvaegt-vs-maalebaeger",
    "bagestaal-til-airfryer",
    "tarteletjern-vs-koebte-skaller",
  ],
  stobejern: [
    "vaelg-stoebjernspande",
    "vaelg-stoebjernsgryde",
    "bedste-stoebjernspande",
    "stoebjern-rene-skole",
    "plancha-vs-stobejern",
    "stoebejern-vs-carbonstaal",
    "smashburger-grej",
    "stoebejern-boerster-skrabere",
    "stoebjernsgryde-storrelsesguide",
    "smedejern-vs-stobejern-baalpande",
    "belaegning-teflon-keramik-staal",
    "induktion-vs-gas",
    "tangsaet-pincet-grilltang",
    "opvaskeboerste-stoebjern",
    "grillhandske-laeder-silikone-kevlar",
    "knivslibning-for-noerdere",
  ],
  plancha: [
    "vaelg-plancha",
    "vaelg-koedhakker",
    "bedste-plancha",
    "plancha-vs-stobejern",
    "stoebejern-vs-carbonstaal",
    "smashburger-grej",
    "koedhakkere",
    "stoebjern-rene-skole",
    "gas-plancha-vs-kul-grill",
  ],
  pizzaovn: [
    "vaelg-pizzaovn",
    "vaelg-bagestaal",
    "hvilken-pizzaovn",
    "bagestaal-vs-bagesten",
    "infrared-termometer-pizza",
    "infrared-termometer-test",
    "pizzaspader",
    "pizzasten-rengoering",
    "gasregulatorer-slanger-sikkerhed",
    "haevekasser-pizzadej",
    "koekkenvaegt-vs-maalebaeger",
    "spiral-vs-planetarisk-roeremaskine",
    "grillhandske-laeder-silikone-kevlar",
  ],
  ovn: [
    "vaelg-bagestaal",
    "bagestaal-vs-bagesten",
    "koekkenvaegt-vs-maalebaeger",
    "haevekasser-pizzadej",
    "koedsnore-og-koednaale",
    "vaelg-stegetermometer",
    "thermapen-vs-billigt-stegetermometer",
    "termometer-til-andesteg",
  ],
  baalmad: [
    "vaelg-stoebjernsgryde",
    "baalgrej-til-baghaven",
    "baaltang-log-lifter",
    "stoebjernsgryde-storrelsesguide",
    "smedejern-vs-stobejern-baalpande",
    "grillhandske-laeder-silikone-kevlar",
    "koeleboks-passiv-vs-kompressor",
    "espresso-vs-moccamaster",
  ],
  grill: [
    "vaelg-kulgrill",
    "vaelg-gasgrill",
    "vaelg-rotisseri",
    "bedste-gasgrill",
    "traekul-og-briketter-i-indkoebskurven",
    "rotisseri-til-grillen",
    "rygesmuld-flis-og-chunks",
    "vaelg-stegetermometer",
    "tradlost-stegetermometer",
    "thermapen-vs-billigt-stegetermometer",
    "instant-read-vs-bluetooth-termometer",
    "termometer-til-andesteg",
    "infrared-termometer-test",
    "gas-plancha-vs-kul-grill",
    "gasregulatorer-slanger-sikkerhed",
    "koldroegningsbakke",
    "grillboerster-sikkerhed",
    "tangsaet-pincet-grilltang",
    "induktion-vs-gas",
    "koedsnore-og-koednaale",
    "taendblokke-opgoer",
    "grillhandske-laeder-silikone-kevlar",
    "koeleboks-passiv-vs-kompressor",
    "espresso-vs-moccamaster",
    "maelkeskummer-mikroskum",
  ],
  "sous-vide": [
    "vaelg-sous-vide",
    "vaelg-vakuumpakker",
    "vaelg-ismaskine",
    "sous-vide-stave",
    "vakuumpakkere",
    "chiffonflaske-sifon",
    "ismaskine-kompressor-vs-fryseelement",
    "termokande-til-mad",
  ],
  roeremaskine: [
    "vaelg-roeremaskine",
    "vaelg-koedhakker",
    "koedhakkere",
    "spiral-vs-planetarisk-roeremaskine",
    "poelseroer-vs-poelsestopper",
  ],
  trykkoger: [
    "vaelg-trykkoger",
    "bedste-trykkoger",
    "trykkoger-vs-slowcooker",
  ],
  dehydrator: ["vaelg-dehydrator", "dehydrator-koebsguide"],
  fermentering: [
    "vaelg-fermentering",
    "fermenteringsglas",
    "toerreposer-umi-bags",
    "lage-sproejte-vs-toersaltning",
    "poelseroer-vs-poelsestopper",
  ],
  palaeg: [
    "vaelg-palaegsmaskine",
    "palaegsmaskine-pro-vs-billig",
    "rullepoelsepresser-trae-vs-staal",
    "poelseroer-vs-poelsestopper",
    "toerreposer-umi-bags",
    "lage-sproejte-vs-toersaltning",
    "laksekniv-fleksibel",
    "elektrisk-palaegskniv",
    "sildekrukker-patentglas",
    "tarteletjern-vs-koebte-skaller",
  ],
  roeg: [
    "vaelg-koldroegning",
    "rygesmuld-flis-og-chunks",
    "koldroegningsbakke",
    "lage-sproejte-vs-toersaltning",
    "roegpistol-smoking-gun",
    "laksekniv-fleksibel",
  ],
  sylte: ["sildekrukker-patentglas", "fermenteringsglas"],
  dips: [
    "vaelg-stavblender",
    "vaelg-koldroegning",
    "stavblender",
    "chiffonflaske-sifon",
    "espresso-vs-moccamaster",
    "maelkeskummer-mikroskum",
    "termokande-til-mad",
    "roegpistol-smoking-gun",
  ],
  drikke: [
    "vaelg-kaffe",
    "vaelg-maelkeskummer",
    "espresso-vs-moccamaster",
    "maelkeskummer-mikroskum",
    "termokande-til-mad",
    "koekkenvaegt-vs-maalebaeger",
  ],
  pande: [
    "vaelg-mandolin",
    "belaegning-teflon-keramik-staal",
    "kobbergryder",
    "peberkvaern-keramik-vs-plastik",
    "microplane-vs-kasserivejern",
    "koekkensakse-fjerkrae-saks",
    "induktion-vs-gas",
    "tangsaet-pincet-grilltang",
    "multihakker-loegsnitter",
    "knivmagnet-vs-knivblok",
    "opvaskeboerste-stoebjern",
    "espresso-vs-moccamaster",
    "maelkeskummer-mikroskum",
  ],
  gryde: [
    "vaelg-stoebjernsgryde",
    "kobbergryder",
    "stoebjernsgryde-storrelsesguide",
    "koekkensakse-fjerkrae-saks",
    "multihakker-loegsnitter",
  ],
};

/** Kuraterede udstyrshubs i header-dropdownen. */
export const GREJ_CATEGORY_NAV = [
  { slug: "airfryer", name: "Airfryer" },
  { slug: "grill", name: "Grill" },
  { slug: "plancha", name: "Plancha" },
  { slug: "stobejern", name: "Støbejern" },
  { slug: "pizzaovn", name: "Pizzaovn" },
  { slug: "baalmad", name: "Bålmad" },
  { slug: "sous-vide", name: "Sous vide" },
  { slug: "palaeg", name: "Pålæg" },
  { slug: "roeg", name: "Røg" },
  { slug: "trykkoger", name: "Trykkoger" },
  { slug: "dehydrator", name: "Dehydrator" },
  { slug: "fermentering", name: "Fermentering" },
] as const;

export type GrejCategoryNavSlug = (typeof GREJ_CATEGORY_NAV)[number]["slug"];

export function isGrejCategory(
  value: string | undefined
): value is GrejCategoryNavSlug {
  return GREJ_CATEGORY_NAV.some((c) => c.slug === value);
}

export function grejBelongsToCategory(
  grejSlug: string,
  kategori: string
): boolean {
  const members = CATEGORY_GREJ[kategori];
  return Boolean(members?.includes(grejSlug));
}

export function grejCategoryLabel(slug: string): string {
  const fromNav = GREJ_CATEGORY_NAV.find((c) => c.slug === slug);
  if (fromNav) return fromNav.name;
  return categoryNavLabel(slug);
}
