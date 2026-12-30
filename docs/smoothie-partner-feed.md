# Smoothie — partner-feed

Smoothie-opskrifter og `/opskrifter/smoothies` viser KitchenOne-blendere. Dips, supper og mayo bliver på stavblender. Vi slår ikke op i hele XML-feedet ved hvert besøg.

## Live: KitchenOne (Partner-ads)

- Feed: `bannerid=79283` `feedid=1862`
- Tracking-banner: `18776` (`KITCHENONE_BANNER_ID` i [`lib/partners.ts`](../lib/partners.ts))
- Shop: https://www.kitchenone.dk/
- Registry: [`lib/partner-ads-feeds.ts`](../lib/partner-ads-feeds.ts) (`kitchenone`)

Feed-banner `79283` er kun til `billedurl`. Produktlinks går via `klikbanner.php` med tracking-banner `18776`.

### Hero-offers

| Offer id | Produkt | Brug |
| --- | --- | --- |
| `kitchenone-ninja-blast` | Ninja Blast trådløs bærbar blender, denimblå — 536 kr | Default grej-CTA på smoothie-opskrifter og favoritter (`categories: ["smoothies"]`) |
| `kitchenone-ninja-detect-pro` | Ninja TB201EU Detect Pro — 1.299 kr | Hub og købsguide, kande |
| `kitchenone-nutribullet-power-core` | Nutribullet Power Core 2 L — 1.149 kr | Hub, ekstra kande |

Kun Blast har `categories: ["smoothies"]`. `getAffiliateOfferForRecipe` viser ét grej-offer, så den bærbare er default på opskriften.

## Auto-match på opskriften

`getAffiliateOfferForRecipe` i [`lib/affiliate.ts`](../lib/affiliate.ts) matcher kategori `smoothies` til `kitchenone-ninja-blast`. Dips matcher ikke et blender-offer.

Hubben og `/grej/blender` / `/grej/vaelg-blender` peger de tre offers ind med `AffiliateCta`.

## Ny blender

1. Læg produkt-URL i `KITCHENONE_PRODUCTS` i [`lib/affiliate-products.ts`](../lib/affiliate-products.ts).
2. Opret offer-id i [`lib/affiliate.ts`](../lib/affiliate.ts) med `variant: "grej"`. Sæt `categories: ["smoothies"]` kun på det offer, der skal vises på opskriften.
3. Læg `billedurl` i [`lib/affiliate-images.ts`](../lib/affiliate-images.ts).
4. Peg hub eller guide på offer-id’et med `AffiliateCta`.

Produkt-URL og pris kurateres manuelt fra feed `79283/1862`. Skift URL, når et hero-produkt er udsolgt.
