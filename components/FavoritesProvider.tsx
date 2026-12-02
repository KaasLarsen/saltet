"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  FAVORITES_EVENT,
  favoriteKey,
  isFavorite as hasFavorite,
  readFavorites,
  toggleFavorite as toggleInList,
  writeFavorites,
  type FavoriteRecipe,
  type FavoriteRecipeInput,
} from "@/lib/favorites";

type FavoritesContextValue = {
  favorites: FavoriteRecipe[];
  count: number;
  hydrated: boolean;
  isFavorite: (category: string, slug: string) => boolean;
  toggle: (recipe: FavoriteRecipeInput) => void;
};

const FavoritesContext = createContext<FavoritesContextValue | null>(null);
const EMPTY_FAVORITES: FavoriteRecipe[] = [];

function subscribe(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(FAVORITES_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(FAVORITES_EVENT, onStoreChange);
  };
}

function getClientSnapshot() {
  return readFavorites();
}

function getServerSnapshot() {
  return EMPTY_FAVORITES;
}

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const favorites = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  );
  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const isFavorite = useCallback(
    (category: string, slug: string) =>
      hasFavorite(favorites, favoriteKey(category, slug)),
    [favorites]
  );

  const toggle = useCallback(
    (recipe: FavoriteRecipeInput) => {
      writeFavorites(toggleInList(favorites, recipe));
    },
    [favorites]
  );

  const value = useMemo(
    () => ({
      favorites,
      count: favorites.length,
      hydrated,
      isFavorite,
      toggle,
    }),
    [favorites, hydrated, isFavorite, toggle]
  );

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites(): FavoritesContextValue {
  const ctx = useContext(FavoritesContext);
  if (!ctx) {
    throw new Error("useFavorites skal bruges inden for FavoritesProvider");
  }
  return ctx;
}
