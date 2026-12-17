import {
  collapseSearchDigraphs,
  normalizeSearchText,
} from "./search-query";

/** Under denne score er søgningen for løs («steg», «vin») og skal ikke matche. */
export const WINE_MATCH_MIN_SCORE = 140;

export interface WineMatchFields {
  slug: string;
  dish: string;
  aliases: readonly string[];
}

function hasWord(hay: string, needle: string): boolean {
  if (needle.length < 3) return false;
  return ` ${hay} `.includes(` ${needle} `);
}

function termScore(query: string, needle: string): number {
  const q = normalizeSearchText(query).trim();
  const n = normalizeSearchText(needle).trim();
  if (!q || !n) return 0;

  const qCollapsed = collapseSearchDigraphs(q);
  const nCollapsed = collapseSearchDigraphs(n);

  if (q === n || qCollapsed === nCollapsed) return 300 + n.length;
  if (hasWord(q, n) || hasWord(qCollapsed, nCollapsed)) return 200 + n.length;
  // Fem tegn, så «steg» ikke rammer «stegt flæsk». «flæsk» er længere og
  // må stadig være præfiks af «flæskesteg».
  if (q.length >= 5 && (n.startsWith(q) || nCollapsed.startsWith(qCollapsed))) {
    return 180;
  }
  if (q.length >= 4 && (n.includes(q) || nCollapsed.includes(qCollapsed))) {
    return 120 + q.length;
  }
  return 0;
}

export function scoreWineMatch(
  query: string,
  pairing: WineMatchFields
): number {
  const slug = normalizeSearchText(pairing.slug).trim();
  const dish = normalizeSearchText(pairing.dish).trim();
  // Sluggen «moerbrad» er ø→oe for «mørbrad», og «culotte» er halen af
  // «skinkeculotte». De ord alene skal ikke matche: de er også hale af
  // oksemørbrad og kalveculotte. Retten hedder det fulde navn.
  const slugIsDishTail = slug.length > 0 && slug !== dish && dish.endsWith(slug);
  const needles = [
    ...(slugIsDishTail ? [] : [pairing.slug]),
    pairing.dish,
    ...pairing.aliases,
  ];
  let best = 0;
  for (const needle of needles) {
    const score = termScore(query, needle);
    if (score > best) best = score;
  }
  return best;
}

export function matchWineFromList<T extends WineMatchFields>(
  query: string,
  pairings: readonly T[],
  navRank: (slug: string) => number = () => 0
): T | null {
  const q = query.trim();
  if (!q) return null;

  let best: T | null = null;
  let bestScore = 0;

  for (const pairing of pairings) {
    const score = scoreWineMatch(q, pairing);
    if (score < WINE_MATCH_MIN_SCORE) continue;
    if (
      !best ||
      score > bestScore ||
      (score === bestScore && navRank(pairing.slug) < navRank(best.slug))
    ) {
      best = pairing;
      bestScore = score;
    }
  }

  return best;
}
