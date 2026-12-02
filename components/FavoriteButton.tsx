"use client";

import { useFavorites } from "@/components/FavoritesProvider";
import type { FavoriteRecipeInput } from "@/lib/favorites";

type FavoriteButtonProps = {
  recipe: FavoriteRecipeInput;
  className?: string;
  size?: "sm" | "md";
};

function HeartIcon({ filled, size }: { filled: boolean; size: "sm" | "md" }) {
  const dim = size === "sm" ? "h-4 w-4" : "h-5 w-5";
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`${dim} transition-colors ${
        filled ? "fill-herb text-herb" : "fill-bone/25 text-bone"
      }`}
    >
      <path
        d="M12 21.35 10.55 20.03C5.4 15.36 2 12.27 2 8.5 2 5.41 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.08C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.41 22 8.5c0 3.77-3.4 6.86-8.55 11.54L12 21.35z"
        stroke="currentColor"
        strokeWidth={filled ? 0 : 1.5}
      />
    </svg>
  );
}

export function FavoriteButton({
  recipe,
  className = "",
  size = "md",
}: FavoriteButtonProps) {
  const { hydrated, isFavorite, toggle } = useFavorites();
  const active = hydrated && isFavorite(recipe.category, recipe.slug);
  const label = active ? "Fjern fra favoritter" : "Gem opskrift";
  const buttonSize = size === "sm" ? "h-8 w-8" : "h-10 w-10";

  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={active}
      title={label}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        toggle(recipe);
      }}
      className={`inline-flex ${buttonSize} items-center justify-center rounded-lg border-2 border-iron bg-iron/80 text-bone shadow-[2px_2px_0_0_rgba(212,255,0,0.35)] backdrop-blur-sm transition-[transform,background-color,border-color] hover:border-herb hover:bg-iron hover:text-herb active:translate-x-px active:translate-y-px ${className}`}
    >
      <HeartIcon filled={active} size={size} />
    </button>
  );
}
