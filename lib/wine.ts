import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { Recipe, WinePairing, WinePairingFrontmatter } from "./types";
import { getRecipe } from "./recipes";
import { matchWineFromList } from "./wine-match";
import { WINE_NAV } from "./wine-nav";

const contentDir = path.join(process.cwd(), "content/vin");

function navRank(slug: string): number {
  const index = WINE_NAV.findIndex((item) => item.slug === slug);
  return index === -1 ? WINE_NAV.length : index;
}

function parseWineMeta(filePath: string): WinePairing {
  const raw = fs.readFileSync(filePath, "utf-8");
  const close = raw.indexOf("\n---", 4);
  const yaml = close === -1 ? raw : raw.slice(0, close + 4);
  const { data } = matter(`${yaml}\n`);
  const frontmatter = data as WinePairingFrontmatter;

  return {
    ...frontmatter,
    aliases: frontmatter.aliases ?? [],
    picks: frontmatter.picks ?? [],
    relatedRecipes: frontmatter.relatedRecipes ?? [],
    relatedGuides: frontmatter.relatedGuides ?? [],
    faq: frontmatter.faq ?? [],
    content: "",
  };
}

function parseWineFile(filePath: string): WinePairing {
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  const frontmatter = data as WinePairingFrontmatter;

  return {
    ...frontmatter,
    aliases: frontmatter.aliases ?? [],
    picks: frontmatter.picks ?? [],
    relatedRecipes: frontmatter.relatedRecipes ?? [],
    relatedGuides: frontmatter.relatedGuides ?? [],
    faq: frontmatter.faq ?? [],
    content: content.trim(),
  };
}

let wineCache: WinePairing[] | null = null;

export function getAllWinePairings(): WinePairing[] {
  if (wineCache) return wineCache;
  if (!fs.existsSync(contentDir)) {
    wineCache = [];
    return wineCache;
  }

  wineCache = fs
    .readdirSync(contentDir)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => parseWineMeta(path.join(contentDir, file)))
    .sort((a, b) => navRank(a.slug) - navRank(b.slug));
  return wineCache;
}

export function getWinePairing(slug: string): WinePairing | undefined {
  const filePath = path.join(contentDir, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return undefined;
  return parseWineFile(filePath);
}

export function getAllWineSlugs(): string[] {
  return getAllWinePairings().map((pairing) => pairing.slug);
}

export function matchWinePairing(query: string): WinePairing | null {
  return matchWineFromList(query, getAllWinePairings(), navRank);
}

export function getRelatedWineRecipes(pairing: WinePairing): Recipe[] {
  return pairing.relatedRecipes
    .map((ref) => {
      const [category, slug] = ref.split("/");
      if (!category || !slug) return undefined;
      return getRecipe(category, slug);
    })
    .filter((recipe): recipe is Recipe => Boolean(recipe));
}
