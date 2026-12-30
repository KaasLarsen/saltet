/** Client-safe site constants — no Node/fs imports. */

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://saltet.dk";

export const siteConfig = {
  name: "Saltet",
  url: siteUrl,
  email: "info@saltet.dk",
  /** Offentlig Facebook-gruppe — brug til footer, kontakt og header. */
  facebookGroupUrl: "https://www.facebook.com/share/19yEsD3QiV/",
  description:
    "Salt på maden. Opskrifter med kant til airfryer, grill, bålmad, røg, plancha, gryde, pande, sylte, dips, smoothies, sous vide, trykkoger, dehydrator, røremaskine, pizzaovn, støbejern, fermentering og pålæg — enkelt, sprødt og med smag.",
  locale: "da_DK",
  language: "da",
};

export function absoluteUrl(path: string): string {
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}
