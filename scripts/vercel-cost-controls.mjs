#!/usr/bin/env node
/**
 * Vercel spend / usage helpers for saltet (+ team).
 *
 * Requires:
 *   - `npx vercel` (or global vercel CLI)
 *   - VERCEL_TOKEN with Owner or Billing role
 *   - optional: VERCEL_TEAM_ID / --scope
 *
 * Usage:
 *   node scripts/vercel-cost-controls.mjs budget --amount 75 --pause
 *   node scripts/vercel-cost-controls.mjs usage
 *   node scripts/vercel-cost-controls.mjs firewall
 *   node scripts/vercel-cost-controls.mjs all --amount 75 --pause
 */

import { spawnSync } from "node:child_process";
import { parseArgs } from "node:util";

const {
  values,
  positionals,
} = parseArgs({
  allowPositionals: true,
  options: {
    amount: { type: "string", default: "75" },
    pause: { type: "boolean", default: false },
    scope: { type: "string" },
    project: { type: "string" },
    help: { type: "boolean", short: "h", default: false },
  },
});

const command = positionals[0] ?? "help";

function die(message, code = 1) {
  console.error(message);
  process.exit(code);
}

function vercel(args, { allowFail = false } = {}) {
  const scope = values.scope ?? process.env.VERCEL_TEAM_ID;
  const full = [...args];
  if (scope) full.push("--scope", scope);
  if (process.env.VERCEL_TOKEN) {
    full.push("--token", process.env.VERCEL_TOKEN);
  }

  console.log(`\n> npx vercel ${full.filter((a) => a !== process.env.VERCEL_TOKEN).join(" ")}`);
  const result = spawnSync("npx", ["--yes", "vercel@latest", ...full], {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
    env: process.env,
  });

  if (result.stdout) process.stdout.write(result.stdout);
  if (result.stderr) process.stderr.write(result.stderr);

  if (result.status !== 0 && !allowFail) {
    die(
      `\nCommand failed (exit ${result.status}). Ensure VERCEL_TOKEN is set and you have Owner/Billing access.`,
      result.status ?? 1
    );
  }
  return result;
}

function printHelp() {
  console.log(`Vercel cost controls

Commands:
  budget   Set team (or --project) spend budget. Use --amount USD and --pause.
  usage    Print last-30-day usage grouped by project.
  firewall Enable Bot Protection managed ruleset in challenge mode + publish.
  all      Run budget → usage → firewall.

Examples:
  VERCEL_TOKEN=… node scripts/vercel-cost-controls.mjs budget --amount 75 --pause
  VERCEL_TOKEN=… node scripts/vercel-cost-controls.mjs usage
  VERCEL_TOKEN=… node scripts/vercel-cost-controls.mjs all --amount 75 --pause

Dashboard still required for SMS alerts and Preview Deployment Protection:
  Team → Settings → Billing → Spend Management
  Settings → My Notifications → Spend Management → SMS
  Project → Settings → Deployment Protection (all 3 sites)
`);
}

function setBudget() {
  const amount = values.amount;
  if (!/^\d+(\.\d+)?$/.test(amount)) {
    die(`Invalid --amount: ${amount}`);
  }
  const args = ["billing", "budgets", "set", "--amount", amount, "--yes"];
  if (values.pause) args.push("--pause");
  if (values.project) args.push("--project", values.project);
  vercel(args);
  console.log(
    values.pause
      ? `\nHard cap set: $${amount}/cycle with production pause enabled.`
      : `\nSoft budget set: $${amount}/cycle (alerts only). Re-run with --pause for a hard cap.`
  );
}

function auditUsage() {
  console.log("\n=== Usage last 30 days (by project) ===");
  vercel(["billing", "usage", "--since", "30d", "--group-by", "project"], {
    allowFail: true,
  });
  console.log(
    "\nInspect Image Optimization, Fast Data Transfer, CDN Requests, Functions, Builds."
  );
  console.log(
    "Dashboard: https://vercel.com/dashboard → Usage → Last 30 days → filter by project."
  );
}

function enableFirewall() {
  console.log("\n=== Bot Protection (challenge) ===");
  vercel(
    [
      "firewall",
      "managed-rulesets",
      "update",
      "bot-protection",
      "--action",
      "challenge",
      "--yes",
    ],
    { allowFail: true }
  );
  vercel(["firewall", "publish", "--yes"], { allowFail: true });
  console.log(
    "\nAlso keep vercel.json WAF deny rules for known scrapers (deployed with the app)."
  );
}

if (values.help || command === "help") {
  printHelp();
  process.exit(0);
}

if (!process.env.VERCEL_TOKEN) {
  die(
    "VERCEL_TOKEN is required (non-interactive). Create a token at https://vercel.com/account/tokens with Owner/Billing access, then:\n  VERCEL_TOKEN=… node scripts/vercel-cost-controls.mjs …"
  );
}

switch (command) {
  case "budget":
    setBudget();
    break;
  case "usage":
    auditUsage();
    break;
  case "firewall":
    enableFirewall();
    break;
  case "all":
    setBudget();
    auditUsage();
    enableFirewall();
    break;
  default:
    die(`Unknown command: ${command}\n`);
}
