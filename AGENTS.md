# TokenMeter Agent Guide

TokenMeter (`https://tokenmeter.besfort.ai`) is an independent, static LLM API pricing calculator and comparison tool built by Besfort.

## Stack and Commands

- **Framework:** Astro 7, Tailwind CSS v4, TypeScript 6 (`@astrojs/check` requires TypeScript 5 or 6; do not bump to TypeScript 7).
- **Runtime:** Node 26, Cloudflare Workers Static Assets (`dist/`).
- **Install:** `npm ci`
- **Test:** `npm test` (runs `tsx --test "src/**/*.test.ts"`).
- **Build:** `npm run build` (writes static site to `dist/`).
- **Model & pricing watcher:** `npm run watch:models` (reads Azure Retail Prices API for `Foundry Models` in `eastus2` and hashes official provider pricing pages from `src/data/source-links.ts`).

Always run `npm test && npm run build` before finishing a change.

## Updating Models and Prices

When handling a daily model/pricing watch update:

1. Read the diff in `data/snapshots/foundry-meters.json` and `data/snapshots/source-hashes.json` (or run `npm run watch:models`).
2. Verify every changed or newly added price directly against the official provider pricing page listed in `src/data/source-links.ts`.
3. Update the relevant file(s) under `src/data/providers/*.ts`. Preserve all 17 provider files and the existing `RateVariant` schema (standard, batch, flex, priority, peak/off-peak schedules, dated reversions, and cache read/write tiers).
4. Record customer-visible updates with labeled official source links in `src/data/changelog.ts`, newest entry first.
5. Never invent, estimate, or copy unverified prices. If an official source page cannot be verified, leave the existing price unchanged and explain what needs manual verification.
6. Update or add focused unit tests under `src/**/*.test.ts` for any new model, tier, or schedule.

## Repository Rules

- Write plain US English in short sentences.
- Zero em dashes (`\u2014`) anywhere in code, copy, or docs.
- Zero middle dots (`\u00b7`) in `<title>` tags.
- Do not link to unbuilt or 404 pages.
- Do not include personal, private infrastructure, or homelab references.
- Never commit secrets, API keys, or tokens.
- Keep commits vendor-neutral and independent. All product names and trademarks belong to their owners.
- Do not modify `.github/workflows/` unless the task explicitly asks for it.
- Keep `scripts/watch-models.mjs` free of unsafe HTML filtering regexes and validate URL hostnames via `new URL(...)` so CodeQL stays clean.
