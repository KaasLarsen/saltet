# Protein & Funktionelt — partner-feed checklist

Når produktfeeds og bannere er klar, wire dem ind her (manuelt som øvrige grocery-offers):

1. **Partner-ads** `bannerid` + `feedid` → [`lib/partner-ads-feeds.ts`](../lib/partner-ads-feeds.ts) hvis nyt feed
2. Deep links → [`lib/affiliate-products.ts`](../lib/affiliate-products.ts) (`MED24_PRODUCTS`, `HELSEBIXEN_PRODUCTS`, `OKO_PRODUCTS`)
3. Offers → [`lib/affiliate.ts`](../lib/affiliate.ts) (`med24-casein`, `helsebixen-kollagen`, `oko-bage-alternativer`, …)
4. Feed-billeder → [`lib/affiliate-images.ts`](../lib/affiliate-images.ts)
5. Display-bannere → [`lib/partners.ts`](../lib/partners.ts) `PARTNER_BANNERS` + evt. PNG under `public/affiliate/`
6. Hub: [`components/ProteinHubModule.tsx`](../components/ProteinHubModule.tsx) — tilføj `<PartnerBanner bannerId="…" />` når creative findes

## Placeholders allerede live

| Offer id | Status |
| --- | --- |
| `med24-whey` | Konkret Bodylab-SKU |
| `med24-casein` | Kategori-URL indtil kasein-SKU |
| `helsebixen-kollagen` | Kategori-URL indtil kollagen-SKU |
| `oko-bage-alternativer` | Mel/bagemix-kategori |
| `oko-plantforce` / `oko-hamp-protein` | Live |

`detectSupplementLanding()` mapper kasein, kollagen, whey, planteprotein og bage-alternativer (mandelmel, HUSK, erythritol, …) automatisk.
