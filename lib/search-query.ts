/**
 * Match søgestreng mod tekst: alle ord skal findes (AND), ikke hele frasen.
 * «syltede tomater» matcher «Syltede grønne tomater» og «syltede-cherrytomater».
 * Danske bogstaver foldes: æ↔ae, ø↔oe, å↔aa — og «glogg» matcher «gløgg»/«gloegg».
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

/** æ→ae, ø→oe, å→aa + bindestreger til mellemrum (samme idé som slugifyTag). */
export function normalizeSearchText(text: string): string {
  return text
    .toLowerCase()
    .replace(/æ/g, "ae")
    .replace(/ø/g, "oe")
    .replace(/å/g, "aa")
    .replace(/[-_/]+/g, " ");
}

/** Digrafer → enkeltbogstav, så «glogg» stadig rammer «gloegg». */
export function collapseSearchDigraphs(text: string): string {
  return text.replace(/oe/g, "o").replace(/ae/g, "a").replace(/aa/g, "a");
}

export function queryTokens(query: string): string[] {
  return query.trim().toLowerCase().split(/\s+/).filter(Boolean);
}

function tokenMatchesHaystack(hay: string, hayCollapsed: string, token: string): boolean {
  const folded = normalizeSearchText(token).trim();
  if (!folded) return true;
  if (hay.includes(folded)) return true;
  const collapsed = collapseSearchDigraphs(folded);
  return collapsed.length > 0 && hayCollapsed.includes(collapsed);
}

export function textMatchesQuery(haystack: string, query: string): boolean {
  const tokens = queryTokens(query);
  if (tokens.length === 0) return true;

  const hay = normalizeSearchText(haystack);
  const hayCollapsed = collapseSearchDigraphs(hay);
  return tokens.every((token) => tokenMatchesHaystack(hay, hayCollapsed, token));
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

function fieldContains(hay: string, hayCollapsed: string, token: string): boolean {
  return tokenMatchesHaystack(hay, hayCollapsed, token);
}

function titleWordEndsWithToken(title: string, token: string): boolean {
  const folded = normalizeSearchText(token).trim();
  const collapsed = collapseSearchDigraphs(folded);
  return title
    .split(/\s+/)
    .filter(Boolean)
    .some((word) => {
      const wCollapsed = collapseSearchDigraphs(word);
      return (
        word === folded ||
        word.endsWith(folded) ||
        (collapsed.length > 0 &&
          (wCollapsed === collapsed || wCollapsed.endsWith(collapsed)))
      );
    });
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

  const titleC = collapseSearchDigraphs(title);
  const slugC = collapseSearchDigraphs(slug);
  const tagsC = collapseSearchDigraphs(tags);
  const descriptionC = collapseSearchDigraphs(description);
  const ingredientsC = collapseSearchDigraphs(ingredients);
  const extrasC = collapseSearchDigraphs(extras);

  let score = 0;
  for (const token of tokens) {
    if (fieldContains(title, titleC, token)) {
      score += WEIGHT.title;
      if (titleWordEndsWithToken(title, token)) {
        score += WEIGHT.titleSuffixBonus;
      }
    }
    if (fieldContains(slug, slugC, token)) score += WEIGHT.slug;
    if (fieldContains(tags, tagsC, token)) score += WEIGHT.tags;
    if (fieldContains(description, descriptionC, token)) score += WEIGHT.description;
    if (fieldContains(extras, extrasC, token)) score += WEIGHT.extras;
    if (fieldContains(ingredients, ingredientsC, token)) score += WEIGHT.ingredients;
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
