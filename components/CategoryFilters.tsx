"use client";

import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { PaginatedRecipeGrid } from "@/components/PaginatedRecipeGrid";
import { difficultyLabel } from "@/lib/format";
import {
  TIME_FILTERS,
  filterRecipes,
  getAvailableDifficulties,
  getAvailableHolidays,
  getAvailableMethods,
  getAvailableSeasons,
  getTopTagsForRecipes,
  hasActiveFilters,
  parseDifficultyFilter,
  parseHolidayFilter,
  parseMetodeFilter,
  parseSeasonFilter,
  parseTimeFilter,
  type CategoryFilterValues,
  type TimeFilter,
} from "@/lib/recipe-filters";
import {
  filterSmoothieFinderRecipes,
  hasActiveSmoothieFinder,
  parseSmoothieFinder,
  serializeSmoothieFinder,
  SMOOTHIE_FINDER_QUESTIONS,
  type SmoothieFinderRecipe,
  type SmoothieFinderValues,
} from "@/lib/smoothie-finder";
import type { Difficulty, RecipeListItem } from "@/lib/types";

type CategoryFilterRecipe = RecipeListItem &
  Pick<SmoothieFinderRecipe, "ingredients">;

interface CategoryFiltersProps {
  recipes: CategoryFilterRecipe[];
  showFilters?: boolean;
  searchPlaceholder?: string;
  enableSmoothieFinder?: boolean;
}

function chipClass(active: boolean): string {
  return `rounded-lg border-2 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] transition-colors ${
    active
      ? "border-herb bg-herb text-iron"
      : "border-bone/25 text-bone/55 hover:border-herb hover:text-herb"
  }`;
}

function FilterGroup({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <span className="mr-1 text-[10px] uppercase tracking-[0.16em] text-bone/35">
        {label}
      </span>
      {children}
    </div>
  );
}

function readFiltersFromLocation(
  enableSmoothieFinder: boolean
): CategoryFilterValues {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  return {
    tid: parseTimeFilter(params.get("tid") ?? undefined),
    svar: parseDifficultyFilter(params.get("svar") ?? undefined),
    emne: enableSmoothieFinder ? undefined : (params.get("emne") ?? undefined),
    hoejtid: parseHolidayFilter(params.get("hoejtid") ?? undefined),
    saeson: parseSeasonFilter(params.get("saeson") ?? undefined),
    metode: parseMetodeFilter(params.get("metode") ?? undefined),
    q: params.get("q") ?? undefined,
  };
}

function readFinderFromLocation(
  enableSmoothieFinder: boolean
): SmoothieFinderValues {
  if (!enableSmoothieFinder || typeof window === "undefined") return {};
  return parseSmoothieFinder(window.location.search);
}

function writeFilterParams(
  filters: CategoryFilterValues,
  finder: SmoothieFinderValues,
  enableSmoothieFinder: boolean
): URLSearchParams {
  const params = new URLSearchParams();
  if (filters.tid != null) params.set("tid", String(filters.tid));
  if (filters.svar) params.set("svar", filters.svar);
  if (!enableSmoothieFinder && filters.emne) params.set("emne", filters.emne);
  if (filters.hoejtid) params.set("hoejtid", filters.hoejtid);
  if (filters.saeson) params.set("saeson", filters.saeson);
  if (filters.metode) params.set("metode", filters.metode);
  if (filters.q?.trim()) params.set("q", filters.q.trim());
  if (enableSmoothieFinder) {
    serializeSmoothieFinder(finder).forEach((value, key) => {
      params.set(key, value);
    });
  }
  return params;
}

function compactFinder(values: SmoothieFinderValues): SmoothieFinderValues {
  const next: SmoothieFinderValues = {};
  if (values.i) next.i = values.i;
  if (values.smag) next.smag = values.smag;
  if (values.glas) next.glas = values.glas;
  return next;
}

function LoopIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="11" cy="11" r="6.5" />
      <path d="M16 16 L21 21" />
    </svg>
  );
}

export function CategoryFilters({
  recipes,
  showFilters = true,
  searchPlaceholder = "Søg i kategorien…",
  enableSmoothieFinder = false,
}: CategoryFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchId = useId();
  const searchRef = useRef<HTMLInputElement>(null);
  const searchWrapRef = useRef<HTMLDivElement>(null);
  const [filters, setFilters] = useState<CategoryFilterValues>({});
  const [finder, setFinder] = useState<SmoothieFinderValues>({});
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const next = readFiltersFromLocation(enableSmoothieFinder);
    setFilters(next);
    setFinder(readFinderFromLocation(enableSmoothieFinder));
    if (next.q?.trim()) setSearchOpen(true);
  }, [enableSmoothieFinder]);

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    if (!searchOpen) return;

    function onPointerDown(e: MouseEvent) {
      const el = searchWrapRef.current;
      if (el && !el.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    }

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setSearchOpen(false);
    }

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [searchOpen]);

  const difficulties = useMemo(
    () => getAvailableDifficulties(recipes),
    [recipes]
  );
  const holidays = useMemo(() => getAvailableHolidays(recipes), [recipes]);
  const seasons = useMemo(() => getAvailableSeasons(recipes), [recipes]);
  const methods = useMemo(() => getAvailableMethods(recipes), [recipes]);
  const topTags = useMemo(() => getTopTagsForRecipes(recipes), [recipes]);
  const filtered = useMemo(() => {
    const matched = filterRecipes(recipes, filters);
    if (!enableSmoothieFinder) return matched;
    return filterSmoothieFinderRecipes(matched, finder);
  }, [recipes, filters, finder, enableSmoothieFinder]);
  const active =
    hasActiveFilters(filters) ||
    (enableSmoothieFinder && hasActiveSmoothieFinder(finder));

  const replaceUrl = useCallback(
    (nextFilters: CategoryFilterValues, nextFinder: SmoothieFinderValues) => {
      const qs = writeFilterParams(
        nextFilters,
        nextFinder,
        enableSmoothieFinder
      ).toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [enableSmoothieFinder, pathname, router]
  );

  const updateFilters = useCallback(
    (patch: Partial<CategoryFilterValues> & { clear?: boolean }) => {
      setFilters((current) => {
        const next: CategoryFilterValues = patch.clear
          ? {}
          : {
              ...current,
              ...patch,
            };
        const nextFinder = patch.clear ? {} : finder;
        if (patch.clear) setFinder({});
        replaceUrl(next, nextFinder);
        return next;
      });
    },
    [finder, replaceUrl]
  );

  const updateFinder = useCallback(
    (patch: Partial<SmoothieFinderValues>) => {
      if (!enableSmoothieFinder) return;
      setFinder((current) => {
        const next = compactFinder({ ...current, ...patch });
        replaceUrl(filters, next);
        return next;
      });
    },
    [enableSmoothieFinder, filters, replaceUrl]
  );

  function clearAll() {
    setSearchOpen(false);
    updateFilters({ clear: true });
  }

  const queryActive = Boolean(filters.q?.trim());

  return (
    <div className="mt-10">
      {showFilters ? (
        <div className="flex flex-col items-center gap-4">
        {enableSmoothieFinder
          ? SMOOTHIE_FINDER_QUESTIONS.map((question) => {
              const selected = finder[question.param];
              return (
                <FilterGroup key={question.param} label={question.label}>
                  <button
                    type="button"
                    className={chipClass(selected == null)}
                    onClick={() =>
                      updateFinder({ [question.param]: undefined })
                    }
                    aria-pressed={selected == null}
                  >
                    {question.allLabel}
                  </button>
                  {question.options.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      className={chipClass(selected === option.value)}
                      onClick={() =>
                        updateFinder({
                          [question.param]:
                            selected === option.value
                              ? undefined
                              : option.value,
                        })
                      }
                      aria-pressed={selected === option.value}
                    >
                      {option.label}
                    </button>
                  ))}
                </FilterGroup>
              );
            })
          : null}

        <FilterGroup label="Tid">
          <button
            type="button"
            className={chipClass(filters.tid == null)}
            onClick={() => updateFilters({ tid: undefined })}
            aria-pressed={filters.tid == null}
          >
            Alle
          </button>
          {TIME_FILTERS.map((minutes) => (
            <button
              key={minutes}
              type="button"
              className={chipClass(filters.tid === minutes)}
              onClick={() =>
                updateFilters({
                  tid:
                    filters.tid === minutes
                      ? undefined
                      : (minutes as TimeFilter),
                })
              }
              aria-pressed={filters.tid === minutes}
            >
              Under {minutes} min
            </button>
          ))}
        </FilterGroup>

        {difficulties.length > 1 ? (
          <FilterGroup label="Sværhedsgrad">
            <button
              type="button"
              className={chipClass(filters.svar == null)}
              onClick={() => updateFilters({ svar: undefined })}
              aria-pressed={filters.svar == null}
            >
              Alle
            </button>
            {difficulties.map((difficulty) => (
              <button
                key={difficulty}
                type="button"
                className={chipClass(filters.svar === difficulty)}
                onClick={() =>
                  updateFilters({
                    svar:
                      filters.svar === difficulty
                        ? undefined
                        : (difficulty as Difficulty),
                  })
                }
                aria-pressed={filters.svar === difficulty}
              >
                {difficultyLabel(difficulty)}
              </button>
            ))}
          </FilterGroup>
        ) : null}

        {holidays.length > 0 ? (
          <FilterGroup label="Højtid">
            <button
              type="button"
              className={chipClass(!filters.hoejtid)}
              onClick={() => updateFilters({ hoejtid: undefined })}
              aria-pressed={!filters.hoejtid}
            >
              Alle
            </button>
            {holidays.map((holiday) => (
              <button
                key={holiday.slug}
                type="button"
                className={chipClass(filters.hoejtid === holiday.slug)}
                onClick={() =>
                  updateFilters({
                    hoejtid:
                      filters.hoejtid === holiday.slug
                        ? undefined
                        : holiday.slug,
                  })
                }
                aria-pressed={filters.hoejtid === holiday.slug}
              >
                {holiday.label}
              </button>
            ))}
          </FilterGroup>
        ) : null}

        {seasons.length > 0 ? (
          <FilterGroup label="Sæson">
            <button
              type="button"
              className={chipClass(!filters.saeson)}
              onClick={() => updateFilters({ saeson: undefined })}
              aria-pressed={!filters.saeson}
            >
              Alle
            </button>
            {seasons.map((season) => (
              <button
                key={season.slug}
                type="button"
                className={chipClass(filters.saeson === season.slug)}
                onClick={() =>
                  updateFilters({
                    saeson:
                      filters.saeson === season.slug
                        ? undefined
                        : season.slug,
                  })
                }
                aria-pressed={filters.saeson === season.slug}
              >
                {season.label}
              </button>
            ))}
          </FilterGroup>
        ) : null}

        {methods.length > 1 ? (
          <FilterGroup label="Metode">
            <button
              type="button"
              className={chipClass(!filters.metode)}
              onClick={() => updateFilters({ metode: undefined })}
              aria-pressed={!filters.metode}
            >
              Alle
            </button>
            {methods.map((method) => (
              <button
                key={method.slug}
                type="button"
                className={chipClass(filters.metode === method.slug)}
                onClick={() =>
                  updateFilters({
                    metode:
                      filters.metode === method.slug ? undefined : method.slug,
                  })
                }
                aria-pressed={filters.metode === method.slug}
              >
                {method.label}
              </button>
            ))}
          </FilterGroup>
        ) : null}

        {!enableSmoothieFinder && topTags.length > 0 ? (
          <FilterGroup label="Tag">
            <button
              type="button"
              className={chipClass(!filters.emne)}
              onClick={() => updateFilters({ emne: undefined })}
              aria-pressed={!filters.emne}
            >
              Alle
            </button>
            {topTags.map((tag) => (
              <button
                key={tag.slug}
                type="button"
                className={chipClass(filters.emne === tag.slug)}
                onClick={() =>
                  updateFilters({
                    emne: filters.emne === tag.slug ? undefined : tag.slug,
                  })
                }
                aria-pressed={filters.emne === tag.slug}
              >
                {tag.label}
              </button>
            ))}
          </FilterGroup>
        ) : null}
        </div>
      ) : null}

      <div className="relative mt-8 flex items-center justify-center gap-1">
        <p className="text-[12px] uppercase tracking-[0.14em] text-bone/40">
          {active
            ? `Viser ${filtered.length} af ${recipes.length}`
            : `${recipes.length} opskrifter`}
        </p>
        <div ref={searchWrapRef} className="relative">
          <button
            type="button"
            onClick={() => setSearchOpen((open) => !open)}
            className={`flex h-7 w-7 items-center justify-center rounded-md transition-colors ${
              searchOpen || queryActive
                ? "text-herb"
                : "text-bone/35 hover:text-bone"
            }`}
            aria-expanded={searchOpen}
            aria-controls={searchId}
            aria-label="Søg i listen"
          >
            <LoopIcon className="h-4 w-4" />
          </button>
          {searchOpen ? (
            <div className="absolute left-1/2 top-full z-20 mt-1 w-[min(18rem,calc(100vw-2.5rem))] -translate-x-1/2 overflow-hidden rounded-xl border-2 border-bone/25 bg-ash shadow-lg shadow-black/30">
              <label htmlFor={searchId} className="sr-only">
                Søg i listen
              </label>
              <input
                ref={searchRef}
                id={searchId}
                type="search"
                value={filters.q ?? ""}
                onChange={(e) =>
                  updateFilters({ q: e.target.value || undefined })
                }
                placeholder={searchPlaceholder}
                className="w-full bg-transparent px-3 py-2.5 text-sm text-bone outline-none placeholder:text-smoke"
                autoComplete="off"
              />
            </div>
          ) : null}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-12">
          <p className="text-bone/50">
            Ingen opskrifter matcher {filters.q?.trim() ? "søgningen" : "filtrene"}.
          </p>
          <button
            type="button"
            onClick={clearAll}
            className="mt-4 text-[12px] uppercase tracking-[0.14em] text-bone/55 transition-colors hover:text-bone"
          >
            Nulstil filtre
          </button>
        </div>
      ) : (
        <PaginatedRecipeGrid
          key={[
            filters.tid ?? "",
            filters.svar ?? "",
            filters.emne ?? "",
            filters.hoejtid ?? "",
            filters.saeson ?? "",
            filters.metode ?? "",
            filters.q ?? "",
            finder.i ?? "",
            finder.smag ?? "",
            finder.glas ?? "",
          ].join("|")}
          recipes={filtered}
        />
      )}
    </div>
  );
}
