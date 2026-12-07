import {
  SEARCH_SUGGESTION_LIMIT,
  SEARCH_SUGGESTION_MIN_CHARS,
  type SearchSuggestion,
} from "@/lib/search-suggestion-shared";
import {
  compareBySearchScore,
  scoreSearchFields,
  textMatchesQuery,
  type SearchScoreFields,
} from "@/lib/search-query";
import type { SearchType } from "@/lib/search-types";

export type SearchSuggestionCandidate = {
  title: string;
  href: string;
  type: SearchType;
  fields: SearchScoreFields;
  haystack: string;
};

type RankedSuggestion = SearchSuggestion & { score: number };

/** Rankér færdige kandidater — unit-testbar uden filsystem. */
export function rankSearchSuggestions(
  candidates: readonly SearchSuggestionCandidate[],
  query: string,
  limit = SEARCH_SUGGESTION_LIMIT
): SearchSuggestion[] {
  const q = query.trim();
  if (q.length < SEARCH_SUGGESTION_MIN_CHARS) return [];

  const ranked: RankedSuggestion[] = [];
  for (const candidate of candidates) {
    if (!textMatchesQuery(candidate.haystack, q)) continue;
    ranked.push({
      title: candidate.title,
      href: candidate.href,
      type: candidate.type,
      score: scoreSearchFields(candidate.fields, q),
    });
  }

  ranked.sort((a, b) =>
    compareBySearchScore(
      a.score,
      b.score,
      a.title.localeCompare(b.title, "da")
    )
  );

  return ranked.slice(0, Math.max(0, limit)).map(({ title, href, type }) => ({
    title,
    href,
    type,
  }));
}
