import {
  getHolidayNav,
  recipeMatchesHoliday,
} from "./holiday-nav";
import { getAllRecipes } from "./recipes";
import { slugifyTag } from "./slug";
import type { Holiday, Recipe } from "./types";

export const holidays: Holiday[] = [
  {
    slug: "jul",
    name: "Jul",
    headline: "Jule opskrifter",
    description:
      "Flæskesteg, and, rødkål, brunede kartofler og risalamande — det danske julebord og julefrokosten.",
  },
  {
    slug: "nytaar",
    name: "Nytår",
    headline: "Nytårs opskrifter",
    description:
      "Festmad til nytårsaften — oksemørbrad, torsk, hummerbisque og de desserter der hører champagne til.",
  },
  {
    slug: "paaske",
    name: "Påske",
    headline: "Påske opskrifter",
    description:
      "Lam, sild og det salte påskebord — opskrifter til frokosten og den store middag.",
  },
  {
    slug: "sommerhoejtider",
    name: "Sommerhøjtider",
    headline: "Sankt Hans og Pinse",
    description:
      "Grill, koldskål, nye kartofler og det lette sommerbord til Pinse og Sankt Hans.",
  },
  {
    slug: "halloween",
    name: "Halloween",
    headline: "Halloween-opskrifter",
    description:
      "Græskar, snacks og festmad til 31. oktober — orange, stærkt og saltet, uden børneslik.",
  },
  {
    slug: "mortensaften",
    name: "Mortensaften",
    headline: "Mortensaften opskrifter",
    description:
      "Andesteg til Mortensaften den 10. november — sprødt skind, saftigt kød og klassisk tilbehør.",
  },
];

export function getHoliday(slug: string): Holiday | undefined {
  return holidays.find((h) => h.slug === slug);
}

export function getAllHolidaySlugs(): string[] {
  return holidays.map((h) => h.slug);
}

export function recipeMatchesHolidaySlug(
  recipe: Pick<Recipe, "tags">,
  holidaySlug: string
): boolean {
  const nav = getHolidayNav(holidaySlug);
  if (!nav) return false;
  return recipeMatchesHoliday(recipe.tags, nav, slugifyTag);
}

export function getRecipesByHoliday(slug: string): Recipe[] {
  return getAllRecipes().filter((recipe) =>
    recipeMatchesHolidaySlug(recipe, slug)
  );
}

/** Featured først, ellers nyeste — til forsiden. */
export function getHolidayRecipesForHome(
  slug: string,
  limit = 8
): Recipe[] {
  const matching = getRecipesByHoliday(slug);
  const featured = matching.filter((r) => r.featured);
  const pool = featured.length > 0 ? featured : matching;
  return [...pool]
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    )
    .slice(0, limit);
}

export function getHolidayCounts(): { holiday: Holiday; count: number }[] {
  const recipes = getAllRecipes();
  return holidays.map((holiday) => ({
    holiday,
    count: recipes.filter((recipe) =>
      recipeMatchesHolidaySlug(recipe, holiday.slug)
    ).length,
  }));
}
