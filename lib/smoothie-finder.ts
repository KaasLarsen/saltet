import { normalizeSearchText } from "./search-query";
import { slugifyTag } from "./slug";
import type { RecipeListItem } from "./types";

/** Felter finderen matcher på. Ingredienser kommer med fra kategorisiden. */
export type SmoothieFinderRecipe = Pick<
  RecipeListItem,
  "title" | "description" | "tags"
> & {
  ingredients?: string[];
};

export const SMOOTHIE_FINDER_PARAMS = {
  i: "i",
  smag: "smag",
  glas: "glas",
} as const;

export type SmoothieIndhold =
  | "baer"
  | "groen"
  | "tropisk"
  | "protein"
  | "kaffe"
  | "bowl";

export type SmoothieSmag = "soed" | "frisk" | "maettende" | "let";

export type SmoothieGlas = "banan" | "mejeri" | "kakao" | "noedder";

export interface SmoothieFinderValues {
  i?: SmoothieIndhold;
  smag?: SmoothieSmag;
  glas?: SmoothieGlas;
}

export interface SmoothieFinderOption<T extends string> {
  value: T;
  label: string;
}

export interface SmoothieFinderQuestion<T extends string> {
  param: keyof SmoothieFinderValues;
  label: string;
  allLabel: "Alle";
  options: readonly SmoothieFinderOption<T>[];
}

const INDHOLD_TAGS: Record<SmoothieIndhold, string> = {
  baer: "Bær og frugt",
  groen: "Grøn",
  tropisk: "Tropisk",
  protein: "Højprotein",
  kaffe: "Kaffe og te",
  bowl: "Smoothie bowl",
};

export const SMOOTHIE_FINDER_QUESTIONS = [
  {
    param: "i",
    label: "Hvad skal der i?",
    allLabel: "Alle",
    options: [
      { value: "baer", label: "Bær" },
      { value: "groen", label: "Grønt" },
      { value: "tropisk", label: "Tropisk frugt" },
      { value: "protein", label: "Protein" },
      { value: "kaffe", label: "Kaffe eller te" },
      { value: "bowl", label: "Bowl" },
    ],
  },
  {
    param: "smag",
    label: "Hvad har du lyst til?",
    allLabel: "Alle",
    options: [
      { value: "soed", label: "Sød" },
      { value: "frisk", label: "Frisk og syrlig" },
      { value: "maettende", label: "Mættende med protein" },
      { value: "let", label: "Let og grøn" },
    ],
  },
  {
    param: "glas",
    label: "Noget bestemt i glasset?",
    allLabel: "Alle",
    options: [
      { value: "banan", label: "Banan" },
      { value: "mejeri", label: "Skyr, hytteost eller yoghurt" },
      { value: "kakao", label: "Kakao" },
      { value: "noedder", label: "Nødder eller tahin" },
    ],
  },
] as const satisfies readonly [
  SmoothieFinderQuestion<SmoothieIndhold>,
  SmoothieFinderQuestion<SmoothieSmag>,
  SmoothieFinderQuestion<SmoothieGlas>,
];

const INDHOLD_VALUES = new Set<string>(
  SMOOTHIE_FINDER_QUESTIONS[0].options.map((option) => option.value)
);
const SMAG_VALUES = new Set<string>(
  SMOOTHIE_FINDER_QUESTIONS[1].options.map((option) => option.value)
);
const GLAS_VALUES = new Set<string>(
  SMOOTHIE_FINDER_QUESTIONS[2].options.map((option) => option.value)
);

const BERRY_TERMS = [
  "baer",
  "jordbaer",
  "blaabaer",
  "hindbaer",
  "brombaer",
  "solbaer",
  "skovbaer",
  "tranebaer",
  "havtorn",
  "kirsebaer",
  "rabarber",
];

const CITRUS_TERMS = ["citron", "lime", "appelsin", "citrus"];

const GREEN_TERMS = [
  "spinat",
  "groenkaal",
  "agurk",
  "selleri",
  "broccoli",
  "blomkaal",
  "squash",
  "avocado",
  "roedbede",
  "gulerod",
  "spirulina",
];

const DESSERT_TERMS = [
  "kakao",
  "kakaonibs",
  "kakaopulver",
  "chokolade",
  "peanutbutter",
  "saltkaramel",
  "cheesecake",
];

const NUT_CREAM_TERMS = [
  "peanutbutter",
  "mandelsmoer",
  "hasselnoddesmoer",
  "tahin",
];

const MEJERI_TERMS = ["skyr", "hytteost", "yoghurt"];

const KAKAO_TERMS = ["kakao", "kakaonibs", "kakaopulver", "chokolade"];

const NUT_TERMS = [
  "noedder",
  "mandler",
  "mandelsmoer",
  "hasselnodder",
  "hasselnoddesmoer",
  "pistacie",
  "peanutbutter",
  "peanut",
  "tahin",
];

type FinderInput =
  | URLSearchParams
  | string
  | Record<string, string | string[] | undefined | null>;

function firstParam(
  input: FinderInput,
  key: string
): string | undefined {
  if (typeof input === "string") {
    const query = input.startsWith("?") ? input.slice(1) : input;
    return new URLSearchParams(query).get(key) ?? undefined;
  }

  if (input instanceof URLSearchParams) {
    return input.get(key) ?? undefined;
  }

  const raw = input[key];
  if (Array.isArray(raw)) return raw[0];
  return raw ?? undefined;
}

function parseChoice<T extends string>(
  value: string | undefined,
  allowed: Set<string>
): T | undefined {
  if (!value) return undefined;
  const normalized = value.trim().toLowerCase();
  return allowed.has(normalized) ? (normalized as T) : undefined;
}

/** Læser `i`, `smag` og `glas` fra URL. Ukendte værdier ignoreres. */
export function parseSmoothieFinder(input: FinderInput): SmoothieFinderValues {
  const values: SmoothieFinderValues = {};
  const i = parseChoice<SmoothieIndhold>(
    firstParam(input, SMOOTHIE_FINDER_PARAMS.i),
    INDHOLD_VALUES
  );
  const smag = parseChoice<SmoothieSmag>(
    firstParam(input, SMOOTHIE_FINDER_PARAMS.smag),
    SMAG_VALUES
  );
  const glas = parseChoice<SmoothieGlas>(
    firstParam(input, SMOOTHIE_FINDER_PARAMS.glas),
    GLAS_VALUES
  );

  if (i) values.i = i;
  if (smag) values.smag = smag;
  if (glas) values.glas = glas;
  return values;
}

export function serializeSmoothieFinder(
  values: SmoothieFinderValues
): URLSearchParams {
  const params = new URLSearchParams();
  if (values.i) params.set(SMOOTHIE_FINDER_PARAMS.i, values.i);
  if (values.smag) params.set(SMOOTHIE_FINDER_PARAMS.smag, values.smag);
  if (values.glas) params.set(SMOOTHIE_FINDER_PARAMS.glas, values.glas);
  return params;
}

export function hasActiveSmoothieFinder(
  values: SmoothieFinderValues
): boolean {
  return Boolean(values.i || values.smag || values.glas);
}

function recipeHaystack(recipe: SmoothieFinderRecipe): string {
  return normalizeSearchText(
    [
      recipe.title,
      recipe.description,
      ...recipe.tags,
      ...(recipe.ingredients ?? []),
    ].join(" \n ")
  );
}

function hasTag(recipe: SmoothieFinderRecipe, tag: string): boolean {
  const slug = slugifyTag(tag);
  return recipe.tags.some((recipeTag) => slugifyTag(recipeTag) === slug);
}

function isNegated(hay: string, index: number): boolean {
  const before = hay.slice(Math.max(0, index - 12), index);
  return /(?:^|[^a-z])(?:uden|ikke)\s+$/.test(before);
}

function mentions(hay: string, term: string): boolean {
  const needle = normalizeSearchText(term).trim();
  if (!needle) return false;

  let from = 0;
  while (from <= hay.length) {
    const index = hay.indexOf(needle, from);
    if (index === -1) return false;
    if (!isNegated(hay, index)) return true;
    from = index + needle.length;
  }
  return false;
}

function mentionsAny(hay: string, terms: readonly string[]): boolean {
  return terms.some((term) => mentions(hay, term));
}

function isKakaoDessert(hay: string): boolean {
  return mentionsAny(hay, DESSERT_TERMS);
}

function isBerryGlass(
  recipe: SmoothieFinderRecipe,
  hay: string
): boolean {
  return hasTag(recipe, "Bær og frugt") || mentionsAny(hay, BERRY_TERMS);
}

function isGreenGlass(
  recipe: SmoothieFinderRecipe,
  hay: string
): boolean {
  return hasTag(recipe, "Grøn") || mentionsAny(hay, GREEN_TERMS);
}

function matchesIndhold(
  recipe: SmoothieFinderRecipe,
  value: SmoothieIndhold
): boolean {
  return hasTag(recipe, INDHOLD_TAGS[value]);
}

function matchesSmag(
  recipe: SmoothieFinderRecipe,
  value: SmoothieSmag,
  hay: string
): boolean {
  switch (value) {
    case "soed": {
      if (hasTag(recipe, "Tropisk") || isKakaoDessert(hay)) return true;
      return (
        isBerryGlass(recipe, hay) &&
        (mentions(hay, "banan") || mentions(hay, "honning"))
      );
    }
    case "frisk": {
      if (isKakaoDessert(hay)) return false;
      return (
        isGreenGlass(recipe, hay) ||
        mentionsAny(hay, CITRUS_TERMS) ||
        isBerryGlass(recipe, hay)
      );
    }
    case "maettende":
      return hasTag(recipe, "Højprotein") || hasTag(recipe, "protein");
    case "let": {
      if (hasTag(recipe, "Grøn")) return true;
      return isGreenGlass(recipe, hay) && !mentionsAny(hay, NUT_CREAM_TERMS);
    }
  }
}

function matchesGlas(value: SmoothieGlas, hay: string): boolean {
  switch (value) {
    case "banan":
      return mentions(hay, "banan");
    case "mejeri":
      return mentionsAny(hay, MEJERI_TERMS);
    case "kakao":
      return mentionsAny(hay, KAKAO_TERMS);
    case "noedder":
      return mentionsAny(hay, NUT_TERMS);
  }
}

/** True når opskriften matcher alle valgte svar. Tomt filter matcher alle. */
export function smoothieFinderMatch(
  recipe: SmoothieFinderRecipe,
  values: SmoothieFinderValues
): boolean {
  if (values.i && !matchesIndhold(recipe, values.i)) return false;

  const hay = recipeHaystack(recipe);
  if (values.smag && !matchesSmag(recipe, values.smag, hay)) return false;
  if (values.glas && !matchesGlas(values.glas, hay)) return false;
  return true;
}

export function filterSmoothieFinderRecipes<T extends SmoothieFinderRecipe>(
  recipes: T[],
  values: SmoothieFinderValues
): T[] {
  if (!hasActiveSmoothieFinder(values)) return recipes;
  return recipes.filter((recipe) => smoothieFinderMatch(recipe, values));
}
