import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import test from "node:test";

import {
  diffFoundryMeters,
  diffSourceHashes,
  extractProviderUrls,
  fetchSourceHashes,
  formatWatchReport,
  normalizeFoundryItems,
  normalizeHtml,
  sha256Hex,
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

test("normalizeHtml keeps noscript text, where some pages put their price table", () => {
  const html = "<title>Pricing</title><noscript><pre>Input $2.00</pre></noscript><script>x</script>";
  assert.equal(normalizeHtml(html), "Pricing Input $2.00");
});

test("fetchSourceHashes treats a page with too little text as unchecked, even when its hash is unchanged", async () => {
  const thin = "https://example.com/thin";
  const thinNew = "https://example.com/thin-new";
  const full = "https://example.com/full";
  const title = "Pricing page title";
  const fullText = "Input $2.00 ".repeat(200).trim();
  const fetchPage = async (url: string) => new Response(url === full ? fullText : title);
  const prev = { [thin]: { hash: sha256Hex(title), length: title.length } };

  const { hashes, warnings } = await fetchSourceHashes([thin, thinNew, full], prev, fetchPage);

  assert.deepEqual(hashes, {
    [full]: { hash: sha256Hex(fullText), length: fullText.length },
    [thin]: prev[thin],
  });
  assert.equal(warnings.length, 2);
  assert.match(warnings[0], /example\.com\/thin: only 18 characters of text/);
  assert.match(warnings[1], /example\.com\/thin-new: only 18 characters of text/);
});

test("fetchSourceHashes keeps prices after a raw < in Markdown and plain text", async () => {
  const url = "https://example.com/pricing.md";
  const page = (price: string) =>
    `${"Intro text. ".repeat(100)}\n| model-a (<272K context) | ${price} |\n| model-b | $3.00 |\n`;
  const hashOf = async (body: string, type: string) => {
    const fetchPage = async () => new Response(body, { headers: { "content-type": type } });
    const { hashes, warnings } = await fetchSourceHashes([url], {}, fetchPage);
    assert.deepEqual(warnings, []);
    return hashes[url].hash;
  };

  for (const type of ["text/markdown; charset=utf-8", "text/plain"]) {
    const before = await hashOf(page("$5.00"), type);
    assert.notEqual(await hashOf(page("$6.00"), type), before);
    assert.equal(await hashOf(page("$5.00").replaceAll("\n", "\n\n"), type), before);
  }
});

test("fetchSourceHashes strips tags from HTML responses", async () => {
  const url = "https://example.com/pricing";
  const text = "Input $2.00 ".repeat(200).trim();
  const fetchPage = async () =>
    new Response(`<p class="x">${text}</p>`, { headers: { "content-type": "Text/HTML; charset=utf-8" } });
  const { hashes } = await fetchSourceHashes([url], {}, fetchPage);
  assert.deepEqual(hashes[url], { hash: sha256Hex(text), length: text.length });
});

test("the watcher tracks every pricing page that provider files cite", () => {
  // A tracked Markdown version counts for its HTML page. Some notes cite a page without "https://".
  const pageId = (url: string) => url.replace(/^https:\/\//, "").replace(/[/.]+$/, "").replace(/\.md$/, "");
  const tracked = new Set(extractProviderUrls(readFileSync("src/data/source-links.ts", "utf8")).map(pageId));
  const dir = "src/data/providers";
  const cited = new Set<string>();
  for (const file of readdirSync(dir)) {
    const text = readFileSync(`${dir}/${file}`, "utf8");
    for (const [url] of text.matchAll(/(?:[a-z0-9-]+\.)+[a-z]{2,}\/[^\s"'`()<>,;#]*/gi)) {
      if (/pricing/i.test(url)) cited.add(pageId(url));
    }
  }

  assert.ok(cited.has("platform.kimi.ai/docs/pricing/chat-k26"));
  assert.ok(cited.has("developers.openai.com/api/docs/pricing"));
  // Azure serves two versions of this page with different prices, so its hash is not stable.
  // The Foundry meters hold the prices that cite it.
  const coveredByMeters = ["azure.microsoft.com/en-us/pricing/details/azure-openai"];
  assert.deepEqual([...cited].filter((page) => !tracked.has(page)).sort(), coveredByMeters);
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

const noChange = { added: [], changed: [], removed: [] };
const report = (foundry = {}, source = {}, warnings: string[] = []) =>
  formatWatchReport({
    foundryDiff: { ...noChange, ...foundry },
    sourceDiff: { ...noChange, ...source },
    foundryCount: 1,
    sourceCount: 1,
    warnings,
  });

test("formatWatchReport asks for a price comparison before approval when a page or meter changed", () => {
  const page = { url: "https://example.com/pricing", beforeHash: "a".repeat(64), afterHash: "b".repeat(64) };
  const meter = { key: "m", unitPrice: 1, currencyCode: "USD", beforePrice: 1, afterPrice: 2 };
  const reports = [
    report({}, { changed: [page] }),
    report({ added: [meter] }),
    report({ changed: [meter] }),
    report({ removed: [meter] }),
  ];

  for (const text of reports) {
    assert.match(text, /### Before approving/);
    assert.match(text, /src\/data\/providers\//);
    assert.match(text, /separate pull request/);
    assert.doesNotMatch(text, /No price comparison is needed/);
    assert.doesNotMatch(text, /could not check/);
  }
});

test("formatWatchReport gives no all-clear when a source could not be checked", () => {
  const warnings = [
    "https://example.com/pricing: HTTP 403 (kept previous hash if present)",
    "Azure Retail Prices API unavailable: timeout",
  ];
  const reports = [
    report({}, {}, [warnings[0]]),
    report({}, {}, [warnings[1]]),
    report({}, {}, warnings),
  ];

  for (const text of reports) {
    const section = text.slice(text.indexOf("### Before approving"));
    assert.doesNotMatch(section, /No price comparison is needed/);
    assert.doesNotMatch(section, /No tracked pricing page or meter changed/);
    assert.match(section, /could not check every source/);
    assert.match(section, /Open each source under "Fetch Warnings"/);
    assert.match(section, /src\/data\/providers\//);
    assert.doesNotMatch(section, /Open each changed/);
  }
});

test("formatWatchReport asks for changed and unchecked sources when a run has both", () => {
  const page = { url: "https://example.com/pricing", beforeHash: "a".repeat(64), afterHash: "b".repeat(64) };
  const text = report({}, { changed: [page] }, ["https://example.com/other: HTTP 500"]);
  assert.match(text, /Open each changed page/);
  assert.match(text, /Open each source under "Fetch Warnings"/);
});

test("formatWatchReport points to the snapshot diff for the full meter list", () => {
  const added = Array.from({ length: 61 }, (_, i) => ({ key: `m${i}`, unitPrice: 1, currencyCode: "USD" }));
  const text = report({ added });
  assert.match(text, /and 1 more added meters/);
  assert.match(text, /diff of `data\/snapshots\/foundry-meters\.json`/);
});

test("formatWatchReport asks for a price comparison for a newly tracked page", () => {
  const text = report({}, { added: [{ url: "https://example.com/new" }] });
  assert.match(text, /Open each newly tracked page/);
  assert.match(text, /src\/data\/providers\//);
  assert.doesNotMatch(text, /No price comparison is needed/);
});

test("formatWatchReport limits the all-clear to the tracked sources when nothing changed", () => {
  const text = report();
  assert.match(text, /No price comparison is needed for the tracked sources/);
  assert.match(text, /Prices that cite only other pages, .* are not checked/);
  assert.match(text, /Azure OpenAI pricing page is not tracked/);
  assert.match(text, /only after a tab or button is selected/);
  assert.doesNotMatch(text, /separate pull request/);
});
