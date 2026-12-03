import fs from "fs";
import path from "path";
import matter from "gray-matter";
import {
  compareBySearchScore,
  scoreSearchFields,
  textMatchesQuery,
} from "./search-query";
import type { Recipe, RecipeFrontmatter, RecipeListItem } from "./types";

const contentDir = path.join(process.cwd(), "content/recipes");

export { LISTING_PAGE_SIZE, SEARCH_RECIPE_LIMIT } from "./listing";

/** Stripper ingredients/steps/faq m.m. — kun felter til kort/lister. */
export function toRecipeListItem(recipe: Recipe | RecipeFrontmatter): RecipeListItem {
  return {
    title: recipe.title,
    slug: recipe.slug,
    category: recipe.category,
    description: recipe.description,
    prepTime: recipe.prepTime,
    cookTime: recipe.cookTime,
    totalTime: recipe.totalTime,
    servings: recipe.servings,
    difficulty: recipe.difficulty,
    tags: recipe.tags,
    image: recipe.image,
    imageAlt: recipe.imageAlt,
    publishedAt: recipe.publishedAt,
    ...(recipe.featured !== undefined ? { featured: recipe.featured } : {}),
  };
}

function parseRecipeFile(filePath: string): Recipe {
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  const frontmatter = data as RecipeFrontmatter;

  return {
    ...frontmatter,
    content: content.trim(),
  };
}

function getRecipeFiles(): string[] {
  if (!fs.existsSync(contentDir)) return [];

  const files: string[] = [];

  for (const category of fs.readdirSync(contentDir)) {
    const categoryPath = path.join(contentDir, category);
    if (!fs.statSync(categoryPath).isDirectory()) continue;

    for (const file of fs.readdirSync(categoryPath)) {
      if (file.endsWith(".mdx")) {
        files.push(path.join(categoryPath, file));
      }
    }
  }

  return files;
}

function compareByPublishedAt(a: Recipe, b: Recipe): number {
  const byDate =
    new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
  if (byDate !== 0) return byDate;
  return a.slug.localeCompare(b.slug);
}

let recipesCache: Recipe[] | null = null;

export function getAllRecipes(): Recipe[] {
  if (recipesCache) return recipesCache;
  recipesCache = getRecipeFiles().map(parseRecipeFile).sort(compareByPublishedAt);
  return recipesCache;
}

export function getRecipesByCategory(category: string): Recipe[] {
  return getAllRecipes().filter((r) => r.category === category);
}

/** Udvalgte opskrifter til forsiden (`featured: true`), nyeste først. */
export function getFeaturedRecipes(limit = 12, category?: string): Recipe[] {
  const pool = category ? getRecipesByCategory(category) : getAllRecipes();
  return pool.filter((r) => r.featured).slice(0, limit);
}

export function getRecipe(category: string, slug: string): Recipe | undefined {
  return getAllRecipes().find(
    (r) => r.category === category && r.slug === slug
  );
}

export function getRelatedRecipes(recipe: Recipe, limit = 3): Recipe[] {
  return getAllRecipes()
    .filter(
      (r) =>
        r.category === recipe.category &&
        r.slug !== recipe.slug
    )
    .slice(0, limit);
}

export function getAllCategoriesFromRecipes(): string[] {
  const cats = new Set(getAllRecipes().map((r) => r.category));
  return Array.from(cats);
}

export function getAllRecipeParams(): { category: string; slug: string }[] {
  return getAllRecipes().map((r) => ({
    category: r.category,
    slug: r.slug,
  }));
}

function recipeSearchFields(r: Recipe) {
  return {
    title: r.title,
    slug: r.slug,
    tags: r.tags,
    description: r.description,
    ingredients: r.ingredients,
    extras: [r.category, r.outro ?? ""],
  };
}

export function searchRecipes(query: string): Recipe[] {
  const q = query.trim();
  if (!q) return getAllRecipes();

  return getAllRecipes()
    .filter((r) => {
      const haystack = [
        r.title,
        r.description,
        r.category,
        r.slug,
        ...r.tags,
        ...r.ingredients,
        r.outro ?? "",
      ].join(" ");

      return textMatchesQuery(haystack, q);
    })
    .sort((a, b) =>
      compareBySearchScore(
        scoreSearchFields(recipeSearchFields(a), q),
        scoreSearchFields(recipeSearchFields(b), q),
        compareByPublishedAt(a, b)
      )
    );
}
