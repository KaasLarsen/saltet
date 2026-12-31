# Kaffe — partner-feeds

## Live: Espresso Tools (Partner-ads)

- Feed: `bannerid=118105` `feedid=4449`
- Tracking-banner til produktlinks: samme `118105`
- Display-bannere: `117990` (930×180) og `117989` (728×90)
- Shop: https://espressotools.dk/
- Registry: [`lib/partner-ads-feeds.ts`](../lib/partner-ads-feeds.ts) (`espresso-tools`)
- Sage-anmeldelserne på Saltet er 54 mm. Kurater kun 54 mm-tilbehør til de maskiner.

### Hero-offers

| Offer id | Produkt |
| --- | --- |
| `espresso-tools` | Shop-landing |
| `espresso-tools-barista-saet` | Tilbehørspakke Sage 54 mm |
| `espresso-tools-kaffevaegt` | Kaffevægt med timer |
| `espresso-tools-portafilter-sage-54` | Portafilter Sage 54 mm, kurvet bøg |
| `espresso-tools-maelkekande` | Mælkekande stål 350 ml |
| `espresso-tools-knockbox` | Knockbox sort |
| `espresso-tools-doseringsring-sage` | Sage doseringsring 54 mm |
| `espresso-tools-vandfilter-sage` | Vandfiltre til Sage, 4 stk. |
| `espresso-tools-blindfilter-54` | Blindfilter 54 mm |
| `espresso-tools-pour-over` | Pour over-sæt 400 ml |

`espresso-tools-kaffevaegt` matcher grej-slug `espresso-vs-moccamaster`, så espresso-opskrifter får vægten som grej-CTA.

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
