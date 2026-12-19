import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RecipeCard } from "@/components/RecipeCard";
import {
  JANUARY_DESCRIPTION,
  JANUARY_GUIDES,
  JANUARY_HEADLINE,
  JANUARY_LANES,
  JANUARY_WEEK,
  pickRecipes,
} from "@/lib/january-campaign";
import { getRecipe, toRecipeListItem } from "@/lib/recipes";
import { absoluteUrl, siteConfig } from "@/lib/seo";

const PAGE_URL = absoluteUrl("/januar");

export const metadata: Metadata = {
  title: JANUARY_HEADLINE,
  description: JANUARY_DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: `${JANUARY_HEADLINE} | Saltet`,
    description: JANUARY_DESCRIPTION,
    url: PAGE_URL,
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    type: "website",
  },
};

function laneRecipes(refs: readonly string[]) {
  return pickRecipes(refs, (category, slug) => {
    const recipe = getRecipe(category, slug);
    return recipe ? toRecipeListItem(recipe) : undefined;
  });
}

function recipeHref(ref: string) {
  const recipe = pickRecipes([ref], (category, slug) => getRecipe(category, slug))[0];
  if (!recipe) return null;
  return {
    href: `/opskrifter/${recipe.category}/${recipe.slug}`,
    title: recipe.title,
  };
}

export default function JanuarPage() {
  const week = JANUARY_WEEK.flatMap((entry) => {
    const keto = recipeHref(entry.keto);
    const sund = recipeHref(entry.sund);
    if (!keto || !sund) return [];
    return [{ day: entry.day, keto, sund }];
  });

  return (
    <div className="mx-auto max-w-5xl px-5 py-12 md:px-8 md:py-16">
      <div className="flex justify-center">
        <Breadcrumbs
          items={[
            { label: "Forside", href: "/" },
            { label: "Januar" },
          ]}
        />
      </div>
      <div className="text-center">
        <p className="mb-3 inline-flex rotate-[-2deg] rounded-lg border-2 border-iron bg-herb px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-iron">
          Januar
        </p>
        <h1 className="font-serif text-4xl uppercase tracking-wide text-bone md:text-5xl">
          {JANUARY_HEADLINE}
        </h1>
        <p className="mx-auto mt-4 max-w-xl leading-relaxed text-bone/55">
          Alle vil spise anderledes i januar. Her er det samme køkken: skorpe,
          salt og mæthed, med færre tomme kalorier. Det er ikke en kur. Det er
          keto, protein og de lettere tallerkener, der allerede ligger på
          Saltet.
        </p>
      </div>

      {week.length > 0 ? (
        <section className="mx-auto mt-14 max-w-3xl" aria-labelledby="uge-heading">
          <div className="text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-herb">
              Syv dage
            </p>
            <h2
              id="uge-heading"
              className="mt-2 font-serif text-3xl uppercase tracking-wide text-bone"
            >
              Ugen uden app
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-bone/55">
              Én hovedret om dagen, i to spor. Morgen og frokost står i
              ugeplanen.
            </p>
            <Link
              href="/guides/januar-ugeplan"
              className="mt-4 inline-flex rounded-lg border-2 border-wood/60 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-wood transition-colors hover:bg-wood hover:text-bone"
            >
              Åbn ugeplanen
            </Link>
          </div>
          <ol className="mt-8 divide-y divide-bone/10 border-y border-bone/10 text-left">
            {week.map((entry) => (
              <li
                key={entry.day}
                className="grid gap-2 py-4 sm:grid-cols-[6.5rem_1fr_1fr] sm:items-baseline sm:gap-6"
              >
                <span className="font-serif uppercase tracking-wide text-bone">
                  {entry.day}
                </span>
                <Link
                  href={entry.keto.href}
                  className="text-sm leading-snug text-bone/80 transition-colors hover:text-herb"
                >
                  <span className="mb-1 block text-[10px] font-bold uppercase tracking-[0.14em] text-herb">
                    Keto
                  </span>
                  {entry.keto.title}
                </Link>
                <Link
                  href={entry.sund.href}
                  className="text-sm leading-snug text-bone/80 transition-colors hover:text-herb"
                >
                  <span className="mb-1 block text-[10px] font-bold uppercase tracking-[0.14em] text-wood">
                    Sund
                  </span>
                  {entry.sund.title}
                </Link>
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      <div className="mx-auto mt-10 grid max-w-5xl gap-3 sm:grid-cols-3">
        {JANUARY_GUIDES.map((guide) => (
          <Link
            key={guide.href}
            href={guide.href}
            className="group flex flex-col rounded-2xl border-2 border-bone/20 bg-ash/40 p-4 text-left transition-[border-color,transform] hover:-translate-y-0.5 hover:border-herb"
          >
            <span className="font-serif text-base uppercase tracking-wide text-bone group-hover:text-herb">
              {guide.title}
            </span>
            <span className="mt-2 text-sm leading-snug text-bone/55">
              {guide.hint}
            </span>
          </Link>
        ))}
      </div>

      {JANUARY_LANES.map((lane) => {
        const recipes = laneRecipes(lane.recipes);
        if (recipes.length === 0) return null;
        return (
          <section key={lane.id} className="mt-16" aria-labelledby={`${lane.id}-heading`}>
            <div className="mb-8 flex flex-col items-center gap-3 text-center">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-herb">
                {lane.eyebrow}
              </p>
              <h2
                id={`${lane.id}-heading`}
                className="font-serif text-3xl uppercase tracking-wide text-bone"
              >
                {lane.title}
              </h2>
              <p className="max-w-md text-sm leading-relaxed text-bone/55">{lane.lede}</p>
              <Link
                href={lane.href}
                className="rounded-lg border-2 border-wood/60 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-wood transition-colors hover:bg-wood hover:text-bone"
              >
                {lane.hrefLabel}
              </Link>
            </div>
            <div className="grid gap-10 text-left sm:grid-cols-2 lg:grid-cols-3">
              {recipes.map((recipe) => (
                <RecipeCard
                  key={`${lane.id}-${recipe.category}-${recipe.slug}`}
                  recipe={recipe}
                />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
