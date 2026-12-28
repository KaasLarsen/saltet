# AdSense på Saltet

Sitet loader Auto ads via scriptet i [`app/layout.tsx`](../app/layout.tsx). Manuelle enheder vises kun, når slot-id’erne er sat i Vercel.

## 1. EU-samtykke

Google kræver en certificeret CMP for personlige annoncer i EØS. Googles egen EU-samtykkebesked er allerede publiceret på dansk for saltet.dk. Den vedligeholdes i AdSense under **Privacy & messaging → European regulations**.

Knappen **Privatlivs- og cookieindstillinger** i footer, cookies og privatliv genåbner beskeden. Den vises kun for besøgende, som beskeden gælder for. Test den med `?fc=alwaysshow&fctype=gdpr` efter en URL.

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

Artikeloverskrifter, header, genveje og opskriftskort har desuden `data-no-auto-ads`, som holder in-page Auto ads ude. Google dokumenterer ikke attributten, så behold også **Excluded areas** i AdSense.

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

- In-article: opskrift efter intro og efter fremgangsmåde; guide før anden sektion og før FAQ; fejlfinding efter intro og efter matrix; anmeldelse før FAQ, efter købslinks.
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
