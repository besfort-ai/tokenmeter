import type { Provider } from "../types";

export const xai: Provider = {
  slug: "xai",
  name: "Grok",
  org: "xAI",
  tagline: "Grok 4.7 is GA on Microsoft Foundry Global and US Data Zone, at the same rates as xAI Direct.",
  intro: [
    "xAI released Grok 4.7 on 2026-09-21 (500K context, $2/$0.50/$6 short, $4/$1/$12 at 200K+). Batch API is 20% off standard, Priority is 2x, and the US regional endpoint (us.api.grok.com) adds 10% on grok-4.7 and grok-4.6. Grok 4.7 Fast is exclusive to Grok Build and unavailable on the public API.",
    "Microsoft Foundry made Grok 4.7 generally available on October 6 in Global Standard and US Data Zone Standard, with a 500K context window. Foundry's rates follow the same short- and long-context schedule as xAI Direct, with the documented 1.1x US Data Zone premium. Azure Retail Prices now lists Grok 4.7 token meters effective October 1, confirming these lanes; it also publishes separate EU and US Government Data Zone rates whose deployment support is not stated in the launch article.",
    "Grok 4.6 rows were removed: Grok 4.7 has the same price on every lane. Grok 4.5 stays as the Direct lane with the cheapest cache reads ($0.30/M), and Grok-4.3 and Grok 4.1 Fast remain the low-cost Foundry options.",
  ],
  entries: [
    {
      model: "Grok 4.7",
      host: "xAI direct API",
      tier: "Direct",
      inputUsd: 2.0,
      cachedUsd: 0.5,
      outputUsd: 6.0,
      contextWindow: 500_000,
      confidence: "official",
      notes:
        "xAI's current flagship for coding and knowledge work, released 2026-09-21. Standard rates are $2/$0.50/$6 per M; requests at or above 200K prompt tokens use the separate long-context lane below. xAI also announces a faster variant at twice the price, but does not expose it as a separate token table on the official pricing page.",
      sourceNote:
        "xAI's official Grok 4.7 announcement (x.ai/news/grok-4-7), published and captured 2026-09-21, states that the model is available through the Grok API from $2/M input and $6/M output, with $0.50/M cached input and a 500K context window. The official model page (docs.x.ai/developers/models/grok-4.7) confirms the same model identity, context and cache rate; xAI's pricing page (docs.x.ai/developers/pricing) publishes the $4/$1/$12 long-context band for requests at or above 200K prompt tokens. Microsoft's October 6 Foundry launch separately publishes the Global Standard and US Data Zone rates; the Azure Retail Prices feed captured 2026-10-10 now lists the corresponding Foundry meters effective 2026-10-01.",
      effectiveDate: "2026-09-21",
    },
    {
      model: "Grok 4.7 Long Context",
      host: "xAI direct API",
      tier: "Direct",
      inputUsd: 4.0,
      cachedUsd: 1.0,
      outputUsd: 12.0,
      contextWindow: 500_000,
      confidence: "official",
      notes:
        "Long-context pricing band for requests at or above 200K prompt tokens. This is a separate comparison lane so the site does not confuse a workload's cumulative monthly input volume with one prompt's context length.",
      sourceNote:
        "xAI's official pricing page (docs.x.ai/developers/pricing), captured 2026-09-21, publishes Grok 4.7 at $4/M input, $1/M cached input and $12/M output for the long-context band beginning at 200K prompt tokens. The model page (docs.x.ai/developers/models/grok-4.7) confirms the 500K context window. Microsoft's October 6 Foundry launch separately publishes Global Standard and US Data Zone rates; the Azure Retail Prices feed captured 2026-10-10 now lists the corresponding Foundry meters effective 2026-10-01.",
      effectiveDate: "2026-09-21",
    },
    {
      model: "Grok 4.7",
      tier: "Global",
      inputUsd: 2.0,
      cachedUsd: 0.5,
      outputUsd: 6.0,
      contextWindow: 500_000,
      confidence: "official",
      notes:
        "Microsoft Foundry Global Standard, generally available from October 6. Prompts under 200K tokens use the short-context rates; longer prompts use the separate lane below.",
      sourceNote:
        "Microsoft's Foundry blog, published 2026-10-06 and captured 2026-10-09, lists Grok 4.7 Global Standard at $2/M input, $0.50/M cached input and $6/M output for prompts under 200K tokens, with a 500K context window. The Azure Retail Prices Foundry feed captured 2026-10-10 lists the matching Global input, cached-input and output meters effective 2026-10-01.",
      effectiveDate: "2026-10-06",
    },
    {
      model: "Grok 4.7 Long Context",
      tier: "Global",
      inputUsd: 4.0,
      cachedUsd: 1.0,
      outputUsd: 12.0,
      contextWindow: 500_000,
      confidence: "official",
      notes:
        "Microsoft Foundry Global Standard long-context rates for prompts of 200K tokens or more.",
      sourceNote:
        "Microsoft's Foundry blog, published 2026-10-06 and captured 2026-10-09, lists Grok 4.7 Global Standard at $4/M input, $1/M cached input and $12/M output for prompts of 200K tokens or more, with a 500K context window. The Azure Retail Prices Foundry feed captured 2026-10-10 lists the matching long-context Global input, cached-input and output meters effective 2026-10-01.",
      effectiveDate: "2026-10-06",
    },
    {
      model: "Grok 4.7",
      tier: "DataZone",
      inputUsd: 2.2,
      cachedUsd: 0.55,
      outputUsd: 6.6,
      contextWindow: 500_000,
      confidence: "official",
      notes:
        "Microsoft Foundry US Data Zone Standard, generally available from October 6. The listed rates are 1.1x Global Standard; longer prompts use the separate lane below.",
      sourceNote:
        "Microsoft's Foundry blog, published 2026-10-06 and captured 2026-10-09, lists Grok 4.7 US Data Zone Standard at $2.20/M input, $0.55/M cached input and $6.60/M output for prompts under 200K tokens. The Azure Retail Prices Foundry feed captured 2026-10-10 lists the matching commercial-US Data Zone meters effective 2026-10-01. It also publishes separate EU and US Government Data Zone rates; see the provider note because those deployment combinations are not stated in Microsoft's launch article.",
      effectiveDate: "2026-10-06",
    },
    {
      model: "Grok 4.7 Long Context",
      tier: "DataZone",
      inputUsd: 4.4,
      cachedUsd: 1.1,
      outputUsd: 13.2,
      contextWindow: 500_000,
      confidence: "official",
      notes:
        "Microsoft Foundry US Data Zone Standard long-context rates for prompts of 200K tokens or more; 1.1x the Global Standard rate.",
      sourceNote:
        "Microsoft's Foundry blog, published 2026-10-06 and captured 2026-10-09, lists Grok 4.7 US Data Zone Standard at $4.40/M input, $1.10/M cached input and $13.20/M output for prompts of 200K tokens or more. The Azure Retail Prices Foundry feed captured 2026-10-10 lists the matching long-context Data Zone input, cached-input and output meters effective 2026-10-01.",
      effectiveDate: "2026-10-06",
    },
    {
      model: "Grok 4.5",
      host: "xAI direct API",
      tier: "Direct",
      inputUsd: 2.0,
      cachedUsd: 0.3,
      outputUsd: 6.0,
      contextWindow: 500_000,
      confidence: "official",
      notes: "Flagship. All rates double for requests with ≥200K prompt tokens ($4 input / $12 output).",
      sourceNote:
        "xAI's official Grok 4.5 model page: $2/M input, $0.30/M cached input, $6/M output, and 500K context; captured 2026-07-21.",
      effectiveDate: "2026-07-21",
    },
    {
      model: "Grok-4.3",
      tier: "Global",
      inputUsd: 1.25,
      cachedUsd: 0.2,
      outputUsd: 2.5,
      confidence: "official",
      notes: "Newest Grok on Foundry; cached-input meter now published. Long-context (≥200K prompt) meters bill at 2x, including cached input at $0.40/M.",
      sourceNote:
        "Input $1.25/M and output $2.50/M from the Foundry Models pricing page. Cached input from the Azure Retail Prices API meter named bare '4.3' — a 'grok' meterName search misses it — 'Cached Inp Glbl' at $0.0002/1K ($0.20/M), effective 2026-05-01, captured 2026-07-23; matches xAI's direct Grok 4.3 docs. Long-context 'L' meters exist at 2x ($2.50 in / $5.00 out / $0.40 cached).",
      effectiveDate: "2026-07-23",
    },
    {
      model: "Grok-4.3",
      tier: "DataZone",
      inputUsd: 1.375,
      cachedUsd: 0.22,
      outputUsd: 2.75,
      confidence: "official",
      notes: "Data Zone premium: exactly 1.1x the Global rate on all three meters. Long-context (≥200K prompt) DZ meters also exist, billing at $2.75 in / $5.50 out / $0.44 cached per M.",
      sourceNote:
        "Azure Retail Prices API '4.3 Inp/Cached Inp/Outp DZ' meters, effective 2026-05-01, captured 2026-07-26: $1.375/M input, $0.22/M cached input, $2.75/M output — a clean 1.1x the tracked Global rate ($1.25/$0.20/$2.50). Long-context 'L' DZ meters re-verified 2026-07-28: '4.3 Inp DZ L Tokens' $0.00275/1K ($2.75/M), '4.3 Cached Inp DZ L Tokens' $0.00044/1K ($0.44/M), '4.3 Outp DZ L Tokens' $0.0055/1K ($5.50/M) — matching the Global long-context row's 2x pattern at the same 1.1x DZ premium.",
      effectiveDate: "2026-07-26",
    },
    {
      model: "Grok 4.1 Fast",
      tier: "Global",
      inputUsd: 0.2,
      cachedUsd: null,
      outputUsd: 0.5,
      confidence: "official",
      notes: "Cheap fast tier on Foundry.",
      sourceNote: "Microsoft Foundry Models pricing page (Grok tab), captured 2026-07-19.",
      effectiveDate: "2026-07-19",
    },
  ],
  quirks: [
    {
      title: "Grok 4.7 Data Zone rates vary by region",
      tone: "info",
      body: [
        "The Azure Retail Prices feed lists Grok 4.7 Data Zone meters effective 2026-10-01 at $2.20/$0.55/$6.60 per M (short context) and $4.40/$1.10/$13.20 (long context) for commercial US regions. It also lists EU Data Zone rates of $2.40/$0.60/$7.20 and $4.80/$1.20/$14.40, plus US Government Data Zone rates of $2.75/$0.6875/$8.25 and $5.50/$1.375/$16.50. Microsoft's launch article confirms Global and commercial US Data Zone deployments only, so the comparison keeps those documented lanes while the other region prices await deployment confirmation.",
      ],
    },
    {
      title: "Grok 4.5 remains Direct-only",
      tone: "warning",
      body: [
        "Use xAI's Direct API for Grok 4.5. Microsoft Foundry lists Grok 4.7 in Global and US Data Zone Standard; do not confuse those lanes with availability of the 4.5 model.",
      ],
    },
    {
      title: "Grok-4.3 now has a Foundry cache meter",
      tone: "info",
      body: [
        "The Azure Retail Prices API now publishes a cached-input meter for Grok-4.3 at $0.20 / CHF 0.16 per M (effective 2026-05-01, surfaced on the 2026-07-23 recheck), matching xAI's direct Grok 4.3 cache rate. The meter is named bare '4.3', so a 'grok' search misses it. Grok 4.1 Fast still shows no cached column on Foundry.",
      ],
    },
    {
      title: "Long-context surcharge on the direct API",
      tone: "warning",
      body: [
        "On xAI's API, requests at or above 200K prompt tokens double every meter: $4 / CHF 3.22 input and $12 / CHF 9.66 output per M. The 500K window is usable, but the second half of it bills at 2x.",
      ],
    },
  ],
};
