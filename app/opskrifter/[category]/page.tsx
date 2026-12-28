import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdSenseDisplay } from "@/components/AdSenseUnit";
import { CategoryFilters } from "@/components/CategoryFilters";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { getCategory } from "@/lib/categories";
import { MIN_RECIPES_FOR_FILTERS } from "@/lib/recipe-filters";
import { getRecipesByCategory, toRecipeListItem } from "@/lib/recipes";
import { buildCategoryMetadata } from "@/lib/seo";

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  const { getAllCategorySlugs } = await import("@/lib/categories");
  return getAllCategorySlugs().map((slug) => ({ category: slug }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { category: categorySlug } = await params;
  const category = getCategory(categorySlug);
  if (!category) return {};

  return buildCategoryMetadata(
    category.slug,
    category.headline,
    category.description
  );
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category: categorySlug } = await params;
  const category = getCategory(categorySlug);
  if (!category) notFound();

  const recipes = getRecipesByCategory(categorySlug).map(toRecipeListItem);
  const showFilters = recipes.length >= MIN_RECIPES_FOR_FILTERS;

  return (
    <div data-no-auto-ads="before" className="mx-auto max-w-5xl px-5 py-12 text-center md:px-8 md:py-16">
      <div
        id="adsense-listing-header"
        className="google-anno-skip"
        data-no-auto-ads="before|inside"
      >
        <div className="flex justify-center">
          <Breadcrumbs
            items={[
              { label: "Forside", href: "/" },
              { label: "Opskrifter", href: "/opskrifter" },
              { label: category.name },
            ]}
          />
      </div>
      <h1 className="break-words font-serif text-3xl uppercase tracking-wide text-bone sm:text-4xl md:text-5xl">
        {category.headline}
      </h1>
      <p className="mx-auto mt-4 max-w-xl leading-relaxed text-bone/55">
        {category.description}
      </p>
      </div>

      <AdSenseDisplay />

      <CategoryFilters recipes={recipes} showFilters={showFilters} />
    </div>
  );
}
