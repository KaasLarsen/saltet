import { unstable_cache } from "next/cache";
import {
  pricerunnerGotoStoreUrl,
  pricerunnerProductUrl,
} from "@/lib/pricerunner";

export interface PriceRunnerOffer {
  merchant: string;
  price: string;
  shipping: string | null;
  inStock: boolean;
  href: string;
}

export interface PriceRunnerComparison {
  name: string;
  image: string | null;
  href: string;
  offers: PriceRunnerOffer[];
  /** PriceRunner reviewSummary.average (1–5), null hvis ingen. */
  ratingAverage: number | null;
  ratingCount: number;
}

interface PayloadQuery {
  queryKey?: unknown;
  state?: { data?: unknown };
}

interface OfferImage {
  path?: string | null;
  url?: string | null;
}

interface OffersPayload {
  images?: OfferImage[];
  offers?: Array<{
    url?: string;
    merchantId?: string;
    stockStatus?: string;
    price?: { amount?: string };
    shippingCost?: { amount?: string } | null;
  }>;
  merchants?: Record<string, { name?: string }>;
}

interface ProductPayload {
  product?: { name?: string };
  productContextImages?: OfferImage[];
  reviewSummary?: {
    average?: number;
    count?: number;
  };
}

/** Prefer Klarna CDN `url`; fall back to legacy `path` → owp.klarna.com. */
function productImageUrl(image: OfferImage | undefined): string | null {
  const direct = image?.url?.trim();
  if (direct?.startsWith("https://")) return direct;

  const path = image?.path?.trim();
  if (!path) return null;
  const parts = path.split("/").filter(Boolean);
  if (parts.length < 3) return null;
  const id = parts[1];
  const file = parts[2];
  return `https://owp.klarna.com/product/252x252/${id}/${file}?ph=true`;
}

function parseAmount(amount: string | undefined): number | null {
  if (!amount) return null;
  const n = Number(amount);
  return Number.isFinite(n) ? n : null;
}

export function formatDkk(amount: string | number): string {
  const n = typeof amount === "number" ? amount : Number(amount);
  if (!Number.isFinite(n)) return "";
  return new Intl.NumberFormat("da-DK", {
    style: "currency",
    currency: "DKK",
    maximumFractionDigits: n % 1 === 0 ? 0 : 2,
  }).format(n);
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

function extractComparison(
  html: string,
  href: string
): PriceRunnerComparison | null {
  const match = html.match(
    /<script[^>]*id="initial_payload"[^>]*>([\s\S]*?)<\/script>/
  );
  if (!match?.[1]) return null;

  const payload = JSON.parse(match[1]) as {
    __DEHYDRATED_QUERY_STATE__?: { queries?: PayloadQuery[] };
  };
  const queries = payload.__DEHYDRATED_QUERY_STATE__?.queries ?? [];

  let product: ProductPayload | null = null;
  let offersData: OffersPayload | null = null;

  for (const query of queries) {
    const key = JSON.stringify(query.queryKey ?? "");
    const data = query.state?.data;
    if (key.includes("product-detail-initial")) {
      product = asRecord(data) as ProductPayload | null;
    }
    if (key.includes("product-detail-offers")) {
      offersData = asRecord(data) as OffersPayload | null;
    }
  }

  const merchants = offersData?.merchants ?? {};
  const image =
    productImageUrl(offersData?.images?.[0]) ??
    productImageUrl(product?.productContextImages?.[0]);
  const offers = (offersData?.offers ?? [])
    .map((offer) => {
      const price = offer.price?.amount;
      if (!price || !offer.url) return null;
      const merchant = merchants[offer.merchantId ?? ""]?.name;
      if (!merchant) return null;
      const shippingAmount = parseAmount(offer.shippingCost?.amount);
      return {
        merchant,
        price,
        href: pricerunnerGotoStoreUrl(offer.url),
        shipping:
          shippingAmount === null
            ? null
            : shippingAmount === 0
              ? "Fri fragt"
              : `+ ${formatDkk(shippingAmount)} fragt`,
        inStock: offer.stockStatus === "IN_STOCK",
      } satisfies PriceRunnerOffer;
    })
    .filter((offer): offer is PriceRunnerOffer => Boolean(offer))
    .sort((a, b) => Number(a.price) - Number(b.price))
    .filter((offer, index, list) => {
      const key = `${offer.merchant}|${offer.price}`;
      return list.findIndex((item) => `${item.merchant}|${item.price}` === key) === index;
    })
    .slice(0, 5);

  const name = product?.product?.name;
  if (!name || offers.length === 0) return null;

  const rawAverage = product?.reviewSummary?.average;
  const rawCount = product?.reviewSummary?.count ?? 0;
  const ratingAverage =
    typeof rawAverage === "number" &&
    Number.isFinite(rawAverage) &&
    rawAverage > 0 &&
    rawCount > 0
      ? Math.round(rawAverage * 100) / 100
      : null;

  return {
    name,
    image,
    href,
    offers,
    ratingAverage,
    ratingCount: rawCount > 0 ? rawCount : 0,
  };
}

async function loadComparison(
  categoryId: string,
  productId: string,
  slugPath?: string
): Promise<PriceRunnerComparison | null> {
  const href = pricerunnerProductUrl(categoryId, productId, slugPath);
  try {
    const response = await fetch(href, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        Accept: "text/html",
      },
      next: { revalidate: 21600 },
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) return null;
    const html = await response.text();
    return extractComparison(html, href);
  } catch {
    return null;
  }
}

export function getPriceRunnerComparison(
  categoryId: string,
  productId: string,
  slugPath?: string
): Promise<PriceRunnerComparison | null> {
  return unstable_cache(
    () => loadComparison(categoryId, productId, slugPath),
    ["pricerunner-offers-v5", categoryId, productId, slugPath ?? ""],
    { revalidate: 21600 }
  )();
}
