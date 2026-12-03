import {
  grejBelongsToCategory,
  isGrejCategory,
  type GrejCategoryNavSlug,
} from "./grej-categories";
import {
  compareBySearchScore,
  scoreSearchFields,
  textMatchesQuery,
} from "./search-query";
import type { GrejTrack } from "./types";

export const GREJ_TRACKS: { slug: GrejTrack; label: string }[] = [
  { slug: "test", label: "Test & anmeldelser" },
  { slug: "koebsguide", label: "Købsguider" },
  { slug: "vedligeholdelse", label: "Vedligeholdelse & setup" },
];

export interface GrejListItem {
  title: string;
  slug: string;
  description: string;
  tags: string[];
  track: GrejTrack;
  image: string;
  imageAlt: string;
}

export interface GrejFilterValues {
  spor?: GrejTrack;
  kategori?: GrejCategoryNavSlug;
  q?: string;
}

export function grejMatchesQuery(item: GrejListItem, query: string): boolean {
  const haystack = [
    item.title,
    item.description,
    item.slug,
    item.track,
    ...item.tags,
  ].join(" ");

  return textMatchesQuery(haystack, query);
}

export function scoreGrejMatch(item: GrejListItem, query: string): number {
  return scoreSearchFields(
    {
      title: item.title,
      slug: item.slug,
      tags: item.tags,
      description: item.description,
      extras: [item.track],
    },
    query
  );
}

export function filterGrej(
  items: GrejListItem[],
  filters: GrejFilterValues
): GrejListItem[] {
  const filtered = items.filter((item) => {
    if (filters.q && !grejMatchesQuery(item, filters.q)) return false;
    if (filters.spor && item.track !== filters.spor) return false;
    if (
      filters.kategori &&
      !grejBelongsToCategory(item.slug, filters.kategori)
    ) {
      return false;
    }
    return true;
  });

  const q = filters.q?.trim();
  if (!q) return filtered;

  return [...filtered].sort((a, b) =>
    compareBySearchScore(
      scoreGrejMatch(a, q),
      scoreGrejMatch(b, q),
      a.title.localeCompare(b.title, "da")
    )
  );
}

export function hasActiveGrejFilters(filters: GrejFilterValues): boolean {
  return (
    Boolean(filters.spor) ||
    Boolean(filters.kategori) ||
    Boolean(filters.q?.trim())
  );
}

export function isGrejTrack(value: string | undefined): value is GrejTrack {
  return (
    value === "test" || value === "koebsguide" || value === "vedligeholdelse"
  );
}

export { isGrejCategory };
