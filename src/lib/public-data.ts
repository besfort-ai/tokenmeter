import { CATALOG_VERIFIED_AT, UNCONFIRMED_LANES } from "@/data/catalog-meta";
import { buildCompareRows, type CompareRow } from "@/data/compare-data";
import { officialSourceFor } from "@/data/source-links";
import type { ProviderSlug } from "@/data/types";
import { applicableVariants } from "@/lib/rates";

/** Indexable pages, as paths below the site root. */
const PAGES = ["", "changelog", "compare", "data", "freshness"];

/**
 * Compare rows with the standard rate in effect on `now`, and the date it took
 * effect. Variants that have ended are dropped. The hour of day is ignored, so a
 * time-of-day lane gets its first published rate, whatever time the site is built.
 */
export function currentCompareRows(now = new Date()): CompareRow[] {
  return buildCompareRows().map((source) => {
    const variants = source.variants?.filter(
      ({ conditions: { until } }) => until === undefined || Date.parse(until) > now.getTime(),
    );
    const row = { ...source, variants };
    const variant = applicableVariants(row, { now })[0];
    if (!variant) return row;
    const { inputUsd, cachedUsd, outputUsd, conditions } = variant;
    const from = conditions.from?.slice(0, 10) ?? "";
    const effectiveDate = from > row.effectiveDate ? from : row.effectiveDate;
    return { ...row, inputUsd, cachedUsd, outputUsd, effectiveDate };
  });
}

export function buildPricesJson(now = new Date()) {
  const unconfirmed = new Set(UNCONFIRMED_LANES.map((lane) => lane.id));
  return {
    verifiedAt: CATALOG_VERIFIED_AT.slice(0, 10),
    unit: "USD per 1M tokens",
    note: "inputUsd, cachedUsd and outputUsd are the standard rates in effect when generated (peak rates for time-of-day pricing). See variants for other conditions and scheduled rates; ended rates are left out. utcExcludedDates lists 2026 holidays only; the DeepSeek peak rate does not apply on later Chinese public holidays either. Rows with confirmedInAudit false were not confirmed on verifiedAt and keep an earlier price. Verify with the provider before purchasing.",
    prices: currentCompareRows(now).map((row) => ({
      id: row.id,
      provider: row.provider,
      model: row.model,
      host: row.host ?? null,
      tier: row.tier,
      inputUsd: row.inputUsd,
      cachedUsd: row.cachedUsd,
      outputUsd: row.outputUsd,
      confidence: row.confidence,
      cachedConfidence: row.cachedConfidence,
      effectiveDate: row.effectiveDate,
      confirmedInAudit: !unconfirmed.has(row.id),
      cacheWriteRates: row.cacheWriteRates ?? [],
      variants: (row.variants ?? []).map(({ label, conditions, inputUsd, cachedUsd, outputUsd }) => ({
        label,
        conditions,
        inputUsd,
        cachedUsd,
        outputUsd,
      })),
      source: officialSourceFor(row.providerSlug as ProviderSlug).href,
    })),
  };
}

export function buildSitemap(origin: string): string {
  const urls = PAGES.map((page) => `  <url><loc>${new URL(page, origin).href}</loc></url>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}
