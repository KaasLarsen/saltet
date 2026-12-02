import assert from "node:assert/strict";
import { test } from "node:test";
import {
  favoriteKey,
  favoriteToListItem,
  isFavorite,
  removeFavorite,
  toFavoriteRecipe,
  toggleFavorite,
  type FavoriteRecipe,
} from "./favorites.ts";

const sample = {
  category: "airfryer",
  slug: "pommes",
  title: "Pommes",
  image: "/img.jpg",
  imageAlt: "Pommes",
  difficulty: "nem" as const,
  totalTime: "PT25M",
  description: "Sprøde pommes",
};

test("favoriteKey matcher rating-nøgle", () => {
  assert.equal(favoriteKey("airfryer", "pommes"), "airfryer/pommes");
});

test("toggleFavorite tilføjer og fjerner", () => {
  const added = toggleFavorite([], sample);
  assert.equal(added.length, 1);
  assert.equal(added[0]?.key, "airfryer/pommes");
  assert.equal(isFavorite(added, "airfryer/pommes"), true);

  const removed = toggleFavorite(added, sample);
  assert.deepEqual(removed, []);
});

test("removeFavorite fjerner på nøgle", () => {
  const list: FavoriteRecipe[] = [toFavoriteRecipe(sample, "2026-01-01")];
  assert.deepEqual(removeFavorite(list, "airfryer/pommes"), []);
  assert.equal(removeFavorite(list, "andet/key").length, 1);
});

test("favoriteToListItem bevarer kort-felter", () => {
  const fav = toFavoriteRecipe(sample, "2026-01-01");
  const item = favoriteToListItem(fav);
  assert.equal(item.title, "Pommes");
  assert.equal(item.category, "airfryer");
  assert.equal(item.slug, "pommes");
  assert.equal(item.totalTime, "PT25M");
});
