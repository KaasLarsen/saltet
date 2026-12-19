# Saltet — saltet.dk

Dansk opskriftsside med skate 80s/90s vibe — bygget med Next.js, MDX og Tailwind CSS. Hostet på Vercel.

## Kom i gang lokalt

```bash
npm install
npm run dev
```

Åbn [http://localhost:3000](http://localhost:3000).

Kopiér `.env.example` til `.env.local` og sæt:

```
NEXT_PUBLIC_SITE_URL=https://saltet.dk
```

### Stjerne-ratings

Virker out-of-the-box via MantleDB (ingen Vercel-secrets påkrævet).
`NEXT_PUBLIC_SUPABASE_*` til nyhedsbrev skifter **ikke** ratings-backend.

Valgfrit upgrade til Supabase:

1. Kør `supabase/recipe-ratings.sql` i SQL Editor
2. Sæt `RECIPE_RATINGS_BACKEND=supabase` (samme Vercel-env som øvrige secrets)

### Nyhedsbrev

Footer-tilmelding gemmer e-mails i Supabase (ingen mail-udbyder endnu).

1. Sæt `NEXT_PUBLIC_SUPABASE_URL` og `NEXT_PUBLIC_SUPABASE_ANON_KEY`
2. Kør `supabase/newsletter.sql` i Supabase SQL Editor
3. Eksporter senere: Table Editor → CSV, eller
   `select email from newsletter_subscribers where unsubscribed_at is null`

## Tilføj en ny opskrift

1. Opret en `.mdx`-fil i `content/recipes/[kategori]/`, fx `content/recipes/airfryer/min-opskrift.mdx`
2. Tilføj et billede i `public/recipes/[kategori]/min-opskrift.jpg`
3. Commit og push til `main` — Vercel deployer automatisk

### Opskriftsbilleder (hero)

Hero-fotos skal være **hjemmekøkken / photojournalism** — blødt vindueslys, ujævn plating, reel tekstur — ikke poleret stock eller blank AI-cookbook.

Fuld brief, prompt-skabelon og workflow: [`scripts/recipe-image-style.md`](scripts/recipe-image-style.md).

- Filnavn ved generering: `{kategori}--{slug}.jpg`
- Kopiér: `node scripts/copy-generated-images.mjs`
- Verificér: `npm run verify:images`

### MDX-format

```yaml
---
title: "Din opskriftstitel"
slug: min-opskrift
category: airfryer
description: "Kort beskrivelse til Google og sociale medier (max ~155 tegn)."
prepTime: "PT10M"
cookTime: "PT20M"
totalTime: "PT30M"
servings: 4
difficulty: nem          # nem | mellem | svær
tags: [tag1, tag2]
image: /recipes/airfryer/min-opskrift.jpg
imageAlt: "Beskrivende alt-tekst til billedet"
publishedAt: 2026-08-17   # brug udgivelsesdato — nyeste vises på forsiden
featured: false          # valgfri; forsiden bruger de 3 seneste opskrifter per kategori
ingredients:
  - "500 g ingrediens"
  - "1 spsk olie"
steps:
  - "Første trin i fremgangsmåden."
  - "Andet trin."
outro: |
  Unik salgskonklusion (1–2 afsnit) under FAQ — SEO-brødtekst + soft CTA.
  Brug markdown-links: [flere airfryer-opskrifter](/opskrifter/airfryer).
---

Brødtekst med intro og tips. Brug `<Tip>` komponenten:

<Tip>
Dit tip til læseren.
</Tip>
```

`outro` er valgfri. Generér eller opdater masser med `python3 scripts/generate-recipe-outros.py` (se scriptets `--help`).

### Ny kategori

1. Opret mappe: `content/recipes/ovn/`
2. Tilføj kategorien i `lib/categories.ts`
3. Opskrifter i den nye mappe vises automatisk i navigation og sitemap

### Højtider

Højtider er **ikke** kategorier. Kategorier er tilberedningsmetode (airfryer, grill …). Højtider er en tværgående facet:

- Sider: `/hoejtider` og `/hoejtider/jul` (nytår, påske, Halloween, Sommerhøjtider, Mortensaften)
- Opskrifter vises på en højtid, når de har matchende tags (`jul`, `nytår`, `påske`, `halloween`, `Sankt Hans`, `pinse`, `Mortensaften`)
- Tagget `jul` på en opskrift linker til `/hoejtider/jul` (gamle `/tags/jul` omdirigeres)

Tilføj `jul` / `nytår` / `påske` / `halloween` / `Sankt Hans` / `pinse` / `Mortensaften` i opskriftens `tags` for at få den med. Listen står i [`lib/holiday-nav.ts`](lib/holiday-nav.ts) og [`lib/holidays.ts`](lib/holidays.ts).

### Emner

Emner er **ikke** tilberedningsmetoder. De er madtyper på tværs af metoder:

- Sider: `/emner` og `/emner/sovs` (kylling, fisk, bacon, pizza, festmad m.fl. — se [`lib/topic-nav.ts`](lib/topic-nav.ts))
- `/emner` har filtre for emne, metode, tid, sværhed og søgning — som kategori-sider
- Opskrifter vises på et emne, når de har matchende tags (`sauce`, `kage`, `dessert` osv.)
- Tagget `sauce` på en opskrift linker til `/emner/sovs` (gamle `/tags/sauce` omdirigeres)
- Tilføj emne-tags i opskriftens `tags` for at få den med. Listen står i [`lib/topic-nav.ts`](lib/topic-nav.ts) og [`lib/topics.ts`](lib/topics.ts).

### Fejlfinding (SOS: Red min mad)

Ultra-scannbare fejlfindings-artikler til panik-søgninger — fast tre-trins-format (symptom → fysik → action).

1. Opret `content/fejlfinding/min-fejl.mdx`
2. Genbrug gerne et opskriftsbillede i `image` (valgfrit `failImage` til kiks-foto)
3. Udfyld `matrices` (2–5 rækker) + `relatedRecipes` (`kategori/slug`) — så vises SOS-CTA automatisk under opskriften
4. Hub: `/fejlfinding` · artikel: `/fejlfinding/min-fejl` · grej-filter: `/fejlfinding?grej=airfryer`

```yaml
---
title: "Hvorfor …?"
slug: min-fejl
description: "Kort SEO-beskrivelse."
gear: airfryer   # airfryer | friture | stobejern | plancha | trykkoger | ovn | generelt
symptom: "Det brugeren oplever"
image: /recipes/airfryer/eksempel.jpg
imageAlt: "…"
publishedAt: 2026-11-14
matrices:
  - symptom: "…"
    physics: "…"
    now: "…"
    nextTime: "…"
faq: []
relatedRecipes:
  - airfryer/eksempel
---
```

### Grej (købsguides & vs-artikler)

Højkonverterende grej-artikler (flere PriceRunner-klik) følger denne rækkefølge:

1. Kort intro (1 afsnit) + krydslinks
2. `<TopPicks>` med flere `<GrejPick badge="…" title="…">` — **widget under hvert topvalg i toppen**
3. Sektion per produkt: ærlige begrænsninger + `<BuyIf buy="…" skip="…" />`
4. Sammenligningstabel + widgets samlet
5. `## Kort sagt` + FAQ i frontmatter

MDX-komponenter (grej/guides/opskrifter): `TopPicks`, `GrejPick`, `BuyIf`, `GrejPromo`, `PriceRunnerWidget`.

```mdx
<TopPicks title="Hurtigt overblik">
  <GrejPick badge="Bedst til prisen" title="Model X">
    Kort begrundelse.
    <PriceRunnerWidget query="…" label="…" />
  </GrejPick>
</TopPicks>

<BuyIf buy="Du laver …" skip="Du har ikke plads til …" />
```

Fra populære opskrifter: send trafik ind via `<GrejPromo href="/grej/slug">…</GrejPromo>` + `relatedGrej` i frontmatter. Hold `query` synket med [`lib/pricerunner-products.ts`](lib/pricerunner-products.ts). Tilføj nye grej-slugs i [`lib/grej-nav.ts`](lib/grej-nav.ts) og evt. [`lib/grej-categories.ts`](lib/grej-categories.ts).

**Widgets øverst, ikke kun før «Kort sagt».** Utålmodige købere skal kunne klikke i TL;DR.

## SEO

Sitet genererer automatisk:

- `sitemap.xml` — **alle** offentlige sider: forside, om, opskrifter, kategorier, højtider, emner, tags, fejlfinding og enkeltopskrifter
- `robots.txt`
- JSON-LD Recipe + FAQ schema på hver opskriftsside
- JSON-LD Article + FAQ på fejlfinding
- BreadcrumbList schema
- Open Graph og Twitter cards
- Canonical URLs

Når du tilføjer en **ny fast side** (fx `/kontakt`), skal stien også tilføjes i `STATIC_ROUTES` i [`app/sitemap.ts`](app/sitemap.ts). Opskrifter, tags, højtider, emner, fejlfinding og kategorier opdateres automatisk.

Test rich results: [Google Rich Results Test](https://search.google.com/test/rich-results)

Tilføj sitet i [Google Search Console](https://search.google.com/search-console) og indsend sitemap: `https://saltet.dk/sitemap.xml`

## Deploy (Vercel + GitHub)

### Hold regningen i ro

Se [docs/vercel-cost-controls.md](docs/vercel-cost-controls.md): Spend Management med **pause**, Usage-audit, preview-beskyttelse, WAF/bot-blokering og Image Optimization-stramninger. CLI: `node scripts/vercel-cost-controls.mjs --help`.

### GitHub

Repoet pushes til GitHub. Ved push til `main` deployer Vercel automatisk.

### Vercel

1. Gå til [vercel.com/new](https://vercel.com/new) og importér GitHub-repoet
2. Framework: **Next.js** (auto-detekteret)
3. Environment variable: `NEXT_PUBLIC_SITE_URL` = `https://saltet.dk`
4. Deploy

### DNS (saltet.dk)

Hos din domæne-registrar, sæt:

| Type  | Navn | Værdi                |
|-------|------|----------------------|
| A     | @    | `76.76.21.21`        |
| CNAME | www  | `cname.vercel-dns.com` |

I Vercel → Project → Settings → Domains, tilføj:

- `saltet.dk`
- `www.saltet.dk`

Vercel udsteder SSL automatisk.

## Projektstruktur

```
app/                    # Next.js sider
components/             # UI-komponenter
content/recipes/        # MDX opskrifter
content/fejlfinding/    # SOS-fejlfindings-artikler
lib/                    # Parser, SEO, kategorier
public/recipes/         # Opskriftsbilleder
```

## Hvad du skal levere

| Punkt            | Status   | Handling                                      |
|------------------|----------|-----------------------------------------------|
| Domæne DNS       | Fra dig  | Peg A/CNAME records som beskrevet ovenfor     |
| Opskrift-tekster | Løbende  | Erstat AI-udkast med dine egne opskrifter     |
| Billeder         | Løbende  | Egne fotos bedst til SEO; AI-heroes kun i stil fra `scripts/recipe-image-style.md` |
| Logo/brand       | Valgfrit | Tekst-logo "Saltet" bruges indtil videre      |
| Search Console   | Fra dig  | Verificér domæne og indsend sitemap           |

## Scripts

```bash
npm run dev      # Udvikling
npm run build    # Production build
npm run start    # Kør production lokalt
npm run lint     # ESLint
npm run verify:images  # Unikke opskriftsbilleder + path-match
```

Billedstil for nye heroes: [`scripts/recipe-image-style.md`](scripts/recipe-image-style.md).
