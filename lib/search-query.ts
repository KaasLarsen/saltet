/**
 * Match søgestreng mod tekst: alle ord skal findes (AND), ikke hele frasen.
 * «syltede tomater» matcher «Syltede grønne tomater» og «syltede-cherrytomater».
 */

const WEIGHT = {
  title: 100,
  titleSuffixBonus: 25,
  slug: 80,
  tags: 60,
  description: 20,
  extras: 20,
  ingredients: 1,
} as const;

export function normalizeSearchText(text: string): string {
  return text.toLowerCase().replace(/[-_/]+/g, " ");
}

export function queryTokens(query: string): string[] {
  return query.trim().toLowerCase().split(/\s+/).filter(Boolean);
}

export function textMatchesQuery(haystack: string, query: string): boolean {
  const tokens = queryTokens(query);
  if (tokens.length === 0) return true;

  const hay = normalizeSearchText(haystack);
  return tokens.every((token) => hay.includes(token));
}

export type SearchScoreFields = {
  title?: string;
  slug?: string;
  tags?: readonly string[];
  description?: string;
  ingredients?: readonly string[];
  /** Sekundære felter (category, outro, track, productName, series …). */
  extras?: readonly string[];
};

function fieldContains(hay: string, token: string): boolean {
  return hay.includes(token);
}

function titleWordEndsWithToken(title: string, token: string): boolean {
  return title
    .split(/\s+/)
    .filter(Boolean)
    .some((word) => word === token || word.endsWith(token));
}

/**
 * Relevans-score: titel/slug/tags vægter langt over beskrivelse og ingredienser,
 * så «olie» løfter chiliolie over opskrifter der kun har olivenolie i listen.
 */
export function scoreSearchFields(
  fields: SearchScoreFields,
  query: string
): number {
  const tokens = queryTokens(query);
  if (tokens.length === 0) return 0;

  const title = normalizeSearchText(fields.title ?? "");
  const slug = normalizeSearchText(fields.slug ?? "");
  const tags = normalizeSearchText((fields.tags ?? []).join(" "));
  const description = normalizeSearchText(fields.description ?? "");
  const ingredients = normalizeSearchText((fields.ingredients ?? []).join(" "));
  const extras = normalizeSearchText((fields.extras ?? []).join(" "));

  let score = 0;
  for (const token of tokens) {
    if (fieldContains(title, token)) {
      score += WEIGHT.title;
      if (titleWordEndsWithToken(title, token)) {
        score += WEIGHT.titleSuffixBonus;
      }
    }
    if (fieldContains(slug, token)) score += WEIGHT.slug;
    if (fieldContains(tags, token)) score += WEIGHT.tags;
    if (fieldContains(description, token)) score += WEIGHT.description;
    if (fieldContains(extras, token)) score += WEIGHT.extras;
    if (fieldContains(ingredients, token)) score += WEIGHT.ingredients;
  }

  return score;
}

/** Sortér efter score (højest først). `tieBreak` bruges ved lige score (fx dato-cmp). */
export function compareBySearchScore(
  scoreA: number,
  scoreB: number,
  tieBreak = 0
): number {
  if (scoreB !== scoreA) return scoreB - scoreA;
  return tieBreak;
}
