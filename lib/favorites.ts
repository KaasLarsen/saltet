import { recipeRatingKey } from "@/lib/recipe-ratings/format";
import type { Difficulty, RecipeListItem } from "@/lib/types";

export const FAVORITES_STORAGE_KEY = "saltet:favorites";
export const FAVORITES_EVENT = "saltet:favorites-change";

export type FavoriteRecipe = {
  key: string;
  category: string;
  slug: string;
  title: string;
  image: string;
  imageAlt: string;
  difficulty: Difficulty;
  totalTime: string;
  description: string;
  savedAt: string;
};

export type FavoriteRecipeInput = Pick<
  RecipeListItem,
  | "category"
  | "slug"
  | "title"
  | "image"
  | "imageAlt"
  | "difficulty"
  | "totalTime"
  | "description"
>;

let cachedRaw: string | null = null;
let cachedFavorites: FavoriteRecipe[] = [];

export function favoriteKey(category: string, slug: string): string {
  return recipeRatingKey(category, slug);
}

export function toFavoriteRecipe(
  recipe: FavoriteRecipeInput,
  savedAt = new Date().toISOString()
): FavoriteRecipe {
  return {
    key: favoriteKey(recipe.category, recipe.slug),
    category: recipe.category,
    slug: recipe.slug,
    title: recipe.title,
    image: recipe.image,
    imageAlt: recipe.imageAlt,
    difficulty: recipe.difficulty,
    totalTime: recipe.totalTime,
    description: recipe.description,
    savedAt,
  };
}

export function favoriteToListItem(fav: FavoriteRecipe): RecipeListItem {
  return {
    title: fav.title,
    slug: fav.slug,
    category: fav.category,
    description: fav.description,
    prepTime: "",
    cookTime: "",
    totalTime: fav.totalTime,
    servings: 0,
    difficulty: fav.difficulty,
    tags: [],
    image: fav.image,
    imageAlt: fav.imageAlt,
    publishedAt: fav.savedAt,
  };
}

function isFavoriteRecipe(value: unknown): value is FavoriteRecipe {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.key === "string" &&
    typeof item.category === "string" &&
    typeof item.slug === "string" &&
    typeof item.title === "string" &&
    typeof item.image === "string" &&
    typeof item.imageAlt === "string" &&
    (item.difficulty === "nem" ||
      item.difficulty === "mellem" ||
      item.difficulty === "svær") &&
    typeof item.totalTime === "string" &&
    typeof item.description === "string" &&
    typeof item.savedAt === "string"
  );
}

function parseFavorites(raw: string | null): FavoriteRecipe[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isFavoriteRecipe);
  } catch {
    return [];
  }
}

export function readFavorites(): FavoriteRecipe[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (raw === cachedRaw) return cachedFavorites;
    cachedRaw = raw;
    cachedFavorites = parseFavorites(raw);
    return cachedFavorites;
  } catch {
    return [];
  }
}

export function writeFavorites(items: FavoriteRecipe[]): void {
  if (typeof window === "undefined") return;
  try {
    const raw = JSON.stringify(items);
    window.localStorage.setItem(FAVORITES_STORAGE_KEY, raw);
    cachedRaw = raw;
    cachedFavorites = items;
    window.dispatchEvent(new Event(FAVORITES_EVENT));
  } catch {
    /* Privat tilstand / fuld lager — ignorer. */
  }
}

export function isFavorite(
  favorites: FavoriteRecipe[],
  key: string
): boolean {
  return favorites.some((item) => item.key === key);
}

export function toggleFavorite(
  favorites: FavoriteRecipe[],
  recipe: FavoriteRecipeInput
): FavoriteRecipe[] {
  const key = favoriteKey(recipe.category, recipe.slug);
  if (isFavorite(favorites, key)) {
    return favorites.filter((item) => item.key !== key);
  }
  return [toFavoriteRecipe(recipe), ...favorites];
}

export function removeFavorite(
  favorites: FavoriteRecipe[],
  key: string
): FavoriteRecipe[] {
  return favorites.filter((item) => item.key !== key);
}

/**
 * Flest favoritter pr. kategori; ved tie vælg den med senest `savedAt`.
 */
export function getDominantFavoriteCategory(
  favorites: FavoriteRecipe[]
): string | undefined {
  if (favorites.length === 0) return undefined;

  const counts = new Map<string, number>();
  const latestSavedAt = new Map<string, string>();

  for (const fav of favorites) {
    counts.set(fav.category, (counts.get(fav.category) ?? 0) + 1);
    const prev = latestSavedAt.get(fav.category);
    if (!prev || fav.savedAt > prev) {
      latestSavedAt.set(fav.category, fav.savedAt);
    }
  }

  let bestCategory: string | undefined;
  let bestCount = -1;
  let bestSavedAt = "";

  for (const [category, count] of counts) {
    const savedAt = latestSavedAt.get(category) ?? "";
    if (
      count > bestCount ||
      (count === bestCount && savedAt > bestSavedAt)
    ) {
      bestCategory = category;
      bestCount = count;
      bestSavedAt = savedAt;
    }
  }

  return bestCategory;
}
