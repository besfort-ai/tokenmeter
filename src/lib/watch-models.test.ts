import assert from "node:assert/strict";
import test from "node:test";

import {
  diffFoundryMeters,
  diffSourceHashes,
  extractProviderUrls,
  formatWatchReport,
  normalizeFoundryItems,
  normalizeHtml,
} from "../../scripts/watch-models.mjs";

test("normalizeHtml strips comments, scripts, styles, tags, and extra whitespace", () => {
  const html = `
    <html>
      <head><style>.a { color: red; }</style><script>window.x = 1;</script></head>
      <body><!-- secret --><h1>Pricing</h1><p>  $2.00&nbsp;per  1M  </p></body>
    </html>
  `;
  assert.equal(normalizeHtml(html), "Pricing $2.00 per 1M");
});

test("diffFoundryMeters detects added, price-changed, and removed meters", () => {
  const prev = normalizeFoundryItems([
    {
      productName: "Azure OpenAI GPT6",
      meterName: "6.2-sol Inp Gl 1M Tokens",
      skuName: "Standard",
      unitOfMeasure: "1M",
      unitPrice: 2.0,
      currencyCode: "USD",
      effectiveStartDate: "2026-11-01T00:00:00Z",
    },
    {
      productName: "Azure Legacy",
      meterName: "Old Model 1M",
      skuName: "Standard",
      unitOfMeasure: "1M",
      unitPrice: 5.0,
      currencyCode: "USD",
      effectiveStartDate: "2025-01-01T00:00:00Z",
    },
  ]);

  const next = normalizeFoundryItems([
    {
      productName: "Azure OpenAI GPT6",
      meterName: "6.2-sol Inp Gl 1M Tokens",
      skuName: "Standard",
      unitOfMeasure: "1M",
      unitPrice: 1.75,
      currencyCode: "USD",
      effectiveStartDate: "2026-12-30T00:00:00Z",
    },
    {
      productName: "Azure OpenAI GPT6",
      meterName: "6.3-luna Inp Gl 1M Tokens",
      skuName: "Standard",
      unitOfMeasure: "1M",
      unitPrice: 0.4,
      currencyCode: "USD",
      effectiveStartDate: "2026-12-30T00:00:00Z",
    },
  ]);

  const diff = diffFoundryMeters(prev, next);
  assert.equal(diff.added.length, 1);
  assert.equal(diff.added[0].meterName, "6.3-luna Inp Gl 1M Tokens");
  assert.equal(diff.changed.length, 1);
  assert.equal(diff.changed[0].beforePrice, 2.0);
  assert.equal(diff.changed[0].afterPrice, 1.75);
  assert.equal(diff.removed.length, 1);
  assert.equal(diff.removed[0].productName, "Azure Legacy");
});

test("diffSourceHashes distinguishes changed and unchanged pages", () => {
  const prev = {
    "https://example.com/a": { hash: "aaa111", length: 10 },
    "https://example.com/b": { hash: "bbb222", length: 20 },
  };
  const next = {
    "https://example.com/a": { hash: "aaa111", length: 10 },
    "https://example.com/b": { hash: "ccc333", length: 25 },
    "https://example.com/c": { hash: "ddd444", length: 30 },
  };
  const diff = diffSourceHashes(prev, next);
  assert.equal(diff.changed.length, 1);
  assert.equal(diff.changed[0].url, "https://example.com/b");
  assert.equal(diff.added.length, 1);
  assert.equal(diff.removed.length, 0);
});

test("extractProviderUrls skips prices.azure.com and strips fragments", () => {
  const src = `
    a: { href: "https://prices.azure.com/api/retail/prices?$filter=..." },
    b: { href: "https://ai.google.dev/gemini-api/docs/pricing#gemini-decision" },
    c: { href: "https://ai.google.dev/gemini-api/docs/pricing" },
    d: { href: "https://docs.x.ai/developers/pricing" },
  `;
  assert.deepEqual(extractProviderUrls(src), [
    "https://ai.google.dev/gemini-api/docs/pricing",
    "https://docs.x.ai/developers/pricing",
  ]);
});

test("formatWatchReport produces clean Markdown with zero em dashes", () => {
  const report = formatWatchReport({
    foundryCount: 120,
    sourceCount: 14,
    foundryDiff: {
      added: [{ key: "Prod | Meter | 1M", unitPrice: 1.5, currencyCode: "USD", effectiveStartDate: "2026-12-30" }],
      changed: [{ key: "Prod | Meter2 | 1M", beforePrice: 2, afterPrice: 1.8, currencyCode: "USD" }],
      removed: [],
    },
    sourceDiff: {
      added: [],
      changed: [{ url: "https://docs.x.ai/developers/pricing", beforeHash: "1111111111aaa", afterHash: "2222222222bbb" }],
      removed: [],
    },
    warnings: ["https://example.com/skip: HTTP 403"],
  });

  assert.match(report, /Added: 1/);
  assert.match(report, /Changed: 1/);
  assert.match(report, /1\.5 USD/);
  assert.match(report, /2 -> 1\.8 USD/);
  assert.match(report, /https:\/\/docs\.x\.ai\/developers\/pricing/);
  assert.equal(report.includes("\u2014"), false);
});
