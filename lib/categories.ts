import { categories, getStaticCategoryName } from "./category-data";
import { getAllCategoriesFromRecipes } from "./recipes";
import type { Category } from "./types";

export { categories };

export function getCategory(slug: string): Category | undefined {
  const known = categories.find((c) => c.slug === slug);
  if (known) return known;

  // Fallback for kategorier der kun findes via content/recipes/
  if (getAllCategoriesFromRecipes().includes(slug)) {
    const name = slug.charAt(0).toUpperCase() + slug.slice(1);
    return {
      slug,
      name,
      description: `Opskrifter i kategorien ${name}.`,
      headline: `${name} opskrifter`,
    };
  }

  return undefined;
}

export function getCategoryName(slug: string): string {
  return getCategory(slug)?.name ?? getStaticCategoryName(slug);
}

export function getAllCategorySlugs(): string[] {
  const fromConfig = categories.map((c) => c.slug);
  const fromRecipes = getAllCategoriesFromRecipes();
  return Array.from(new Set([...fromConfig, ...fromRecipes])).sort();
}
