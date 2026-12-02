# Usage audit notes (code-based, pending live CLI)

Live Usage requires Owner access:

```bash
VERCEL_TOKEN=… node scripts/vercel-cost-controls.mjs usage
```

Dashboard: **Usage → Last 30 days → group by project**.

## Expected drivers (from codebase)

### saltet (likely #1)

- Heavy local recipe images via `next/image` → **Image Optimization** + **Fast Data Transfer**
- Previously allowed many affiliate CDNs in `remotePatterns` (open optimizer surface) — **removed** in cost-controls PR; affiliate/PriceRunner now native `<img>`
- Bot scrape risk on `/_next/image` — mitigated by `vercel.json` WAF + middleware

### vinbot

- Multiple **crons** (every 3h / 12h / daily) → **Function invocations**
- Image traffic secondary unless wine/product images use optimizer heavily
- WAF + `/_next/image` bot block added

### fitlist.dk

- Large `remotePatterns` allowlist (many shop CDNs) → high Image Optimization cardinality risk
- Cron every 6h → Functions
- Image TTL/qualities/sizes tightened; WAF + middleware added; remotePatterns kept for now (product UI depends on them)

## After you run live Usage

1. Note the top project and top meter
2. If Image Optimization: confirm cache reads ≫ writes in Observability
3. If Functions: inspect cron frequency / API routes
4. If Builds: shorten preview retention / protect previews
