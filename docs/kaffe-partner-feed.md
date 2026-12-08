# Kaffe — partner-feeds

## Live: Freehand Coffee Club (Partner-ads)

- Feed: `bannerid=106500` `feedid=3312`
- Shop: https://freehandcoffeeclub.dk/
- Offers: `freehand-buono`, `freehand-firmly`, `freehand-gently`

## Live: Matchacha (Partner-ads)

- Feed: `bannerid=112117` `feedid=3795`
- Shop: https://matchacha.dk/
- Offers: `matchacha-ceremonial-30g`, `matchacha-ceremonial-50g`, `matchacha-begynder-saet`
- Brug primært på matcha-opskrifter — ikke generel kaffe-hub.

## Live: Kaffekoncept (Partner-ads)

- Feed: `bannerid=114884` `feedid=4098`
- Tracking-banner: samme `114884`
- Shop: https://kaffekoncept.dk/
- Registry: [`lib/partner-ads-feeds.ts`](../lib/partner-ads-feeds.ts) (`kaffekoncept`)
- Merchant i feed: KaffeImperiet (B2B tungt — maskiner + hele bønner)

### Hero-offers

| Offer id | Produkt |
| --- | --- |
| `kaffekoncept-shop` | Shop-landing |
| `kaffekoncept-80-gourmet` | Kaffe 80 Gourmet HB |
| `kaffekoncept-80-espresso` | Kaffe 80 Gourmet Espresso |

## Live: Kaffepro (Adtraction)

- Product feed: `apid=1772052710` `pfid=2557` `asid=2106259690`
- Tracking-program i produktlinks: `a=1772052715`
- Shop tracking: `https://to.kaffepro.dk/t/t?a=1772052715&as=2106259690&t=2&tk=1`
- Constants: `KAFFEPRO_TRACKING` i [`lib/partners.ts`](../lib/partners.ts)

### Hero-offers

| Offer id | Produkt |
| --- | --- |
| `kaffepro` | Shop-landing |
| `kaffepro-golden-harvest` | Golden Harvest 1 kg |
| `kaffepro-morning-bloom` | Morning Bloom 1 kg |
| `kaffepro-nordic-dawn` | Nordic Dawn 500 g |

Ingen Adtraction-feed-importer i repo — produkter kurateres manuelt fra feed-XML som HelloFresh/Skagenfood.
