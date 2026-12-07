import type { SearchType } from "@/lib/search-types";

export const SEARCH_SUGGESTION_LIMIT = 3;
export const SEARCH_SUGGESTION_MIN_CHARS = 2;

export type SearchSuggestion = {
  title: string;
  href: string;
  type: SearchType;
};

export const SEARCH_SUGGESTION_TYPE_LABELS: Record<SearchType, string> = {
  opskrifter: "Opskrift",
  guides: "Guide",
  grej: "Grej",
  anmeldelser: "Anmeldelse",
};
