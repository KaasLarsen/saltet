import { textMatchesQuery } from "./search-query";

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

export function filterAnmeldelser(
  items: AnmeldelseListItem[],
  filters: AnmeldelseFilterValues
): AnmeldelseListItem[] {
  return items.filter((item) => {
    if (filters.serie && item.series !== filters.serie) return false;
    if (filters.q && !anmeldelseMatchesQuery(item, filters.q)) return false;
    return true;
  });
}

export function hasActiveAnmeldelseFilters(
  filters: AnmeldelseFilterValues
): boolean {
  return Boolean(filters.serie || filters.q?.trim());
}
