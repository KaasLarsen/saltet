# Vin — partner-feeds

Søgningen på forsiden og `/vin` viser én flaske pr. shop. En ret med kun én eller to shops viser kun dem. PriceRunner-buddet ligger under. Vi slår ikke op i hele XML-feedet ved hvert søg.

## Live: DH Wines (Partner-ads)

- Feed: `bannerid=108173` `feedid=3461`
- Tracking-banner: `108257` (`DH_WINES_BANNER_ID` i [`lib/partners.ts`](../lib/partners.ts))
- Shop: https://dhwines.dk/
- De tre bud på flæskesteg, and og nytår

## Flere vinfeeds

Registreret i [`lib/partner-ads-feeds.ts`](../lib/partner-ads-feeds.ts). Kun vin bruges. Ikke chokolade, lakrids eller tilbehør, og ikke udsolgte varer.

| Shop | Banner | Feed | Note |
| --- | --- | --- | --- |
| Buus Vine | `118149` | `4450` | buusvine.dk |
| Johnsen Wine | `114732` | `4073` | Også delikatesser. Produktlink bruger samme banner |
| Otto Suenson | `117927` | `4434` | Mange er «Ikke på lager» |
| Lauridsen Vine | `116085` | `4230` | lauridsenvine.dk |
| Winther Vin | `76708` | `1766` | Produktfeed. Shop og kategorier bliver på banner `76692` |

Pairing-siderne har tre DH Wines-flasker. Søgeresultatet viser én flaske pr. shop, så `extraPick` er den anden shop:

- Flæskesteg: Johnsen, Côtes-du-Rhône Marquis Moulin d'Eole 2024
- And: Lauridsen, Mommessin Bourgogne Pinot Noir
- Nytår: Winther, Oriol Rossell Cava Brut 2020 (produktbanner `76708`)
- Bøf: Johnsen, Ste. Michelle Cabernet Sauvignon
- Kylling: Buus, Aimé Stentz Riesling 2024
- Laks: Johnsen, Sauvignon Blanc Hors-Norme 2024
- Pizza: Buus, La Spinosa Chianti Colli Fiorentini 2023 (banner `118149`)

## Ny flaske

1. Læg produkt-URL i partnerens kort i [`lib/affiliate-products.ts`](../lib/affiliate-products.ts).
2. Opret offer-id i [`lib/affiliate.ts`](../lib/affiliate.ts) med `variant: "wine"`.
3. Læg `billedurl` i [`lib/affiliate-images.ts`](../lib/affiliate-images.ts).
4. Peg et pick eller `extraPick` i `content/vin/<rett>.mdx` på offer-id’et.

Pairing-siden viser højst én PriceRunner-widget. Sæt `priceRunner.query` til en nøgle i [`lib/pricerunner-products.ts`](../lib/pricerunner-products.ts) med `productId` og `categoryId`. Uden det match vises intet — ikke et søgelink pr. flaske. Partnerflaskerne har som regel ikke egen vare dér, så widgetten peger på én anden flaske i samme stil.
