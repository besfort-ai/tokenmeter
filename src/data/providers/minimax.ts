import type { Provider } from "../types";

export const minimax: Provider = {
  slug: "minimax",
  name: "MiniMax",
  org: "MiniMax AI",
  tagline: "MiniMax M4 ($0.80/$3.10) and M3.1 Flash ($0.15/$0.60) on the direct API; Foundry MiniMax 3 retired November 25.",
  intro: [
    "MiniMax released MiniMax M4 on December 3, 2026 (1M context, $0.80/$0.05/$3.10 per M, with Highspeed at 2x). MiniMax M3.1 Flash remains at $0.15/$0.015/$0.60, and MiniMax M3 sits under Legacy models.",
    "Microsoft Learn's Fireworks catalog (updated November 24, 2026) lists the Fireworks-hosted MiniMax 3 Data Zone pay-per-token lane as retiring November 25, 2026, so it was removed. MiniMax M2.5 and M2.7 retired on November 18, 2026.",
  ],
  entries: [
    {
      model: "MiniMax M4",
      host: "MiniMax direct API",
      tier: "Direct",
      inputUsd: 0.8,
      cachedUsd: 0.05,
      outputUsd: 3.1,
      contextWindow: 1_000_000,
      confidence: "official",
      notes:
        "Flagship model released December 3, 2026. Highspeed is 2x standard. Partner US hosting (api-us.minimax.io) is $1.20/$0.075/$4.65 (1.5x).",
      sourceNote:
        "MiniMax official pricing overview (https://platform.minimax.io/docs/pricing/overview), captured 2026-12-21: MiniMax-M4 $0.80/M input, $0.05/M cache read, $3.10/M output; MiniMax-M4-Highspeed $1.60/$0.10/$6.20.",
      effectiveDate: "2026-12-03",
      variants: [
        {
          label: "Highspeed",
          conditions: { serviceTier: "highspeed" },
          inputUsd: 1.6,
          cachedUsd: 0.1,
          outputUsd: 6.2,
          confidence: "official",
          sourceNote:
            "MiniMax official pricing overview, captured 2026-12-21: MiniMax-M4-Highspeed $1.60/$0.10/$6.20.",
        },
      ],
    },
    {
      model: "MiniMax M3",
      host: "MiniMax direct API",
      tier: "Direct",
      inputUsd: 0.3,
      cachedUsd: 0.06,
      outputUsd: 1.2,
      confidence: "official",
      notes:
        "Current flagship; rates shown are the ≤512K input band — above 512K it bills $0.60/M input, $0.12/M cached, $2.40/M output. The Foundry Data Zone lane is exactly 1.1x these rates. A 'priority' service tier bills 1.5x standard, now modeled below.",
      sourceNote:
        "MiniMax official pricing page (platform.minimax.io/docs/guides/pricing-paygo), captured 2026-07-29: ≤512K input band $0.30/M input, $0.06/M cache read, $1.20/M output; >512K band $0.60/$0.12/$2.40. The page labels these rates 'Permanent 50% off' with the struck-through list price at exactly 2x ($0.60/$0.12/$2.40 for the ≤512K band) and states no end date. Foundry's 'FW MiniMax 3' Data Zone meters are 1.1x the discounted rate, not the list rate. No cache-write dimension is published for M3.",
      effectiveDate: "2026-07-29",
      variants: [
        {
          label: "Priority",
          conditions: { serviceTier: "priority" },
          inputUsd: 0.45,
          cachedUsd: 0.09,
          outputUsd: 1.8,
          confidence: "official",
          sourceNote:
            "MiniMax official pricing page (platform.minimax.io/docs/guides/pricing-paygo), captured 2026-08-15 via direct DOM table read of the page's \"Priority\" tab — a distinct <Tab title=\"Priority*\" id=\"priority\"> panel alongside \"Standard\", confirmed against the page's own embedded source. ≤512K input band: $0.45/M input, $0.09/M cache read, $1.80/M output — exactly 1.5x the current discounted Standard rate, matching the page's own footnote verbatim: \"Priority provides priority admission for faster response times and improved request reliability. Set service_tier to priority to enable it. Pricing is 1.5x standard.\" This Priority tab exists only for MiniMax M3; the MiniMax M2.7 table on the same page has no tab split and no Priority option, so no variant is added to the M2.7 row.",
        },
      ],
    },
    {
      model: "MiniMax M3.1 Flash",
      host: "MiniMax direct API",
      tier: "Direct",
      inputUsd: 0.15,
      cachedUsd: 0.015,
      outputUsd: 0.6,
      contextWindow: 1_000_000,
      confidence: "official",
      notes:
        "API model ID `MiniMax-M3.1-Flash`; MiniMax's API guide says this model does not accept a service-tier parameter.",
      sourceNote:
        "MiniMax's official October 19, 2026 release announcement says M3.1 Flash is available through the MiniMax API and publishes $0.15/M input, $0.60/M output, and $0.015/M cached input. The official pricing overview repeats these rates. MiniMax's OpenAI-compatible API documentation identifies the model ID as `MiniMax-M3.1-Flash`, gives a 1,000,000-token context window, and says this model does not support the `service_tier` field. The October 19 Azure Retail Prices API query for Foundry meters containing `minimax` returned only Fireworks-hosted MiniMax M2.5 and MiniMax 3 Data Zone meters; no M3.1 Flash Foundry meter is listed.",
      effectiveDate: "2026-10-19",
    },
  ],
  quirks: [
    {
      title: "'Permanent 50% off' is still a promo label",
      tone: "warning",
      body: [
        "MiniMax presents M3's rates as a permanent 50% discount, with the list price shown struck through at exactly 2x and no stated end date. Foundry's Data Zone meters track the discounted rate at 1.1x, so if the discount ever lapses, both lanes would move together.",
      ],
    },
  ],
};
