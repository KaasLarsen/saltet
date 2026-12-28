import { PRICERUNNER_PRODUCTS } from "@/lib/pricerunner-products";
import { pricerunnerProductUrl } from "@/lib/pricerunner";

export const DAILY_FIND_STORAGE_KEY = "saltet-daily-find";
export const DAILY_FIND_DELAY_MS = 2500;

export interface DailyFind {
  query: string;
  blurb: string;
  href?: string;
  hrefLabel?: string;
}

export interface ResolvedDailyFind extends DailyFind {
  label: string;
  productId: string;
  fallbackHref: string;
}

/**
 * Kurateret rotation til forsiden. Bøger og pander skifter,
 * så dagens fund ikke bliver den samme slags hver dag.
 * Queries skal findes i PRICERUNNER_PRODUCTS.
 */
export const DAILY_FINDS: readonly DailyFind[] = [
  {
    query: "Frøken Jensens Kogebog",
    blurb: "Klassikeren til hverdagsgryden — sammenlign prisen, før den ryger i kurven.",
  },
  {
    query: "Lodge støbejernspande",
    blurb: "Tung pande til skorpe og ovn. Se hvad den koster lige nu.",
    href: "/grej/bedste-stoebjernspande",
    hrefLabel: "Læs om støbejernspander",
  },
  {
    query: "Valdemarsro Aftensmad",
    blurb: "Aftensmad uden dikkedarer. Tjek prisen på bogen hos flere butikker.",
  },
  {
    query: "De Buyer Mineral B pande",
    blurb: "Carbonstål med hurtig varme. God til den, der gider season’e.",
    href: "/grej/stoebejern-vs-carbonstaal",
    hrefLabel: "Støbejern eller carbonstål",
  },
  {
    query: "Mummum nemme retter",
    blurb: "Nemme retter, når budgettet også skal med i køkkenet.",
  },
  {
    query: "rustfri stål pande 3-ply",
    blurb: "Rustfri pande uden belægning. Sammenlign forhandlerne her.",
    href: "/grej/belaegning-teflon-keramik-staal",
    hrefLabel: "Teflon, keramik eller stål",
  },
  {
    query: "Hvad Spiser Koch'en",
    blurb: "Ny kogebog fra Jesper Koch. Se den laveste pris, før du køber.",
  },
  {
    query: "nonstick pande",
    blurb: "Nonstick til æg og fisk. Se aktuelle priser på en 25 cm pande.",
    href: "/grej/belaegning-teflon-keramik-staal",
    hrefLabel: "Teflon, keramik eller stål",
  },
  {
    query: "Ottolenghi kogebog 1",
    blurb: "Grønt, krydderi og store smage. Tjek prisen på kogebogen.",
  },
  {
    query: "dutch oven støbejern",
    blurb: "Gryde med låg til brød, simremad og rester. Se prisen i dag.",
    href: "/grej/vaelg-stoebjernsgryde",
    hrefLabel: "Vælg støbejernsgryde",
  },
  {
    query: "trådløst stegetermometer",
    blurb: "Termometer der bliver i kødet. Se hvad MEATER Plus koster nu.",
    href: "/grej/vaelg-stegetermometer",
    hrefLabel: "Vælg stegetermometer",
  },
];

/** Kalenderdato YYYY-MM-DD i Europe/Copenhagen. */
export function copenhagenDateKey(date: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Copenhagen",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

function copenhagenDayIndex(date: Date): number {
  const [year, month, day] = copenhagenDateKey(date).split("-").map(Number);
  return Math.floor(Date.UTC(year, month - 1, day) / 86_400_000);
}

export function getDailyFind(date: Date = new Date()): DailyFind {
  const index = copenhagenDayIndex(date) % DAILY_FINDS.length;
  return DAILY_FINDS[index];
}

export function resolveDailyFind(
  find: DailyFind = getDailyFind()
): ResolvedDailyFind | null {
  const product = PRICERUNNER_PRODUCTS[find.query];
  if (!product) return null;
  return {
    ...find,
    label: product.label,
    productId: product.productId,
    fallbackHref: pricerunnerProductUrl(
      product.categoryId,
      product.productId,
      product.slugPath
    ),
  };
}

export function readDismissedDailyFindDate(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(DAILY_FIND_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function dismissDailyFind(date: Date = new Date()): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(DAILY_FIND_STORAGE_KEY, copenhagenDateKey(date));
  } catch {
    /* Privat tilstand / fuld lager — ignorer. */
  }
}

export function shouldShowDailyFind(date: Date = new Date()): boolean {
  return readDismissedDailyFindDate() !== copenhagenDateKey(date);
}
