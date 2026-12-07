import { getAllAnmeldelser } from "@/lib/anmeldelser";
import { getAllGrej } from "@/lib/grej";
import { getAllGuides } from "@/lib/guides";
import { getAllRecipes } from "@/lib/recipes";
import {
  SEARCH_SUGGESTION_LIMIT,
  type SearchSuggestion,
} from "@/lib/search-suggestion-shared";
import {
  rankSearchSuggestions,
  type SearchSuggestionCandidate,
} from "@/lib/search-suggestions-rank";

export {
  SEARCH_SUGGESTION_LIMIT,
  SEARCH_SUGGESTION_MIN_CHARS,
  SEARCH_SUGGESTION_TYPE_LABELS,
  type SearchSuggestion,
} from "@/lib/search-suggestion-shared";

export {
  rankSearchSuggestions,
  type SearchSuggestionCandidate,
} from "@/lib/search-suggestions-rank";

function collectSuggestionCandidates(): SearchSuggestionCandidate[] {
  const candidates: SearchSuggestionCandidate[] = [];

  for (const recipe of getAllRecipes()) {
    const fields = {
      title: recipe.title,
      slug: recipe.slug,
      tags: recipe.tags,
      description: recipe.description,
      extras: [recipe.category],
    };
    candidates.push({
      title: recipe.title,
      href: `/opskrifter/${recipe.category}/${recipe.slug}`,
      type: "opskrifter",
      fields,
      haystack: [
        recipe.title,
        recipe.description,
        recipe.category,
        recipe.slug,
        ...recipe.tags,
      ].join(" "),
    });
  }

  for (const guide of getAllGuides()) {
    candidates.push({
      title: guide.title,
      href: `/guides/${guide.slug}`,
      type: "guides",
      fields: {
        title: guide.title,
        slug: guide.slug,
        tags: guide.tags,
        description: guide.description,
      },
      haystack: [guide.title, guide.description, guide.slug, ...guide.tags].join(
        " "
      ),
    });
  }

  for (const item of getAllGrej()) {
    candidates.push({
      title: item.title,
      href: `/grej/${item.slug}`,
      type: "grej",
      fields: {
        title: item.title,
        slug: item.slug,
        tags: item.tags,
        description: item.description,
        extras: [item.track],
      },
      haystack: [
        item.title,
        item.description,
        item.slug,
        item.track,
        ...item.tags,
      ].join(" "),
    });
  }

  for (const item of getAllAnmeldelser()) {
    candidates.push({
      title: item.title,
      href: `/anmeldelser/${item.slug}`,
      type: "anmeldelser",
      fields: {
        title: item.title,
        slug: item.slug,
        tags: item.tags,
        description: item.description,
        extras: [item.productName, item.series],
      },
      haystack: [
        item.title,
        item.description,
        item.slug,
        item.productName,
        item.series,
        ...item.tags,
      ].join(" "),
    });
  }

  return candidates;
}

let candidatesCache: SearchSuggestionCandidate[] | null = null;

function getSuggestionCandidates(): SearchSuggestionCandidate[] {
  if (!candidatesCache) candidatesCache = collectSuggestionCandidates();
  return candidatesCache;
}

/** Top-forslag på tværs af opskrifter, guides, grej og anmeldelser. */
export function getSearchSuggestions(
  query: string,
  limit = SEARCH_SUGGESTION_LIMIT
): SearchSuggestion[] {
  return rankSearchSuggestions(getSuggestionCandidates(), query, limit);
}
