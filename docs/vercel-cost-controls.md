# Vercel cost controls (saltet + team)

Goal: stop surprise invoices across **saltet**, **vinbot**, and **fitlist.dk**.

## 1. Hard spend cap (dashboard — do first)

Alerts alone do **not** stop charges.

1. Open [Spend Management](https://vercel.com/docs/spend-management): **Team → Settings → Billing → Spend Management**
2. Add a **Team** budget (recommended start: **$75** overage / billing cycle)
3. Enable **Pause production deployments**
4. **Settings → My Notifications → Spend Management** → enable email + **SMS at 100%**
5. Optional: lower **project** budget for saltet so one site can pause first

CLI (Owner/Billing + `VERCEL_TOKEN`):

```bash
VERCEL_TOKEN=… node scripts/vercel-cost-controls.mjs budget --amount 75 --pause
# or
VERCEL_TOKEN=… node scripts/vercel-cost-controls.mjs all --amount 75 --pause
```

## 2. Usage audit

Dashboard: **Usage → Last 30 days → group by project**.

```bash
VERCEL_TOKEN=… node scripts/vercel-cost-controls.mjs usage
```

| Meter | Typical cause on these sites |
| --- | --- |
| Image Optimization | `/_next/image` + bots + remote CDNs |
| Fast Data Transfer | Large images / crawl waves |
| CDN Requests | Scrapers, open previews |
| Functions | API routes, SSR, **crons** (vinbot/fitlist) |
| Builds | Many preview deploys |

## 3. Preview + Bot Protection (all 3 projects)

Per project:

1. **Settings → Deployment Protection** → protect **Preview** (Vercel Authentication or password)
2. **Firewall → Bot Protection → Challenge** → Review → Publish

Or via CLI (linked project):

```bash
VERCEL_TOKEN=… node scripts/vercel-cost-controls.mjs firewall
```

## 4. In-repo controls (this PR)

- `vercel.json` — WAF **deny** for known AI/SEO scrapers (User-Agent)
- `middleware.ts` — same bots blocked on `/_next/image`
- `next.config.ts` — fewer image widths/qualities, **no** remote Image Optimization allowlist
- Affiliate / PriceRunner remote images use native `<img>` (no optimizer bill)
- `scripts/vercel-cost-controls.mjs` — budget / usage / firewall helpers

Apply the same `vercel.json` scraper deny list on **vinbot** and **fitlist.dk** (sibling PRs).

## 5. Operating rule

1. Cap + pause first  
2. Audit which project/meter wins  
3. Fix that meter (usually images + bots)  
4. Keep soft alerts; hard pause is the backstop  
