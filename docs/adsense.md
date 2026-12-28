# AdSense på Saltet

Sitet loader Auto ads via scriptet i [`app/layout.tsx`](../app/layout.tsx). Manuelle enheder vises kun, når slot-id’erne er sat i Vercel.

## 1. EU-samtykke

Google kræver en certificeret CMP for personlige annoncer i EØS.

1. Log ind på [AdSense](https://www.google.com/adsense/).
2. Gå til **Privacy & messaging**.
3. Opret **European regulations**-beskeden.
4. Vælg saltet.dk, sprog **dansk**, og privatlivs-URL `https://saltet.dk/privatliv`.
5. Publicér beskeden.

Den eksisterende AdSense-kode viser beskeden. Footer, cookies og privatliv har linket **Privatlivs- og cookieindstillinger**, som genåbner valget.

## 2. Stram Auto ads

I **Annoncer → saltet.dk → Rediger**:

- Behold Auto ads.
- Anchor: mobil, nederst. Overvej at slå desktop-anchor fra.
- Vignette: lav frekvens, eller slå fra.
- Ad intents: slå **links** fra. Chips kan blive.
- Sænk in-page tæthed på forsiden.
- **Excluded areas**: fjern in-page ads mellem brødkrummer og H1 (`#adsense-article-header` / `#adsense-listing-header`) og inde i genvejskort.
- Når de manuelle enheder kører: slå **Find more ad placements on article pages** til.

Koden markerer allerede header, genveje, opskriftskort, ingredienser, fremgangsmåde og fejl-matrix med `google-anno-skip`, så ad intent-links og chips ikke lander dér.

## 3. Opret manuelle enheder

I **Annoncer → Efter annonceenhed**:

| Enhed | Type | Env |
| --- | --- | --- |
| Saltet in-article | In-article | `NEXT_PUBLIC_ADSENSE_SLOT_IN_ARTICLE` |
| Saltet in-feed | In-feed | `NEXT_PUBLIC_ADSENSE_SLOT_IN_FEED` + `NEXT_PUBLIC_ADSENSE_IN_FEED_LAYOUT_KEY` |
| Saltet multiplex | Multiplex | `NEXT_PUBLIC_ADSENSE_SLOT_MULTIPLEX` |
| Saltet display | Display, responsiv | `NEXT_PUBLIC_ADSENSE_SLOT_DISPLAY` |

Sæt værdierne i Vercel (Production) og deploy igen. Uden slot-id renderer sitet ingen tomme annoncebokse.

Placering:

- In-article: opskrift efter intro og efter fremgangsmåde; guide/anmeldelse efter intro og efter brødtekst; fejlfinding efter titel og efter matrix.
- In-feed: efter 6 kort i opskriftsgitre.
- Display: forside efter genveje, og under listing-overskrift.
- Multiplex: nederst på artikel-, grej- og anmeldelsessider.

Spring AdSense for Search over.

## 4. Mål i 2–4 uger

I AdSense-rapporter:

1. Tilføj dimensionen **Annonceformat**.
2. Sammenlign RPM og indtjening for Auto ads vs. de manuelle enheder.
3. Kør gerne et eksperiment på vignette og ad intent links.
4. Skift kun én indstilling ad gangen.

Hold øje med, at grej- og anmeldelsessider stadig sender købsklik til PriceRunner og affiliate.
