import { Fragment } from "react";
import { AdSenseInFeed } from "@/components/AdSenseUnit";
import { RecipeCard } from "@/components/RecipeCard";
import { LISTING_IN_FEED_AFTER } from "@/lib/listing";
import type { RecipeListItem } from "@/lib/types";

interface RecipeGridWithAdsProps {
  recipes: RecipeListItem[];
  className?: string;
}

export function RecipeGridWithAds({
  recipes,
  className = "grid gap-10 text-left sm:grid-cols-2 lg:grid-cols-3",
}: RecipeGridWithAdsProps) {
  return (
    <div className={className}>
      {recipes.map((recipe, index) => (
        <Fragment key={`${recipe.category}-${recipe.slug}`}>
          <RecipeCard recipe={recipe} />
          {index + 1 === LISTING_IN_FEED_AFTER &&
          recipes.length > LISTING_IN_FEED_AFTER ? (
            <AdSenseInFeed />
          ) : null}
        </Fragment>
      ))}
    </div>
  );
}
