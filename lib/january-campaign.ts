/** Januar-kampagnen. Ingen fs — må importeres fra server-komponenter uden at trække opskriftsloaderen med. */

export const JANUARY_PATH = "/januar";

export const JANUARY_HEADLINE = "Januar: keto og sunde opskrifter";

export const JANUARY_DESCRIPTION =
  "En uge med keto og sund hverdagsmad: bøf, spidskål, proats og supper. Skorpe og mæthed, ikke en kur.";

export interface JanuaryLane {
  id: string;
  eyebrow: string;
  title: string;
  lede: string;
  href: string;
  hrefLabel: string;
  /** `kategori/slug` */
  recipes: readonly string[];
}

export const JANUARY_LANES: readonly JanuaryLane[] = [
  {
    id: "keto",
    eyebrow: "Low-carb",
    title: "Keto",
    lede: "Fedt, salt og skorpe. Start med bøf, mos, brød og bouillon — uden at opfinde et nyt køkken.",
    href: "/emner/keto",
    hrefLabel: "Hele keto-sporet",
    recipes: [
      "pande/keto-kyllingelaar-citron-kaal",
      "pande/spinataeg-ost-pande",
      "pande/hakket-oksekoed-spidskaal",
      "airfryer/keto-smash-burger-taco",
      "ovn/carnivore-aeggemuffins",
      "airfryer/selleri-grovfritter-keto",
      "plancha/keto-boef-toersaltning-ribeye",
      "gryde/keto-blomkaalsmos-brunet-smoer",
      "ovn/keto-lasagne-squash-flaeskesvaer",
      "ovn/keto-knaekbroed-kerner",
      "stobejern/carnivore-chaffle",
      "drikke/bulletproof-keto-kaffe",
      "trykkoger/keto-bone-broth-marvben",
      "airfryer/keto-madbrod",
    ],
  },
  {
    id: "protein",
    eyebrow: "Mæthed",
    title: "Protein i hverdagen",
    lede: "Morgengrød, pandekager, boller og aftensmad der holder. Pulver og hytteost, ikke en shaker-brochure.",
    href: "/emner/protein",
    hrefLabel: "Hele protein-sporet",
    recipes: [
      "palaeg/tun-hytteost-paalaeg",
      "gryde/klar-kyllingesuppe-porre-spinat",
      "pande/sennepsdeller-stuvet-spidskaal",
      "gryde/linsesuppe-chorizo",
      "palaeg/protein-skinkesalat-hytteost",
      "gryde/groen-proats-spinat-skyr",
      "gryde/proats-protein-havregroed",
      "gryde/chiapudding-protein",
      "pande/proteinpandekager-hytteost",
      "ovn/grove-proteinboller-kerner-hytteost",
      "grill/kimchi-marineret-lakseside",
      "grill/flanksteak-roedbede-kaal-salat",
      "pande/shakshuka-hytteost-creme",
      "gryde/one-pot-quinoa-kylling-tomat",
    ],
  },
  {
    id: "let",
    eyebrow: "Lettere",
    title: "Lettere tallerkener",
    lede: "Samme teknik, færre tomme kalorier. Nuggets, pizza og brød der stadig smager af mad.",
    href: "/guides/sunde-teknikker",
    hrefLabel: "Sunde teknikker",
    recipes: [
      "ovn/fyldt-squash-okse-hytteost",
      "airfryer/kylling-spidskaal-airfryer",
      "airfryer/hjemmelavede-kyllingenuggets",
      "airfryer/chili-lime-kyllingenuggets",
      "pizzaovn/blomkaalspizzabund-pizzaovn",
      "pizzaovn/fuldkornspizzadej-oelandshvede-pizzaovn",
      "pizzaovn/soedkartoffel-boller-pizzaovn",
      "pande/salte-hytteostvafler",
      "ovn/viral-hytteost-fladbroed",
      "ovn/protein-pizzasnegle-hytteost-fuldkorn",
    ],
  },
];

/** Blanding til forsiden — tre keto, tre protein, to lettere. */
export const JANUARY_HOME_RECIPES: readonly string[] = [
  "plancha/keto-boef-toersaltning-ribeye",
  "gryde/keto-blomkaalsmos-brunet-smoer",
  "stobejern/carnivore-chaffle",
  "gryde/proats-protein-havregroed",
  "grill/kimchi-marineret-lakseside",
  "pande/shakshuka-hytteost-creme",
  "airfryer/chili-lime-kyllingenuggets",
  "ovn/viral-hytteost-fladbroed",
];

export const JANUARY_GUIDES = [
  {
    href: "/guides/tab-dig-med-maethed",
    title: "Tab dig med mæthed",
    hint: "Protein, en stor tallerken grønt, færre tomme kalorier.",
  },
  {
    href: "/guides/januar-ugeplan",
    title: "Ugeplan",
    hint: "Syv dage, to spor. Morgen, frokost og aften uden app.",
  },
  {
    href: "/guides/januar-keto-start",
    title: "Keto i januar",
    hint: "Morgen, frokost og aften med det du allerede kan stege.",
  },
  {
    href: "/guides/sund-hverdag-januar",
    title: "Sund hverdag",
    hint: "Mæthed uden brochure — grød, frokost og aftensmad.",
  },
] as const;

/** Dagens hovedret. Morgen og frokost står i ugeplans-guiden. */
export const JANUARY_WEEK: readonly {
  day: string;
  keto: string;
  sund: string;
}[] = [
  {
    day: "Mandag",
    keto: "pande/keto-kyllingelaar-citron-kaal",
    sund: "pande/sennepsdeller-stuvet-spidskaal",
  },
  {
    day: "Tirsdag",
    keto: "ovn/keto-lasagne-squash-flaeskesvaer",
    sund: "gryde/klar-kyllingesuppe-porre-spinat",
  },
  {
    day: "Onsdag",
    keto: "airfryer/keto-smash-burger-taco",
    sund: "grill/kimchi-marineret-lakseside",
  },
  {
    day: "Torsdag",
    keto: "stobejern/carnivore-aeggekage-svinekaebe",
    sund: "ovn/fyldt-squash-okse-hytteost",
  },
  {
    day: "Fredag",
    keto: "ovn/carnivore-taco",
    sund: "airfryer/chili-lime-kyllingenuggets",
  },
  {
    day: "Lørdag",
    keto: "plancha/keto-boef-toersaltning-ribeye",
    sund: "grill/flanksteak-roedbede-kaal-salat",
  },
  {
    day: "Søndag",
    keto: "trykkoger/keto-bone-broth-marvben",
    sund: "pande/shakshuka-hytteost-creme",
  },
];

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
