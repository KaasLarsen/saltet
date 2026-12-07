# Protein & Funktionelt — partner-feed

## Live: Muscle Supplements DK

- Feed: `bannerid=117096` `feedid=4337`
- Tracking-banner: samme `117096`
- Shop: https://musclesupplements.dk/
- Registry: [`lib/partner-ads-feeds.ts`](../lib/partner-ads-feeds.ts) (`muscle-supplements`)

### Hero-offers

| Offer id | Produkt |
| --- | --- |
| `ms-whey-neutral` | Nutrend Whey Core usmagssat 900g |
| `ms-whey-vanilla` | Nutrend Whey Core vanilje 900g |
| `ms-casein` | Applied Nutrition 100% Casein vanilje 900g |
| `ms-kollagen` | Applied Nutrition Collagen Peptides usmagssat 300g |
| `ms-plant-vanilla` | Allnutrition Vegansk Protein vanilje 500g |

`detectSupplementLanding()` mapper whey/kasein/kollagen/planteprotein til `ms-*` offers.

Bage-alternativer (mandelmel, HUSK, erythritol) ligger stadig på `oko-bage-alternativer` (Øko) — findes ikke i Muscle Supplements-feedet.

## Bannere

Display-creatives mangler stadig. Når I har banner-PNG eller Partner-ads display-ID: tilføj i [`lib/partners.ts`](../lib/partners.ts) `PARTNER_BANNERS` og wire på hubben.
