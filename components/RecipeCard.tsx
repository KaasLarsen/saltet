import Link from "next/link";
import { FavoriteButton } from "@/components/FavoriteButton";
import type { RecipeListItem } from "@/lib/types";
import { formatDuration, difficultyLabel } from "@/lib/format";

interface RecipeCardProps {
  recipe: RecipeListItem;
  priority?: boolean;
}

/**
 * Listing-kort bruger direkte /public-URLs (ingen /_next/image),
 * så crawl af grids ikke multiplicerer CDN-requests via image optimizer.
 */
export function RecipeCard({ recipe, priority = false }: RecipeCardProps) {
  const href = `/opskrifter/${recipe.category}/${recipe.slug}`;

  return (
    <article
      className="google-anno-skip min-w-0 text-center sm:text-left"
      data-no-auto-ads="inside"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border-2 border-bone/20 bg-ash shadow-[4px_4px_0_0_rgba(212,255,0,0.35)] transition-[transform,box-shadow,border-color] duration-300 has-[a:hover]:-translate-y-1 has-[a:hover]:border-herb has-[a:hover]:shadow-[6px_6px_0_0_rgba(212,255,0,0.7)]">
        <Link href={href} className="group absolute inset-0 block">
          {/* eslint-disable-next-line @next/next/no-img-element -- grid CDN budget: skip optimizer */}
          <img
            src={recipe.image}
            alt={recipe.imageAlt}
            width={800}
            height={600}
            decoding="async"
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-iron/50 via-transparent to-transparent" />
        </Link>
        <span className="pointer-events-none absolute left-3 top-3 z-[1] rounded-lg border-2 border-iron bg-herb px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-iron">
          {formatDuration(recipe.totalTime)}
        </span>
        <div className="absolute right-3 top-3 z-[1]">
          <FavoriteButton recipe={recipe} size="sm" />
        </div>
      </div>
      <Link href={href} className="group block pt-4">
        <div className="mb-2 flex items-center justify-center gap-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-smoke sm:justify-start">
          <span>{difficultyLabel(recipe.difficulty)}</span>
          <span className="text-wood">·</span>
          <span className="text-bone/40">{recipe.category}</span>
        </div>
        <h2 className="wrap-break-word font-serif text-xl uppercase leading-snug tracking-wide text-bone transition-colors group-hover:text-herb sm:text-2xl">
          {recipe.title}
        </h2>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-bone/55">
          {recipe.description}
        </p>
      </Link>
    </article>
  );
}
