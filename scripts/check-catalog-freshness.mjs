#!/usr/bin/env node
/**
 * Fail when the last full catalog audit is older than the "current" threshold
 * in src/data/catalog-meta.ts. Nothing runs this automatically; run it by hand.
 *
 * Usage:
 *   node scripts/check-catalog-freshness.mjs
 */
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const DAY_MS = 86_400_000;

export function checkCatalogFreshness(source, now) {
  const verifiedAt = source.match(/CATALOG_VERIFIED_AT\s*=\s*"(\d{4}-\d{2}-\d{2})/)?.[1];
  if (!verifiedAt) throw new Error('Could not find CATALOG_VERIFIED_AT');
  const maxDays = Number(source.match(/currentMax:\s*(\d+)/)?.[1]);
  if (!Number.isInteger(maxDays)) throw new Error('Could not find currentMax');
  const ageDays = Math.floor((now.getTime() - Date.parse(`${verifiedAt}T00:00:00Z`)) / DAY_MS);
  if (ageDays < 0) throw new Error(`CATALOG_VERIFIED_AT is in the future: ${verifiedAt}`);
  return { verifiedAt, ageDays, maxDays, fresh: ageDays <= maxDays };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const source = await readFile(new URL('../src/data/catalog-meta.ts', import.meta.url), 'utf8');
  const { verifiedAt, ageDays, maxDays, fresh } = checkCatalogFreshness(source, new Date());
  console.log(`Catalog verified ${verifiedAt}, ${ageDays} days ago (limit ${maxDays}).`);
  if (!fresh) {
    console.error('Catalog is stale. Check every price against its source, list any you cannot confirm in UNCONFIRMED_LANES, then update CATALOG_VERIFIED_AT.');
    process.exitCode = 1;
  }
}
