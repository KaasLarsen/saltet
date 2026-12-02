"use client";

import Link from "next/link";
import { AffiliateCta } from "@/components/AffiliateCta";
import { useFavorites } from "@/components/FavoritesProvider";
import { PartnerBanner } from "@/components/PartnerBanner";
import { RecipeCard } from "@/components/RecipeCard";
import { getAffiliateOfferForRecipe } from "@/lib/affiliate";
import { getStaticCategoryName } from "@/lib/category-data";
import {
  favoriteToListItem,
  getDominantFavoriteCategory,
} from "@/lib/favorites";
import { betterfeastBanner } from "@/lib/partners";
import { PRICERUNNER_PRODUCTS } from "@/lib/pricerunner-products";
import { pricerunnerProductUrl, pricerunnerSearchUrl } from "@/lib/pricerunner";
import { getRecipePriceRunnerQuery } from "@/lib/recipe-pricerunner-defaults";

function FavoritesGrejBlock({ category }: { category: string }) {
  const categoryName = getStaticCategoryName(category);
  const eyebrow = `Grej til dine ${categoryName.toLowerCase()}-favoritter`;
  const offer = getAffiliateOfferForRecipe({ category });

  if (offer) {
    return <AffiliateCta offer={offer} eyebrow={eyebrow} className="mt-12 mb-0" />;
  }

  const query = getRecipePriceRunnerQuery(category);
  if (!query) return null;

  const mapped = PRICERUNNER_PRODUCTS[query];
  const heading = mapped?.label ?? query;
  const href =
    mapped?.productId && mapped.categoryId
      ? pricerunnerProductUrl(
          mapped.categoryId,
          mapped.productId,
          mapped.slugPath
        )
      : pricerunnerSearchUrl(query);

  return (
    <aside className="mt-12 overflow-hidden rounded-2xl border-2 border-bone/15 bg-ash/40">
      <div className="flex items-center justify-between gap-3 border-b border-bone/10 px-4 py-3">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-herb">
          {eyebrow}
        </p>
        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-bone/35">
          Annonce
        </p>
      </div>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer sponsored"
        className="block bg-bone px-5 py-4 text-sm font-semibold text-iron hover:bg-herb/15"
      >
        Sammenlign priser på {heading}
      </a>
    </aside>
  );
}

export function FavoritesPageClient() {
  const { favorites, hydrated } = useFavorites();

  if (!hydrated) {
    return (
      <p className="mt-10 text-center text-sm uppercase tracking-[0.14em] text-bone/40">
        Henter favoritter…
      </p>
    );
  }

  if (favorites.length === 0) {
    return (
      <div className="mt-12 text-center">
        <p className="text-bone/55">
          Du har ikke gemt nogen opskrifter endnu. Tryk på hjertet på et
          opskriftskort for at gemme det her.
        </p>
        <Link
          href="/opskrifter"
          className="mt-6 inline-flex rounded-xl border-2 border-herb bg-herb/15 px-5 py-2.5 text-sm font-bold uppercase tracking-[0.12em] text-herb transition-colors hover:bg-herb hover:text-iron"
        >
          Se opskrifter
        </Link>
      </div>
    );
  }

  const dominantCategory = getDominantFavoriteCategory(favorites);

  return (
    <div className="mt-10">
      <PartnerBanner banner={betterfeastBanner} layout="inline" />
      <p className="mb-6 mt-8 text-center text-[11px] font-semibold uppercase tracking-[0.14em] text-smoke">
        {favorites.length}{" "}
        {favorites.length === 1 ? "gemt opskrift" : "gemte opskrifter"}
      </p>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {favorites.map((fav) => (
          <RecipeCard key={fav.key} recipe={favoriteToListItem(fav)} />
        ))}
      </div>
      {dominantCategory ? (
        <FavoritesGrejBlock category={dominantCategory} />
      ) : null}
    </div>
  );
}
