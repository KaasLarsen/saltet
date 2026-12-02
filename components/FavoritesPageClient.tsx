"use client";

import Link from "next/link";
import { useFavorites } from "@/components/FavoritesProvider";
import { RecipeCard } from "@/components/RecipeCard";
import { favoriteToListItem } from "@/lib/favorites";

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

  return (
    <div className="mt-10">
      <p className="mb-6 text-center text-[11px] font-semibold uppercase tracking-[0.14em] text-smoke">
        {favorites.length}{" "}
        {favorites.length === 1 ? "gemt opskrift" : "gemte opskrifter"}
      </p>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {favorites.map((fav) => (
          <RecipeCard key={fav.key} recipe={favoriteToListItem(fav)} />
        ))}
      </div>
    </div>
  );
}
