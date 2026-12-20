import {
  compareBySearchScore,
  scoreSearchFields,
  textMatchesQuery,
} from "./search-query";

export interface AnmeldelseListItem {
  title: string;
  slug: string;
  description: string;
  series: string;
  productName: string;
  tags: string[];
  image: string;
  imageAlt: string;
  rating?: number;
  ratingCount?: number;
}

export interface AnmeldelseFilterValues {
  serie?: string;
  q?: string;
}

export const ANMELDELSE_SERIES = [
  { slug: "airfryer", label: "Airfryer" },
  { slug: "plancha", label: "Plancha" },
  { slug: "gasgrill", label: "Gasgrill" },
  { slug: "trykkoger", label: "Trykkoger" },
  { slug: "indbygningsovn", label: "Indbygningsovn" },
  { slug: "friture", label: "Friture" },
  { slug: "maelkeskummer", label: "Mælkeskummer" },
  { slug: "espressomaskine", label: "Espressomaskine" },
  { slug: "termometer", label: "Termometer" },
  { slug: "sous-vide", label: "Sous vide" },
  { slug: "pizzaovn", label: "Pizzaovn" },
  { slug: "roeremaskine", label: "Røremaskine" },
] as const;

export type AnmeldelseSeriesSlug = (typeof ANMELDELSE_SERIES)[number]["slug"];

export function isAnmeldelseSeries(
  value: string | undefined
): value is AnmeldelseSeriesSlug {
  return ANMELDELSE_SERIES.some((series) => series.slug === value);
}

export function anmeldelseMatchesQuery(
  item: AnmeldelseListItem,
  query: string
): boolean {
  const haystack = [
    item.title,
    item.description,
    item.slug,
    item.productName,
    item.series,
    ...item.tags,
  ].join(" ");

  return textMatchesQuery(haystack, query);
}

export function scoreAnmeldelseMatch(
  item: AnmeldelseListItem,
  query: string
): number {
  return scoreSearchFields(
    {
      title: item.title,
      slug: item.slug,
      tags: item.tags,
      description: item.description,
      extras: [item.productName, item.series],
    },
    query
  );
}

export function filterAnmeldelser(
  items: AnmeldelseListItem[],
  filters: AnmeldelseFilterValues
): AnmeldelseListItem[] {
  const filtered = items.filter((item) => {
    if (filters.serie && item.series !== filters.serie) return false;
    if (filters.q && !anmeldelseMatchesQuery(item, filters.q)) return false;
    return true;
  });

  const q = filters.q?.trim();
  if (!q) return filtered;

  return [...filtered].sort((a, b) =>
    compareBySearchScore(
      scoreAnmeldelseMatch(a, q),
      scoreAnmeldelseMatch(b, q),
      a.title.localeCompare(b.title, "da")
    )
  );
}

export function hasActiveAnmeldelseFilters(
  filters: AnmeldelseFilterValues
): boolean {
  return Boolean(filters.serie || filters.q?.trim());
}
