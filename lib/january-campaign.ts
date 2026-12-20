/** Januar-kampagnen. Ingen fs — må importeres fra server-komponenter uden at trække opskriftsloaderen med. */

export const JANUARY_PATH = "/januar";

export const JANUARY_HEADLINE = "Januar: fire køkkener";

export const JANUARY_DESCRIPTION =
  "Keto, højprotein, middelhav eller 16:8. Samme salt og mæthed. Vælg ét spor.";

export interface JanuaryTrack {
  id: string;
  title: string;
  lede: string;
  /** Guide-kortet. */
  href: string;
  eyebrow: string;
  /** Bredere katalog under opskriftsbanen, når det findes. */
  laneHref: string;
  laneHrefLabel: string;
  /** `kategori/slug` */
  recipes: readonly string[];
}

export const JANUARY_TRACKS: readonly JanuaryTrack[] = [
  {
    id: "keto",
    title: "Keto",
    lede: "Fedt, salt og skorpe. Uden brød, ris og sukker. Start med bøf, mos og bouillon.",
    href: "/guides/januar-keto-start",
    eyebrow: "Low-carb",
    laneHref: "/emner/keto",
    laneHrefLabel: "Hele keto-sporet",
    recipes: [
      "pande/keto-kyllingelaar-citron-kaal",
      "airfryer/keto-smash-burger-taco",
      "plancha/keto-boef-toersaltning-ribeye",
      "gryde/keto-blomkaalsmos-brunet-smoer",
      "ovn/keto-lasagne-squash-flaeskesvaer",
      "stobejern/carnivore-chaffle",
      "trykkoger/keto-bone-broth-marvben",
      "airfryer/keto-madbrod",
    ],
  },
  {
    id: "protein",
    title: "Højprotein",
    lede: "Protein først. Havre, hytteost og en stor tallerken grønt. Pulver er et redskab, ikke en brochure.",
    href: "/guides/sund-hverdag-januar",
    eyebrow: "Mæthed",
    laneHref: "/emner/protein",
    laneHrefLabel: "Hele protein-sporet",
    recipes: [
      "pande/sennepsdeller-stuvet-spidskaal",
      "gryde/klar-kyllingesuppe-porre-spinat",
      "grill/kimchi-marineret-lakseside",
      "ovn/fyldt-squash-okse-hytteost",
      "airfryer/chili-lime-kyllingenuggets",
      "grill/flanksteak-roedbede-kaal-salat",
      "pande/shakshuka-hytteost-creme",
      "gryde/proats-protein-havregroed",
    ],
  },
  {
    id: "middelhav",
    title: "Middelhav",
    lede: "Fisk, lam, linser, olivenolie og citron. Brød må være der. Tallerkenen er kød, fisk og grønt.",
    href: "/guides/januar-middelhav",
    eyebrow: "Olivenolie",
    laneHref: "/guides/januar-middelhav",
    laneHrefLabel: "Middelhav i januar",
    recipes: [
      "grill/grillet-lakseside-citron",
      "plancha/lammekoteletter-rosmarin-plancha",
      "stobejern/crispy-chicken-thighs-citron-kapers",
      "grill/yoghurtmarineret-kyllingekebab-spyd",
      "trykkoger/one-pot-marokkansk-lammebov",
      "plancha/blaeksprutter-paa-plancha",
      "airfryer/sicilianske-aubergine-koedboller",
      "plancha/graesk-halloumi-citron-plancha",
      "pizzaovn/bouyourdi-feta-oliven-pizzaovn",
      "trykkoger/hummus-kikaerter-trykkoger",
    ],
  },
  {
    id: "faste",
    title: "16:8",
    lede: "Kaffe, vand og salt indtil vinduet. Første tallerken er æg, suppe eller bouillon. Aftenen er en af de tre andre.",
    href: "/guides/januar-16-8",
    eyebrow: "Spisevindue",
    laneHref: "/guides/januar-16-8",
    laneHrefLabel: "Sådan virker vinduet",
    recipes: [
      "pande/spinataeg-ost-pande",
      "trykkoger/keto-bone-broth-marvben",
      "gryde/klar-kyllingesuppe-porre-spinat",
      "pande/shakshuka-hytteost-creme",
      "palaeg/tun-hytteost-paalaeg",
      "grill/grillet-lakseside-citron",
    ],
  },
];

/** Blanding til forsiden — to fra hvert spor. 16:8 er første tallerken. */
export const JANUARY_HOME_RECIPES: readonly string[] = [
  "plancha/keto-boef-toersaltning-ribeye",
  "airfryer/keto-smash-burger-taco",
  "gryde/proats-protein-havregroed",
  "pande/shakshuka-hytteost-creme",
  "grill/grillet-lakseside-citron",
  "plancha/lammekoteletter-rosmarin-plancha",
  "pande/spinataeg-ost-pande",
  "gryde/klar-kyllingesuppe-porre-spinat",
];

/** Dagens aftener. Morgen og frokost står i ugeplans-guiden. 16:8 bruger en af de tre. */
export const JANUARY_WEEK: readonly {
  day: string;
  keto: string;
  protein: string;
  middelhav: string;
}[] = [
  {
    day: "Mandag",
    keto: "pande/keto-kyllingelaar-citron-kaal",
    protein: "pande/sennepsdeller-stuvet-spidskaal",
    middelhav: "grill/grillet-lakseside-citron",
  },
  {
    day: "Tirsdag",
    keto: "ovn/keto-lasagne-squash-flaeskesvaer",
    protein: "gryde/klar-kyllingesuppe-porre-spinat",
    middelhav: "plancha/lammekoteletter-rosmarin-plancha",
  },
  {
    day: "Onsdag",
    keto: "airfryer/keto-smash-burger-taco",
    protein: "grill/kimchi-marineret-lakseside",
    middelhav: "stobejern/crispy-chicken-thighs-citron-kapers",
  },
  {
    day: "Torsdag",
    keto: "stobejern/carnivore-aeggekage-svinekaebe",
    protein: "ovn/fyldt-squash-okse-hytteost",
    middelhav: "grill/yoghurtmarineret-kyllingekebab-spyd",
  },
  {
    day: "Fredag",
    keto: "ovn/carnivore-taco",
    protein: "airfryer/chili-lime-kyllingenuggets",
    middelhav: "trykkoger/one-pot-marokkansk-lammebov",
  },
  {
    day: "Lørdag",
    keto: "plancha/keto-boef-toersaltning-ribeye",
    protein: "grill/flanksteak-roedbede-kaal-salat",
    middelhav: "plancha/blaeksprutter-paa-plancha",
  },
  {
    day: "Søndag",
    keto: "trykkoger/keto-bone-broth-marvben",
    protein: "pande/shakshuka-hytteost-creme",
    middelhav: "airfryer/sicilianske-aubergine-koedboller",
  },
];

export const JANUARY_WEEK_COLUMNS = [
  { key: "keto", label: "Keto" },
  { key: "protein", label: "Højprotein" },
  { key: "middelhav", label: "Middelhav" },
] as const;

export function pickRecipes<T>(
  refs: readonly string[],
  get: (category: string, slug: string) => T | undefined
): T[] {
  const out: T[] = [];
  for (const ref of refs) {
    const slash = ref.indexOf("/");
    if (slash <= 0) continue;
    const recipe = get(ref.slice(0, slash), ref.slice(slash + 1));
    if (recipe) out.push(recipe);
  }
  return out;
}

/** Måned 1–12 og dag i Europe/Copenhagen. */
export function copenhagenMonthDay(date: Date): { month: number; day: number } {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Europe/Copenhagen",
    month: "numeric",
    day: "numeric",
  }).formatToParts(date);
  const month = Number(parts.find((part) => part.type === "month")?.value);
  const day = Number(parts.find((part) => part.type === "day")?.value);
  return { month, day };
}

/** 8.–31. januar. Forsiden skifter hertil, når nytår er slut. */
export function isJanuaryCampaignLive(date: Date = new Date()): boolean {
  const { month, day } = copenhagenMonthDay(date);
  return month === 1 && day >= 8 && day <= 31;
}

/**
 * December og 1.–7. januar. Nytår beholder forsiden;
 * kampagnen ligger som et lille link indtil den 8.
 */
export function showJanuaryTeaser(date: Date = new Date()): boolean {
  const { month, day } = copenhagenMonthDay(date);
  if (month === 12) return true;
  return month === 1 && day <= 7;
}
