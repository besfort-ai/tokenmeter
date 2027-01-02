import type { Provider } from "../types";

const CAPTURED = "2026-07-11";

export const glm: Provider = {
  slug: "glm",
  name: "GLM",
  org: "Zhipu / Z.ai",
  tagline: "GLM-5.4 ($1.40/$4.40) joins Z.ai direct; GLM-5.3 remains the Fireworks-hosted Foundry lane.",
  intro: [
    "GLM-5.3-Flash remains the cheapest 5.x multimodal direct lane: Z.ai's native model is listed at $0.15/M input, $0.03/M cached input and $0.50/M output. Its faster FlashX sibling is now live at $0.37/$0.075/$1.25 and keeps the same 1M-token window and 128K max output. Flash remains 50% off only in the historical launch window already modeled below; FlashX is a separate direct API variant with no Foundry meter.",
    "GLM-5.3 is now also resold through Fireworks on Microsoft Foundry: Global is $1.75/$0.325/$5.50 per M and Data Zone is $2.10/$0.39/$6.60 (input/cached/output). Z.ai direct remains $1.40/$0.26/$4.40, and the model keeps a 1M-token window with 128K max output and always-enabled reasoning, three effort levels (low, high, max) rather than an on/off toggle.",
    "Z.ai direct still prices GLM-5.1 and GLM-5.2 at the same $1.40/$0.26/$4.40 as GLM-5.3, so those older rows were removed. The original GLM-5 remains the cheapest full-size direct lane at $1.00/$0.20/$3.20, with a 200K window.",
    "Microsoft Learn lists Fireworks pay-per-token GLM-5, GLM-5.1, and GLM-5.2 on Foundry as retired on June 2, August 7, and October 8, 2026, respectively. GLM-5.3 replaces them there. Their older retail meters remain in the Azure price feed, but the catalog no longer lists them as deployable Foundry lanes.",
  ],
  entries: [
    {
      model: "GLM 5.3",
      host: "Fireworks-hosted",
      tier: "Global",
      inputUsd: 1.75,
      cachedUsd: 0.325,
      outputUsd: 5.5,
      contextWindow: 1_000_000,
      maxOutput: 128_000,
      confidence: "official",
      notes:
        "New Fireworks-hosted Global lane. Its 1.25x markup over Z.ai direct applies to input, cached input and output alike.",
      sourceNote:
        "Azure Retail Prices API, serviceName 'Foundry Models', productName 'Azure Fireworks Models', captured 2026-09-10: effective 2026-09-01 meters 'FW GLM 5.3 Inp Tokens' $0.00175/1K ($1.75/M), 'FW GLM 5.3 Cd Inp Tokens' $0.000325/1K ($0.325/M), and 'FW GLM 5.3 Opt Tokens' $0.0055/1K ($5.50/M), grouped consistently across 36 regions. Z.ai's official GLM-5.3 guide confirms the 1M-token context window and 128K maximum output.",
      effectiveDate: "2026-09-01",
    },
    {
      model: "GLM 5.3",
      host: "Fireworks-hosted",
      tier: "DataZone",
      inputUsd: 2.1,
      cachedUsd: 0.39,
      outputUsd: 6.6,
      contextWindow: 1_000_000,
      maxOutput: 128_000,
      confidence: "official",
      notes:
        "Fireworks-hosted Data Zone lane. The new model's Data Zone meter group is 1.20x its Global rate, not the older 1.10x pattern used by GLM 5/5.1/5.2.",
      sourceNote:
        "Azure Retail Prices API, serviceName 'Foundry Models', productName 'Azure Fireworks Models', captured 2026-09-10: effective 2026-09-01 meters 'FW GLM 5.3 DZ Inp Tokens' $0.0021/1K ($2.10/M), 'FW GLM 5.3 DZ Cd Inp Tokens' $0.00039/1K ($0.39/M), and 'FW GLM 5.3 DZ Opt Tokens' $0.0066/1K ($6.60/M), grouped consistently across 23 US/EU Data Zone regions. Z.ai's official GLM-5.3 guide confirms the 1M-token context window and 128K maximum output.",
      effectiveDate: "2026-09-01",
    },
    {
      model: "GLM-5.3-Flash",
      host: "Fireworks-hosted",
      tier: "Global",
      inputUsd: 0.188,
      cachedUsd: 0.038,
      outputUsd: 0.625,
      contextWindow: 1_000_000,
      confidence: "official",
      notes:
        "New Fireworks-hosted Microsoft Foundry Global lane for the multimodal Flash model. The Foundry rate is separate from Fireworks' direct serverless price.",
      sourceNote:
        "Azure Retail Prices API, productName 'Azure Fireworks Models', captured 2026-09-17: effective 2026-09-01 meters 'FW GLM-5.3-Flash Gl Inp Tokens' $0.000188/1K ($0.188/M), 'FW GLM-5.3-Flash Gl Cd Inp Tokens' $0.000038/1K ($0.038/M), and 'FW GLM-5.3-Flash Gl Opt Tokens' $0.000625/1K ($0.625/M), uniform across 20 commercial Global regions. Fireworks' official model page identifies GLM 5.3 Flash as a ready serverless multimodal model with a 1.04M-token context and direct $0.15/$0.03/$0.50 per M rates; this row is the separately metered Foundry resale lane.",
      effectiveDate: "2026-09-01",
    },
    {
      model: "GLM-5",
      host: "Z.ai direct API",
      tier: "Direct",
      inputUsd: 1.0,
      cachedUsd: 0.2,
      outputUsd: 3.2,
      contextWindow: 200_000,
      maxOutput: 128_000,
      confidence: "official",
      notes: "Z.ai publishes a cached-input rate for GLM-5 ($0.20/M). Cached-input storage is currently free for a limited time, a billing dimension this catalog does not model.",
      sourceNote:
        "Z.ai official pricing page, captured 2026-07-25: input $1, cached input $0.2, output $3.2 per 1M tokens. Model page lists a 200K window and 128K max output. The 'Limited-time Free' marker on that page applies only to the separate Cached Input Storage column, not to these rates.",
      effectiveDate: CAPTURED,
    },
    {
      model: "GLM-5.4",
      host: "Z.ai direct API",
      tier: "Direct",
      inputUsd: 1.4,
      cachedUsd: 0.26,
      outputUsd: 4.4,
      contextWindow: 1_000_000,
      maxOutput: 128_000,
      confidence: "official",
      notes: "Z.ai flagship, priced identically to GLM-5.3. Cached-input storage is marked limited-time free.",
      sourceNote:
        "Z.ai official pricing page (https://docs.z.ai/guides/overview/pricing), captured 2026-12-21: GLM-5.4 at $1.40/M input, $0.26/M cached input, $4.40/M output.",
      effectiveDate: "2026-12-21",
    },
    {
      model: "GLM-5.3",
      host: "Z.ai direct API",
      tier: "Direct",
      inputUsd: 1.4,
      cachedUsd: 0.26,
      outputUsd: 4.4,
      contextWindow: 1_000_000,
      maxOutput: 128_000,
      confidence: "official",
      notes: "Prices identically to GLM-5.1 and GLM-5.2 on all three dimensions. Keeps the family's 1M-token window with 128K max output, and always runs with reasoning enabled, with three effort levels (low, high, max); disabling reasoning is not supported.",
      sourceNote:
        "Z.ai official pricing page (docs.z.ai/guides/overview/pricing), captured 2026-08-19: $1.40/M input, $0.26/M cached input, $4.40/M output per 1M tokens, USD, identical to GLM-5.1 and GLM-5.2. The model guide (docs.z.ai/guides/llm/glm-5.3) lists a 1M-token window, 128K max output, and reasoning always enabled with three effort levels (low, high, max). A full Azure Retail Prices API sweep on 2026-08-19 (29,405 rows) found no Foundry meter for GLM 5.3, so this direct-API row is the only lane.",
      effectiveDate: "2026-08-19",
    },
    {
      model: "GLM-5.3-Flash",
      host: "Z.ai direct API",
      tier: "Direct",
      inputUsd: 0.075,
      cachedUsd: 0.015,
      outputUsd: 0.25,
      contextWindow: 1_000_000,
      maxOutput: 128_000,
      confidence: "official",
      notes:
        "Native multimodal GLM-5 model with image, video and file input. Reasoning is always enabled; the current 50% promotion covers input, cached input and output, then reverts to the published list rate on 2026-09-09 at 16:00 UTC.",
      sourceNote:
        "Z.ai official pricing page (docs.z.ai/guides/overview/pricing), captured 2026-08-28: GLM-5.3-Flash is listed at $0.075/M input, $0.015/M cached input and $0.25/M output, with strikethrough list prices of $0.15/$0.03/$0.50. The page states that the 50% promotion ends at 24:00 on September 9, 2026 (UTC+8, Singapore time). The official model guide (docs.z.ai/guides/vlm/glm-5.3-flash) lists image/video/text/file input, a 1M-token context window, 128K max output and reasoning that cannot be disabled. A full Azure Retail Prices API sweep on 2026-08-28 found no Foundry meter for GLM-5.3-Flash, so this direct-API row is the only lane.",
      effectiveDate: "2026-08-28",
      variants: [
        {
          label: "List price (from September 10)",
          conditions: { from: "2026-09-09T16:00:00Z" },
          inputUsd: 0.15,
          cachedUsd: 0.03,
          outputUsd: 0.5,
          confidence: "official",
          sourceNote:
            "Z.ai official pricing page, captured 2026-08-28: GLM-5.3-Flash's strikethrough list prices are $0.15/M input, $0.03/M cached input and $0.50/M output; the page says the 50% promotion ends at 24:00 on September 9, 2026 (UTC+8), which is 16:00 UTC.",
        },
      ],
    },
    {
      model: "GLM-5.3-FlashX",
      host: "Z.ai direct API",
      tier: "Direct",
      inputUsd: 0.37,
      cachedUsd: 0.075,
      outputUsd: 1.25,
      contextWindow: 1_000_000,
      maxOutput: 128_000,
      confidence: "official",
      notes:
        "Faster-serving sibling of GLM-5.3-Flash with the same multimodal 1M-token context and 128K maximum output. Z.ai's model guide says FlashX is live through the API but not yet available on the GLM Coding Plan.",
      sourceNote:
        "Z.ai official pricing page (docs.z.ai/guides/overview/pricing), captured 2026-09-18: GLM-5.3-FlashX is listed at $0.37/M input, $0.075/M cached input and $1.25/M output; the separate 'Limited-time Free' label applies to cached-input storage, which this schema does not model. Z.ai's official model guide (docs.z.ai/guides/vlm/glm-5.3-flash), captured 2026-09-18, identifies the API code as glm-5.3-flashx, supports video/image/text/file input, and lists a 1M-token context with 128K maximum output. A full paged Azure Retail Prices API sweep captured 2026-09-18 found no FlashX meter, so this is a direct-only lane.",
      effectiveDate: "2026-09-18",
    },
  ],
  quirks: [
    {
      title: "GLM 5.3 now has official Foundry meters",
      tone: "info",
      body: [
        "The Azure Retail Prices API now publishes named Fireworks-hosted GLM 5.3 meters effective 2026-09-01: Global at $1.75/$0.325/$5.50 per M and Data Zone at $2.10/$0.39/$6.60. The Global lane is 1.25x Z.ai direct on all three dimensions; this is the first GLM model in the catalog with both a Global and a Data Zone meter.",
      ],
    },
  ],
};
