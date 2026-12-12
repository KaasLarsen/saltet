# Vin — partner-feeds

Søgningen på forsiden og `/vin` matcher en ret til tre kuraterede flasker. Vi slår ikke op i hele XML-feedet ved hvert søg.

## Live: DH Wines (Partner-ads)

- Feed: `bannerid=108173` `feedid=3461`
- Tracking-banner: `108257` (`DH_WINES_BANNER_ID` i [`lib/partners.ts`](../lib/partners.ts))
- Shop: https://dhwines.dk/
- Registry: [`lib/partner-ads-feeds.ts`](../lib/partner-ads-feeds.ts) (`dh-wines`)
- Produkt-URL’er: [`lib/affiliate-products.ts`](../lib/affiliate-products.ts) (`DH_WINES_PRODUCTS`)
- Offers: [`lib/affiliate.ts`](../lib/affiliate.ts), variant `wine`

Pairing-sider ligger i [`content/vin/`](../content/vin/). Hvert `picks[].offerId` skal findes i affiliate-registret.

## Winther Vin — intet produktfeed

- Tracking-banner: `76692`
- Shop og kategorier: `WINTHER_PRODUCTS` i [`lib/affiliate-products.ts`](../lib/affiliate-products.ts)
- Bruges som «bland selv»-CTA (`blendOfferId`), ikke som en af de tre navngivne flasker

Send et produktfeed, hvis konkrete Winther-flasker skal ind i de tre bud. Tilføj dem som offers og peg et pick på det nye id.

## Ny flaske

1. Læg produkt-URL i `DH_WINES_PRODUCTS` (eller den nye partners kort).
2. Opret offer-id i `lib/affiliate.ts` med `variant: "wine"`.
3. Læg `billedurl` i [`lib/affiliate-images.ts`](../lib/affiliate-images.ts).
4. Peg et pick i `content/vin/<rett>.mdx` på offer-id’et, med `pricerunnerQuery` sat til flaskenavnet.

PriceRunner har ingen vin-produkt-id’er endnu. Uden id viser widgetten et sammenlign-link for `pricerunnerQuery`.
