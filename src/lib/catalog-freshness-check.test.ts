import assert from "node:assert/strict";
import test from "node:test";
import { checkCatalogFreshness } from "../../scripts/check-catalog-freshness.mjs";

const source = 'export const CATALOG_VERIFIED_AT = "2027-01-01T00:00:00Z";\n' +
  "export const FRESHNESS_THRESHOLDS_DAYS = {\n  currentMax: 7,\n  reviewDueMax: 30,\n} as const;\n";

test("a catalog at the freshness limit passes", () => {
  assert.deepEqual(checkCatalogFreshness(source, new Date("2027-01-08T23:59:59Z")), {
    verifiedAt: "2027-01-01",
    ageDays: 7,
    maxDays: 7,
    fresh: true,
  });
});

test("a catalog past the freshness limit fails", () => {
  assert.equal(checkCatalogFreshness(source, new Date("2027-01-09T00:00:00Z")).fresh, false);
});

test("an audit date in the future is rejected", () => {
  assert.throws(() => checkCatalogFreshness(source, new Date("2026-12-31T23:59:59Z")), /in the future/);
});

test("a source without an audit date is rejected", () => {
  assert.throws(() => checkCatalogFreshness("", new Date()), /CATALOG_VERIFIED_AT/);
});
