#!/usr/bin/env node
/**
 * Daily Microsoft Foundry meter and official provider pricing-page watcher.
 *
 * Usage:
 *   node scripts/watch-models.mjs                              Check and print diff summary
 *   node scripts/watch-models.mjs --write                      Also update snapshots in data/snapshots/
 *   node scripts/watch-models.mjs --write --report report.md   Write Markdown report for PR body
 */
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SOURCE_LINKS_FILE = join(ROOT, 'src', 'data', 'source-links.ts');
const SNAPSHOTS_DIR = join(ROOT, 'data', 'snapshots');
const FOUNDRY_SNAPSHOT = join(SNAPSHOTS_DIR, 'foundry-meters.json');
const HASHES_SNAPSHOT = join(SNAPSHOTS_DIR, 'source-hashes.json');

const FOUNDRY_API_URL =
  "https://prices.azure.com/api/retail/prices?$filter=serviceName%20eq%20'Foundry%20Models'%20and%20priceType%20eq%20'Consumption'%20and%20armRegionName%20eq%20'eastus2'";
const MAX_PAGES = 15;
const FETCH_TIMEOUT_MS = 10_000;
const MAX_REPORT_ITEMS = 60;
// A page with less text than this cannot hold a price table, for example when only its title is readable.
const MIN_PAGE_TEXT_LENGTH = 1_000;

function isAsciiWhitespace(ch) {
  return ch === ' ' || ch === '\t' || ch === '\n' || ch === '\r' || ch === '\f';
}

function findBlockEnd(lower, openEnd, tagName) {
  const needle = `</${tagName}`;
  let idx = openEnd + 1;
  while (idx < lower.length) {
    const found = lower.indexOf(needle, idx);
    if (found === -1) return lower.length;
    let after = found + needle.length;
    while (after < lower.length && isAsciiWhitespace(lower[after])) after++;
    if (after < lower.length && lower[after] === '>') return after + 1;
    idx = found + needle.length;
  }
  return lower.length;
}

/**
 * Strip scripts, styles, comments, and HTML tags, then collapse whitespace so
 * cosmetic markup changes do not trigger false diffs. Text in `noscript` stays,
 * because the Gemini pricing page has its price tables only there.
 */
export function normalizeHtml(html) {
  const input = String(html ?? '');
  const lower = input.toLowerCase();
  const out = [];
  let i = 0;

  while (i < input.length) {
    const lt = input.indexOf('<', i);
    if (lt === -1) {
      out.push(input.slice(i));
      break;
    }
    if (lt > i) out.push(input.slice(i, lt));

    if (lower.startsWith('<!--', lt)) {
      const end = input.indexOf('-->', lt + 4);
      i = end === -1 ? input.length : end + 3;
      out.push(' ');
      continue;
    }

    const gt = input.indexOf('>', lt + 1);
    if (gt === -1) break;

    let nameStart = lt + 1;
    while (nameStart < gt && isAsciiWhitespace(lower[nameStart])) nameStart++;
    let nameEnd = nameStart;
    while (
      nameEnd < gt &&
      !isAsciiWhitespace(lower[nameEnd]) &&
      lower[nameEnd] !== '/'
    ) {
      nameEnd++;
    }
    const tagName = lower.slice(nameStart, nameEnd);

    if (tagName === 'script' || tagName === 'style') {
      i = findBlockEnd(lower, gt, tagName);
    } else {
      i = gt + 1;
    }
    out.push(' ');
  }

  return collapseWhitespace(out.join('').replace(/&nbsp;/gi, ' '));
}

function collapseWhitespace(text) {
  return text.replace(/\s+/g, ' ').trim();
}

/**
 * Only HTML has tags to strip. In Markdown and plain text, a `<` can be part of
 * a price row, such as "(<272K context)", so that text is kept as it is.
 */
function normalizePage(body, contentType) {
  return /html/i.test(contentType ?? '') ? normalizeHtml(body) : collapseWhitespace(body);
}

export function sha256Hex(text) {
  return createHash('sha256').update(text, 'utf8').digest('hex');
}

export function meterKey(item) {
  return `${item.productName ?? ''} | ${item.meterName ?? ''} | ${item.unitOfMeasure ?? ''}`;
}

export function normalizeFoundryItems(items) {
  const map = new Map();
  for (const item of items) {
    const key = meterKey(item);
    map.set(key, {
      productName: String(item.productName ?? ''),
      meterName: String(item.meterName ?? ''),
      skuName: String(item.skuName ?? ''),
      unitOfMeasure: String(item.unitOfMeasure ?? ''),
      unitPrice: Number(item.unitPrice ?? 0),
      currencyCode: String(item.currencyCode ?? 'USD'),
      effectiveStartDate: String(item.effectiveStartDate ?? ''),
    });
  }
  const sorted = {};
  for (const key of [...map.keys()].sort((a, b) => a.localeCompare(b))) {
    sorted[key] = map.get(key);
  }
  return sorted;
}

export function diffFoundryMeters(prev = {}, next = {}) {
  const added = [];
  const removed = [];
  const changed = [];

  for (const [key, item] of Object.entries(next)) {
    if (!(key in prev)) {
      added.push({ key, ...item });
    } else if (
      prev[key].unitPrice !== item.unitPrice ||
      prev[key].currencyCode !== item.currencyCode ||
      prev[key].effectiveStartDate !== item.effectiveStartDate
    ) {
      changed.push({
        key,
        beforePrice: prev[key].unitPrice,
        afterPrice: item.unitPrice,
        currencyCode: item.currencyCode,
        beforeEffective: prev[key].effectiveStartDate,
        afterEffective: item.effectiveStartDate,
      });
    }
  }

  for (const [key, item] of Object.entries(prev)) {
    if (!(key in next)) {
      removed.push({ key, ...item });
    }
  }

  return { added, changed, removed };
}

export function diffSourceHashes(prev = {}, next = {}) {
  const changed = [];
  const added = [];
  const removed = [];

  for (const [url, entry] of Object.entries(next)) {
    if (!(url in prev)) {
      added.push({ url, hash: entry.hash });
    } else if (prev[url].hash !== entry.hash) {
      changed.push({ url, beforeHash: prev[url].hash, afterHash: entry.hash });
    }
  }

  for (const url of Object.keys(prev)) {
    if (!(url in next)) {
      removed.push({ url });
    }
  }

  return { added, changed, removed };
}

/**
 * @param {{ foundryDiff: any, sourceDiff: any, foundryCount: number, sourceCount: number, warnings?: string[] }} run
 */
export function formatWatchReport({ foundryDiff, sourceDiff, foundryCount, sourceCount, warnings = [] }) {
  const lines = [
    '## Automated Daily Update Report',
    '',
    `Tracked **${foundryCount}** Microsoft Foundry meters (eastus2, Consumption) and **${sourceCount}** official provider pricing pages.`,
    '',
    '### Microsoft Foundry Meters',
    `- Added: ${foundryDiff.added.length}`,
    `- Changed: ${foundryDiff.changed.length}`,
    `- Removed: ${foundryDiff.removed.length}`,
  ];

  if (foundryDiff.added.length > 0) {
    lines.push('', '#### Added Meters');
    for (const item of foundryDiff.added.slice(0, MAX_REPORT_ITEMS)) {
      lines.push(`- \`${item.key}\`: ${item.unitPrice} ${item.currencyCode} (effective ${item.effectiveStartDate || 'unknown'})`);
    }
    if (foundryDiff.added.length > MAX_REPORT_ITEMS) {
      lines.push(`- ...and ${foundryDiff.added.length - MAX_REPORT_ITEMS} more added meters.`);
    }
  }

  if (foundryDiff.changed.length > 0) {
    lines.push('', '#### Changed Meters');
    for (const item of foundryDiff.changed.slice(0, MAX_REPORT_ITEMS)) {
      lines.push(`- \`${item.key}\`: ${item.beforePrice} -> ${item.afterPrice} ${item.currencyCode}`);
    }
    if (foundryDiff.changed.length > MAX_REPORT_ITEMS) {
      lines.push(`- ...and ${foundryDiff.changed.length - MAX_REPORT_ITEMS} more changed meters.`);
    }
  }

  if (foundryDiff.removed.length > 0) {
    lines.push('', '#### Removed Meters');
    for (const item of foundryDiff.removed.slice(0, MAX_REPORT_ITEMS)) {
      lines.push(`- \`${item.key}\``);
    }
    if (foundryDiff.removed.length > MAX_REPORT_ITEMS) {
      lines.push(`- ...and ${foundryDiff.removed.length - MAX_REPORT_ITEMS} more removed meters.`);
    }
  }

  lines.push(
    '',
    '### Provider Pricing Pages',
    `- Added: ${sourceDiff.added.length}`,
    `- Changed: ${sourceDiff.changed.length}`,
    `- Removed: ${sourceDiff.removed.length}`,
  );

  if (sourceDiff.changed.length > 0) {
    lines.push('', '#### Changed Pages');
    for (const item of sourceDiff.changed) {
      lines.push(`- ${item.url} (\`${item.beforeHash.slice(0, 10)}\` -> \`${item.afterHash.slice(0, 10)}\`)`);
    }
  }

  if (sourceDiff.added.length > 0) {
    lines.push('', '#### Newly Tracked Pages');
    for (const item of sourceDiff.added) {
      lines.push(`- ${item.url}`);
    }
  }

  if (warnings.length > 0) {
    lines.push('', '### Fetch Warnings');
    for (const warning of warnings) {
      lines.push(`- ${warning}`);
    }
  }

  const pagesChanged = sourceDiff.changed.length > 0;
  const pagesAdded = sourceDiff.added.length > 0;
  const metersChanged = foundryDiff.added.length + foundryDiff.changed.length + foundryDiff.removed.length > 0;
  // A source that could not be fetched or read keeps its old snapshot, so it never shows up as a change.
  const hasUncheckedSources = warnings.length > 0;

  lines.push('', '### Before approving');
  if (pagesChanged || pagesAdded || metersChanged || hasUncheckedSources) {
    lines.push('This pull request updates exchange rates and snapshots only. It does not update prices.', '');
    if (hasUncheckedSources) {
      lines.push(
        'This run could not check every source. Prices at the sources under "Fetch Warnings" may have changed, even though no change is listed for them.',
        '',
      );
    }

    const steps = [];
    if (pagesChanged) steps.push('Open each changed page listed above.');
    if (pagesAdded) {
      steps.push('Open each newly tracked page listed above. It has no earlier snapshot, so this run cannot tell whether it changed.');
    }
    if (metersChanged) {
      steps.push(
        `Open the diff of \`data/snapshots/foundry-meters.json\` for the full list of changed meters. Each list above stops at ${MAX_REPORT_ITEMS} meters.`,
      );
    }
    if (hasUncheckedSources) {
      steps.push('Open each source under "Fetch Warnings". The links are in `src/data/source-links.ts`.');
    }
    steps.push(
      'Compare the prices with `src/data/providers/`, following "Updating Models and Prices" in `AGENTS.md`.',
      'If every price matches, approve this pull request.',
      'If a price differs, or you cannot verify it, do not approve yet. Fix the price, or record why it cannot be confirmed, in a separate pull request from `main`. Approve this one after that merges. Do not commit to this branch, because the next run overwrites it.',
    );
    lines.push('A person or a coding agent can do these steps:', '');
    steps.forEach((step, index) => lines.push(`${index + 1}. ${step}`));
  } else {
    lines.push(
      'No price comparison is needed for the tracked sources. No tracked pricing page or meter changed.',
      '',
      'Prices that cite only other pages, such as model pages and announcements, are not checked by this run. Neither are prices that a page shows only after a tab or button is selected, such as Mistral batch prices. The tracked pages are listed in `src/data/source-links.ts`. The Azure OpenAI pricing page is not tracked, because the Foundry meters cover the prices that cite it.',
    );
  }
  return lines.join('\n') + '\n';
}

export function extractProviderUrls(sourceText) {
  const urls = new Set();
  for (const match of sourceText.matchAll(/href:\s*"([^"]+)"/g)) {
    const raw = match[1];
    try {
      const parsed = new URL(raw);
      if (parsed.protocol !== 'https:') continue;
      if (parsed.hostname === 'prices.azure.com') continue;
      parsed.hash = '';
      urls.add(parsed.toString());
    } catch {
      continue;
    }
  }
  return [...urls].sort((a, b) => a.localeCompare(b));
}

async function readJsonOrDefault(filePath, fallback) {
  try {
    return JSON.parse(await readFile(filePath, 'utf8'));
  } catch (err) {
    if (err && err.code === 'ENOENT') return fallback;
    throw err;
  }
}

async function fetchFoundryMeters() {
  const items = [];
  let url = FOUNDRY_API_URL;
  for (let page = 0; page < MAX_PAGES && url; page++) {
    const res = await fetch(url, {
      headers: { accept: 'application/json' },
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
    if (!res.ok) throw new Error(`Azure Retail Prices API HTTP ${res.status}`);
    const data = await res.json();
    if (Array.isArray(data.Items)) items.push(...data.Items);
    const nextLink = data.NextPageLink || null;
    if (!nextLink) {
      url = null;
    } else {
      try {
        const parsedNext = new URL(nextLink);
        url =
          parsedNext.protocol === 'https:' &&
          parsedNext.hostname === 'prices.azure.com'
            ? parsedNext.toString()
            : null;
      } catch {
        url = null;
      }
    }
  }
  return normalizeFoundryItems(items);
}

/**
 * @typedef {Record<string, { hash: string, length: number }>} SourceHashes
 * @param {string[]} urls
 * @param {SourceHashes} prevHashes
 * @param {(url: string, init?: RequestInit) => Promise<Response>} fetchPage
 * @returns {Promise<{ hashes: SourceHashes, warnings: string[] }>}
 */
export async function fetchSourceHashes(urls, prevHashes, fetchPage = fetch) {
  const next = {};
  const warnings = [];
  for (const url of urls) {
    try {
      const res = await fetchPage(url, {
        headers: {
          'user-agent': 'TokenMeter-Watcher/1.0 (+https://tokenmeter.besfort.ai)',
          accept: 'text/html,application/xhtml+xml,text/plain;q=0.9,*/*;q=0.8',
        },
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      });
      if (!res.ok) {
        warnings.push(`${url}: HTTP ${res.status} (kept previous hash if present)`);
        if (prevHashes[url]) next[url] = prevHashes[url];
        continue;
      }
      const normalized = normalizePage(await res.text(), res.headers.get('content-type'));
      if (normalized.length < MIN_PAGE_TEXT_LENGTH) {
        warnings.push(
          `${url}: only ${normalized.length} characters of text, too little for a price table (kept previous hash if present)`,
        );
        if (prevHashes[url]) next[url] = prevHashes[url];
        continue;
      }
      next[url] = {
        hash: sha256Hex(normalized),
        length: normalized.length,
      };
    } catch (err) {
      warnings.push(`${url}: ${err.message} (kept previous hash if present)`);
      if (prevHashes[url]) next[url] = prevHashes[url];
    }
  }
  const sorted = {};
  for (const url of Object.keys(next).sort((a, b) => a.localeCompare(b))) {
    sorted[url] = next[url];
  }
  return { hashes: sorted, warnings };
}

function parseArgs(argv) {
  const write = argv.includes('--write');
  let reportPath = null;
  const idx = argv.indexOf('--report');
  if (idx !== -1 && argv[idx + 1]) reportPath = argv[idx + 1];
  return { write, reportPath };
}

async function main() {
  const { write, reportPath } = parseArgs(process.argv.slice(2));
  const warnings = [];

  const prevFoundry = await readJsonOrDefault(FOUNDRY_SNAPSHOT, {});
  const prevHashes = await readJsonOrDefault(HASHES_SNAPSHOT, {});

  let nextFoundry = prevFoundry;
  try {
    nextFoundry = await fetchFoundryMeters();
  } catch (err) {
    warnings.push(`Azure Retail Prices API unavailable: ${err.message}`);
  }

  const sourceLinksText = await readFile(SOURCE_LINKS_FILE, 'utf8');
  const urls = extractProviderUrls(sourceLinksText);
  const { hashes: nextHashes, warnings: sourceWarnings } = await fetchSourceHashes(urls, prevHashes);
  warnings.push(...sourceWarnings);

  const foundryDiff = diffFoundryMeters(prevFoundry, nextFoundry);
  const sourceDiff = diffSourceHashes(prevHashes, nextHashes);

  if (write) {
    await mkdir(SNAPSHOTS_DIR, { recursive: true });
    await writeFile(FOUNDRY_SNAPSHOT, JSON.stringify(nextFoundry, null, 2) + '\n', 'utf8');
    await writeFile(HASHES_SNAPSHOT, JSON.stringify(nextHashes, null, 2) + '\n', 'utf8');
  }

  const report = formatWatchReport({
    foundryDiff,
    sourceDiff,
    foundryCount: Object.keys(nextFoundry).length,
    sourceCount: Object.keys(nextHashes).length,
    warnings,
  });

  if (reportPath) {
    await mkdir(dirname(resolve(reportPath)), { recursive: true });
    await writeFile(reportPath, report, 'utf8');
  }

  console.log(report);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((err) => {
    console.error(`Error: ${err.message}`);
    process.exitCode = 1;
  });
}
