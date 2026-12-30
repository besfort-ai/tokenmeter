#!/usr/bin/env node
/**
 * Sync USD exchange rates and check the freshness of provider pricing data.
 *
 * Usage:
 *   node scripts/sync-fx-and-check.mjs                   Check provider data only
 *   node scripts/sync-fx-and-check.mjs --write           Also update FX constants
 *   node scripts/sync-fx-and-check.mjs --write --strict  Fail if the FX API is unreachable
 */
import { readdir, readFile, writeFile } from 'node:fs/promises';
import * as nodeModule from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const FX_URL = 'https://api.frankfurter.dev/v1/latest?base=USD&symbols=CHF,EUR';
const FX_TIMEOUT_MS = 10_000;
const STALE_AFTER_DAYS = 30;
const DAY_MS = 86_400_000;

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const CURRENCY_FILE = join(ROOT, 'src', 'data', 'currency.ts');
const FX_RATES_FILE = join(ROOT, 'src', 'data', 'fx-rates.ts');
const PROVIDERS_DIR = join(ROOT, 'src', 'data', 'providers');

const args = new Set(process.argv.slice(2));
const shouldWrite = args.has('--write');
const isStrict = args.has('--strict');

function isIsoDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

async function fetchRates() {
  const response = await fetch(FX_URL, {
    headers: { accept: 'application/json' },
    signal: AbortSignal.timeout(FX_TIMEOUT_MS),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);

  const data = await response.json();
  const chf = data?.rates?.CHF;
  const eur = data?.rates?.EUR;
  for (const [symbol, rate] of [['CHF', chf], ['EUR', eur]]) {
    if (!Number.isFinite(rate) || rate <= 0) {
      throw new Error(`Invalid ${symbol} rate in response`);
    }
  }
  if (!isIsoDate(data.date)) throw new Error('Invalid date in response');

  return { chf, eur, date: data.date };
}

function replaceConstant(source, pattern, value, label) {
  if (!pattern.test(source)) throw new Error(`Could not find ${label}`);
  return source.replace(pattern, (_match, prefix) => `${prefix}${value};`);
}

async function updateRates({ chf, eur, date }) {
  const [currencyBefore, fxBefore] = await Promise.all([
    readFile(CURRENCY_FILE, 'utf8'),
    readFile(FX_RATES_FILE, 'utf8'),
  ]);

  // Prepare both files before writing, so a missing constant leaves both intact.
  const currencyAfter = replaceConstant(
    currencyBefore,
    /(export const USD_TO_CHF\b[^=;]*=\s*)[^;]+;/,
    String(chf),
    'USD_TO_CHF in src/data/currency.ts',
  );
  let fxAfter = replaceConstant(
    fxBefore,
    /(export const USD_TO_EUR\b[^=;]*=\s*)[^;]+;/,
    String(eur),
    'USD_TO_EUR in src/data/fx-rates.ts',
  );
  fxAfter = replaceConstant(
    fxAfter,
    /(export const FX_UPDATED_AT\b[^=;]*=\s*)[^;]+;/,
    JSON.stringify(date),
    'FX_UPDATED_AT in src/data/fx-rates.ts',
  );

  const changed = [];
  if (currencyAfter !== currencyBefore) {
    await writeFile(CURRENCY_FILE, currencyAfter);
    changed.push('src/data/currency.ts');
  }
  if (fxAfter !== fxBefore) {
    await writeFile(FX_RATES_FILE, fxAfter);
    changed.push('src/data/fx-rates.ts');
  }
  return changed;
}

function checkSyntax(source) {
  // Available in recent Node 22 releases; older versions fall back to date checks.
  if (typeof nodeModule.stripTypeScriptTypes === 'function') {
    nodeModule.stripTypeScriptTypes(source, { mode: 'strip' });
  }
}

async function checkProviders() {
  const entries = await readdir(PROVIDERS_DIR, { withFileTypes: true });
  const files = entries
    .filter((entry) => entry.isFile() && entry.name.endsWith('.ts') && entry.name !== 'index.ts')
    .map((entry) => entry.name)
    .sort();

  const result = { files: files.length, dates: 0, stale: 0, staleFiles: [], errors: [] };
  if (files.length === 0) result.errors.push('No provider files found');

  const now = Date.now();
  for (const file of files) {
    const source = await readFile(join(PROVIDERS_DIR, file), 'utf8');
    try {
      checkSyntax(source);
    } catch (error) {
      result.errors.push(`${file}: does not parse (${error.message})`);
      continue;
    }

    const dates = [...source.matchAll(/\beffectiveDate['"]?\s*:\s*['"`]([^'"`]*)['"`]/g)].map(
      (match) => match[1],
    );
    if (dates.length === 0) {
      result.errors.push(`${file}: no effectiveDate found`);
      continue;
    }

    let staleInFile = 0;
    for (const date of dates) {
      if (!isIsoDate(date)) {
        result.errors.push(`${file}: invalid effectiveDate "${date}"`);
        continue;
      }
      result.dates += 1;
      const ageInDays = Math.floor((now - Date.parse(`${date}T00:00:00Z`)) / DAY_MS);
      if (ageInDays > STALE_AFTER_DAYS) staleInFile += 1;
    }
    if (staleInFile > 0) {
      result.stale += staleInFile;
      result.staleFiles.push(`${file} (${staleInFile})`);
    }
  }
  return result;
}

async function main() {
  let fxStatus = 'skipped (pass --write to update)';

  if (shouldWrite) {
    let rates;
    try {
      rates = await fetchRates();
    } catch (error) {
      console.warn(`Warning: FX rates unavailable: ${error.message}`);
      fxStatus = 'unavailable, existing rates kept';
      if (isStrict) process.exitCode = 1;
    }
    if (rates) {
      const changed = await updateRates(rates);
      const outcome = changed.length > 0 ? `updated ${changed.join(', ')}` : 'already up to date';
      fxStatus = `1 USD = ${rates.chf} CHF = ${rates.eur} EUR (${rates.date}); ${outcome}`;
    }
  }

  const providers = await checkProviders();

  console.log('');
  console.log('TokenMeter data check');
  console.log('-------------------');
  console.log(`FX rates:         ${fxStatus}`);
  console.log(`Provider files:   ${providers.files}`);
  console.log(`Effective dates:  ${providers.dates}`);
  console.log(`Older than ${STALE_AFTER_DAYS}d:   ${providers.stale}`);
  if (providers.staleFiles.length > 0) {
    console.log(`Review:           ${providers.staleFiles.join(', ')}`);
  }
  console.log(`Errors:           ${providers.errors.length}`);

  if (providers.errors.length > 0) {
    for (const error of providers.errors) console.error(`  - ${error}`);
    process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error(`Error: ${error.message}`);
  process.exitCode = 1;
});
