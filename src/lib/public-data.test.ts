import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { CATALOG_VERIFIED_AT, UNCONFIRMED_LANES } from "@/data/catalog-meta";
import { changelog } from "@/data/changelog";
import { buildCompareRows } from "@/data/compare-data";
import { laneId } from "@/lib/lane-id";
import { providers } from "@/data/providers";
import { buildPricesJson, buildSitemap, currentCompareRows } from "./public-data";

test("prices.json lists every compare lane with USD rates and a source", () => {
  const data = buildPricesJson();

  assert.equal(data.verifiedAt, CATALOG_VERIFIED_AT.slice(0, 10));
  assert.equal(data.unit, "USD per 1M tokens");
  assert.equal(data.prices.length, buildCompareRows().length);
  for (const price of data.prices) {
    assert.ok(price.id && price.model && price.provider);
    assert.equal(typeof price.inputUsd, "number");
    assert.match(price.source, /^https:\/\//);
  }
});

test("prices.json says which years its excluded holiday dates cover", () => {
  const data = buildPricesJson();
  const years = new Set(
    data.prices.flatMap((price) =>
      price.variants.flatMap(({ conditions }) => (conditions.utcExcludedDates ?? []).map((date) => date.slice(0, 4))),
    ),
  );

  assert.deepEqual([...years], ["2026"]);
  assert.match(data.note, /utcExcludedDates lists 2026 holidays only/);
});

test("current rates apply dated changes and do not depend on the hour", () => {
  const price = (id: string, now: string) =>
    buildPricesJson(new Date(now)).prices.find((candidate) => candidate.id.startsWith(id))?.inputUsd;

  assert.equal(price("gemini--gemini-3-8-flash", "2026-12-31T23:59:59Z"), 0.75);
  assert.equal(price("gemini--gemini-3-8-flash", "2027-01-01T00:00:00Z"), 1.5);
  assert.equal(
    price("deepseek--deepseek-v4-1-flash--direct", "2027-01-04T02:00:00Z"),
    price("deepseek--deepseek-v4-1-flash--direct", "2027-01-04T12:00:00Z"),
  );
});

test("compare rows carry the rate in effect and the date it started", () => {
  const rates = (id: string, now: string) => {
    const row = currentCompareRows(new Date(now)).find((candidate) => candidate.id.startsWith(id));
    return [row?.inputUsd, row?.cachedUsd, row?.outputUsd, row?.effectiveDate];
  };

  assert.deepEqual(rates("gemini--gemini-3-8-flash", "2026-12-31T23:59:59Z"), [0.75, 0.075, 3.75, "2026-09-02"]);
  assert.deepEqual(rates("gemini--gemini-3-8-flash", "2027-01-01T00:00:00Z"), [1.5, 0.15, 7.5, "2027-01-01"]);
  assert.deepEqual(rates("gemini--gemini-3-6-flash", "2027-01-01T00:00:00Z"), [1.5, 0.15, 7.5, "2027-01-01"]);
  assert.deepEqual(rates("gemini--gemini-4-carbon", "2027-01-01T00:00:00Z"), [4, 0.2, 20, "2026-12-01"]);
});

test("the home and compare pages use the rates in effect", () => {
  for (const page of ["src/pages/index.astro", "src/pages/compare.astro"]) {
    const source = readFileSync(page, "utf8");
    assert.match(source, /currentCompareRows\(/, page);
    assert.doesNotMatch(source, /buildCompareRows/, page);
  }
});

test("ended rates are left out of prices.json and the compare row details", () => {
  const variants = (id: string, now: string) =>
    buildPricesJson(new Date(now)).prices.find((candidate) => candidate.id.startsWith(id))?.variants ?? [];
  const batch = (now: string) =>
    variants("gemini--gemini-3-8-flash", now)
      .filter((variant) => variant.conditions.serviceTier === "batch")
      .map((variant) => variant.inputUsd);

  // `until` is exclusive, and rates that have not started yet stay listed.
  assert.deepEqual(batch("2026-12-31T23:59:59Z"), [0.375, 0.75]);
  assert.deepEqual(batch("2027-01-01T00:00:00Z"), [0.75]);

  const now = new Date("2027-01-02T12:00:00Z");
  for (const row of currentCompareRows(now)) {
    for (const { conditions, label } of row.variants ?? []) {
      assert.ok(!conditions.until || Date.parse(conditions.until) > now.getTime(), `${row.id} ${label}`);
    }
  }
});

test("the freshness page dates lanes the same way as the compare page", () => {
  const source = readFileSync("src/pages/freshness.astro", "utf8");
  assert.match(source, /const rows = currentCompareRows\(\);/);
});

test("lanes the audit could not confirm exist and are flagged in prices.json", () => {
  const ids = new Set(
    providers.flatMap((provider) => provider.entries.map((entry) => laneId({ providerSlug: provider.slug, ...entry }))),
  );
  for (const lane of UNCONFIRMED_LANES) assert.ok(ids.has(lane.id), lane.id);

  const unconfirmed = new Set(UNCONFIRMED_LANES.map((lane) => lane.id));
  for (const price of buildPricesJson().prices) assert.equal(price.confirmedInAudit, !unconfirmed.has(price.id), price.id);
});

test("the home page counts every price on the unconfirmed list it links to", () => {
  const source = readFileSync("src/pages/index.astro", "utf8");
  assert.match(source, /const unconfirmedCount = UNCONFIRMED_LANES\.length;/);
});

test("the sitemap lists each indexable page once", () => {
  const xml = buildSitemap("https://tokenmeter.besfort.ai");
  const pages = readdirSync("src/pages")
    .filter((file) => file.endsWith(".astro") && file !== "404.astro")
    .map((file) => file.replace(/\.astro$/, "").replace(/^index$/, ""));

  const listed = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  assert.deepEqual(listed.sort(), pages.map((page) => `https://tokenmeter.besfort.ai/${page}`).sort());
});

test("robots.txt points to the sitemap", () => {
  assert.match(readFileSync("public/robots.txt", "utf8"), /^Sitemap: https:\/\/tokenmeter\.besfort\.ai\/sitemap\.xml$/m);
});

test("the social image is a 1200x630 PNG", () => {
  const png = readFileSync("public/og.png");
  assert.equal(png.subarray(1, 4).toString(), "PNG");
  assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630]);
});

test("pages, price data, scripts and the README contain no em dashes", () => {
  const files = (dir: string): string[] =>
    readdirSync(dir).flatMap((name) => {
      const path = join(dir, name);
      return statSync(path).isDirectory() ? files(path) : [path];
    });

  const sources = ["src/pages", "src/layouts", "src/components", "src/data/providers", "scripts"].flatMap(files);
  const offenders = [...sources, "src/data/source-links.ts", "README.md"].filter((path) =>
    readFileSync(path, "utf8").includes(String.fromCharCode(0x2014)),
  );
  assert.deepEqual(offenders, []);
});

test("the changelog entries shown on the site contain no em dashes", () => {
  // The changelog page shows the newest 40 entries.
  const shown = [...changelog].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 40);
  const offenders = shown.filter((entry) => JSON.stringify(entry).includes(String.fromCharCode(0x2014)));
  assert.deepEqual(offenders.map((entry) => entry.title), []);
});
