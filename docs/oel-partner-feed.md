# Øl — partner-feed

Opskrifter der bruger øl som ingrediens viser én Beer Me-flaske eller shoppen. Vi slår ikke op i hele XML-feedet ved hvert besøg.

## Live: Beer Me (Partner-ads)

- Feed: `bannerid=74625` `feedid=1666`
- Tracking-banner: samme `74625` (`BEER_ME_BANNER_ID` i [`lib/partners.ts`](../lib/partners.ts))
- Shop: https://www.beer-me.dk/
- Registry: [`lib/partner-ads-feeds.ts`](../lib/partner-ads-feeds.ts) (`beer-me`)

Vare-URL’er i feedet er allerede `klikbanner.php` med banner `74625`. Produktlinks i koden wrap’er shop-URL’en på samme måde.

## Auto-match på opskriften

`getBeerAffiliateOfferForRecipe` i [`lib/affiliate.ts`](../lib/affiliate.ts) læser ingredienslisten:

| Stil | Offer | Produkt |
| --- | --- | --- |
| Mørkt øl, porter, stout, julebryg | `beer-me-moerk` | Estoni Porter, ca. 45 kr |
| Pilsner, lager, pale ale, dåseøl | `beer-me-lys` | Ten Pils, ca. 40 kr |
| Bare «øl» | `beer-me` | Shop-landing |

Mørk vinder, når listen har begge. Hvidtølssukker og øllebrød tæller ikke.

## Ny flaske

1. Læg produkt-URL i `BEER_ME_PRODUCTS` i [`lib/affiliate-products.ts`](../lib/affiliate-products.ts).
2. Peg offeret i [`lib/affiliate.ts`](../lib/affiliate.ts) på den nye URL.
3. Læg `billedurl` i [`lib/affiliate-images.ts`](../lib/affiliate-images.ts).

Enkeltflasker roterer ud af feedet. Skift URL’en, når Estoni Porter eller Ten Pils er udsolgt.
