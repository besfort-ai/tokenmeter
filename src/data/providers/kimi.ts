import type { Provider } from "../types";

export const kimi: Provider = {
  slug: "kimi",
  name: "Kimi",
  org: "Moonshot AI",
  tagline: "Kimi K3.1 Pro is on Foundry natively, through Fireworks, and through Baseten, alongside Moonshot's first-party API lanes.",
  intro: [
    "Kimi K3.1 Pro, K3, K2.6, and K2.7 Code are available directly from Moonshot's API. K3.1 Pro has a faster Highspeed tier; K3.1 Pro, K3, K2.6, and K2.7 Code have official BatchJob prices (60% of standard), and K2.7 Code has a separate Highspeed tier. Moonshot says K2 API access closed to newly registered users on October 31, while existing accounts are unaffected by that cutoff; full K2 API retirement is planned by the end of December. This notice is for Moonshot API access, not Microsoft Foundry deployments. Kimi K3 is also available through Fireworks-hosted Foundry Global and Data Zone listings. Kimi K3.1 Pro is on Foundry three ways: Fireworks serves it on Global Standard at $2.50/$0.25/$12.50 per M (live meter effective November 1), Baseten serves it on Global Standard at $2/$0.20/$10 per M (effective December 1), and Azure sells it natively at $2.30/$0.23/$11.50 Global, 1.10x in the US Data Zone and 1.20x in the EU Data Zone. These chat models are generation-only, so pair them with an embeddings model for retrieval.",
  ],
  entries: [
    {
      model: "Kimi K3.1 Pro",
      host: "Kimi direct API",
      tier: "Direct",
      inputUsd: 2.0,
      cachedUsd: 0.2,
      outputUsd: 10.0,
      contextWindow: 1_048_576,
      confidence: "official",
      notes:
        "Moonshot's new K3.1 series flagship. Cache writes are billed separately at $2/M for a 5-minute TTL or $4/M for a 1-hour TTL; these fees are outside the site's shared rate schema. Microsoft Foundry sells it natively, through Fireworks, and through Baseten; see the Foundry rows.",
      sourceNote:
        "Moonshot's official Kimi Model Inference Pricing page, captured 2026-10-25, lists `kimi-k3.1-pro` at $2/M cache-miss input, $0.20/M cache-hit input, and $10/M output. It lists cache writes at $2/M for 5-minute TTL and $4/M for 1-hour TTL. The official Kimi K3.1 Pro guide identifies the model and documents its 1,048,576-token context. The Microsoft Foundry Kimi pricing table lists K2-family models only, and an Azure Retail Prices query for Foundry meters containing `k3.1` returned no rows on 2026-10-25. The official docs do not give a release or rate-effective date; 2026-10-25 is the first verified capture date. The Highspeed service tier is recorded as a separate variant below.",
      effectiveDate: "2026-10-25",
      cacheWriteRates: [
        { label: "5m write", usd: 2.0 },
        { label: "1h write", usd: 4.0 },
      ],
      variants: [
        { label: "Batch", conditions: { serviceTier: "batch" }, inputUsd: 1.2, cachedUsd: 0.12, outputUsd: 6, confidence: "official", sourceNote: "Moonshot BatchJob pricing, verified 2026-11-05: https://platform.kimi.ai/docs/pricing/batch . Published token rates are 60% of Standard. Cache writes are separately billed; batch cache hits are best-effort. First verification date, not an asserted launch date." },
        {
          label: "Highspeed",
          conditions: { serviceTier: "highspeed" },
          inputUsd: 4.0,
          cachedUsd: 0.2,
          outputUsd: 20.0,
          confidence: "official",
          sourceNote:
            "Moonshot's official Kimi Model Inference Pricing page, captured 2026-10-25, lists `kimi-k3.1-pro-highspeed` at $4/M cache-miss input, $0.20/M cache-hit input, and $20/M output. Its separate cache-write prices are $4/M for 5-minute TTL and $8/M for 1-hour TTL. The Kimi guide describes Highspeed as a faster Direct API variant; no Microsoft Foundry rate is listed.",
        },
      ],
    },
    {
      model: "Kimi K3",
      host: "Kimi direct API",
      tier: "Direct",
      inputUsd: 3.0,
      cachedUsd: 0.3,
      outputUsd: 15.0,
      contextWindow: 1_048_576,
      confidence: "official",
      notes:
        "Flagship long-horizon coding and knowledge-work model; max reasoning effort at launch. Cache writes cost $3/M at the default 5m TTL or $6/M at 1h. TTL-specific cache-write fees are outside this catalog's shared rate schema.",
      sourceNote:
        "Moonshot's official Kimi API pricing page, rechecked 2026-10-05, lists Kimi K3 at $3/M cache-miss input, $0.30/M cache-hit input, $15/M output, and $3/M cache write. Its context-caching guide lists the optional 1h cache write at $6/M, with 5m as the default TTL, and says the default write split preserves total cost for existing requests. Cache-write/TTL fees are not represented in this catalog's shared rate schema.",
      effectiveDate: "2026-07-17",
      cacheWriteRates: [
        { label: "5m write", usd: 3.0 },
        { label: "1h write", usd: 6.0 },
      ],
      variants: [
        { label: "Batch", conditions: { serviceTier: "batch" }, inputUsd: 1.8, cachedUsd: 0.18, outputUsd: 9, confidence: "official", sourceNote: "Moonshot BatchJob pricing, verified 2026-11-05: https://platform.kimi.ai/docs/pricing/batch . Published token rates are 60% of Standard. Cache writes are separately billed; batch cache hits are best-effort. First verification date, not an asserted launch date." },
      ],
    },
    {
      model: "Kimi K2.6",
      host: "Kimi direct API",
      tier: "Direct",
      inputUsd: 0.95,
      cachedUsd: 0.16,
      outputUsd: 4.0,
      contextWindow: 262_144,
      confidence: "official",
      notes:
        "First-party API standard lane. BatchJob is a separate Direct API service tier, not a Foundry deployment. K2 API access closed to newly registered users on October 31, 2026; existing accounts are unaffected by that cutoff, and full K2 API retirement is planned by the end of December.",
      sourceNote:
        "Moonshot's official Kimi Model Inference Pricing page (platform.kimi.ai/docs/pricing/chat-k26), captured 2026-09-24, lists kimi-k2.6 at $0.95/M cache-miss input, $0.16/M cache-hit input, and $4/M output with a 262,144-token context. The page gives no rate effective date.",
      effectiveDate: "2026-09-24",
      variants: [
        {
          label: "Batch",
          conditions: { serviceTier: "batch" },
          inputUsd: 0.57,
          cachedUsd: 0.1,
          outputUsd: 2.4,
          confidence: "official",
          sourceNote:
            "Moonshot's official BatchJob Pricing page (platform.kimi.ai/docs/pricing/batch), captured 2026-09-24, lists kimi-k2.6 Batch at $0.57/M cache-miss input, $0.10/M cache-hit input, and $2.40/M output. The page says Batch is 60% of standard pricing; the exact cache-hit price is recorded as published (rounded to $0.10). No effective date is stated.",
        },
      ],
    },
    {
      model: "Kimi K2.7 Code",
      host: "Kimi direct API",
      tier: "Direct",
      inputUsd: 0.95,
      cachedUsd: 0.19,
      outputUsd: 4.0,
      contextWindow: 262_144,
      confidence: "official",
      notes:
        "First-party API standard lane. BatchJob and Highspeed are Direct-only service tiers, not Foundry deployment tiers. K2 API access closed to newly registered users on October 31, 2026; existing accounts are unaffected by that cutoff, and full K2 API retirement is planned by the end of December.",
      sourceNote:
        "Moonshot's official Kimi Model Inference Pricing page (platform.kimi.ai/docs/pricing/chat-k27-code), captured 2026-09-24, lists kimi-k2.7-code at $0.95/M cache-miss input, $0.19/M cache-hit input, and $4/M output with a 262,144-token context. The page gives no rate effective date.",
      effectiveDate: "2026-09-24",
      variants: [
        {
          label: "Batch",
          conditions: { serviceTier: "batch" },
          inputUsd: 0.57,
          cachedUsd: 0.114,
          outputUsd: 2.4,
          confidence: "official",
          sourceNote:
            "Moonshot's official BatchJob Pricing page (platform.kimi.ai/docs/pricing/batch), captured 2026-09-24, lists kimi-k2.7-code Batch at $0.57/M cache-miss input, $0.114/M cache-hit input, and $2.40/M output (60% of standard). No effective date is stated.",
        },
        {
          label: "Highspeed",
          conditions: { serviceTier: "highspeed" },
          inputUsd: 1.9,
          cachedUsd: 0.38,
          outputUsd: 8.0,
          confidence: "official",
          sourceNote:
            "Moonshot's official Kimi Model Inference Pricing page (platform.kimi.ai/docs/pricing/chat-k27-code), captured 2026-09-24, lists kimi-k2.7-code-highspeed at $1.90/M cache-miss input, $0.38/M cache-hit input, and $8/M output — exactly 2x standard. This API service tier is Direct-only; Foundry Global remains on Standard pricing.",
        },
      ],
    },
    {
      model: "Kimi K2.6",
      tier: "Global",
      inputUsd: 0.95,
      cachedUsd: 0.16,
      cachedConfidence: "official",
      outputUsd: 4.0,
      confidence: "official",
      notes: "Native Microsoft Foundry Global tier; cached input now officially metered. Kimi's Direct API is listed separately above.",
      sourceNote:
        "Input $0.95/M and output $4.00/M official. Azure Retail Prices API 'K2.6 cached glbl' meter now publishes cached input at $0.00016/1K ($0.16/M), effective 2026-07-01, captured 2026-07-23 — replacing the earlier ~$0.19/M billing-reconciled estimate.",
      effectiveDate: "2026-07-23",
    },
    {
      model: "Kimi K2.7 Code",
      tier: "Global",
      inputUsd: 0.95,
      cachedUsd: 0.19,
      outputUsd: 4.0,
      contextWindow: 262_144,
      confidence: "official",
      notes:
        "Native Microsoft Foundry Global tier. Batch and Highspeed are first-party API service tiers and are listed only on the separate Direct row above.",
      sourceNote:
        "Azure Retail Prices API, productName 'Azure Kimi', captured 2026-09-24: 'K2.7 Code Inp glbl Tokens' $0.00095/1K, 'K2.7 Code cached glbl Tokens' $0.00019/1K, and 'K2.7 Code Outp glbl Tokens' $0.004/1K, all effective 2026-07-01. The same rates cover 35 commercial Global regions; two US Government rows are 1.25x. Kimi's official model pricing page independently lists the matching Global-standard rates.",
      effectiveDate: "2026-07-01",
    },
    {
      model: "Kimi K2.5 Thinking",
      tier: "Global",
      inputUsd: 0.6,
      cachedUsd: 0.1,
      outputUsd: 3.0,
      confidence: "official",
      notes: "Cached input now officially metered.",
      sourceNote:
        "Input $0.60/M and output $3.00/M official. Azure Retail Prices API 'K2.5 cached glbl' meter publishes cached input at $0.0001/1K ($0.10/M), effective 2026-07-01, captured 2026-07-23.",
      effectiveDate: "2026-07-23",
    },
    {
      model: "Kimi K3",
      host: "Fireworks-hosted",
      tier: "Global",
      inputUsd: 3.0,
      cachedUsd: 0.3,
      outputUsd: 15.0,
      contextWindow: 1_000_000,
      confidence: "official",
      notes:
        "New Fireworks-hosted Microsoft Foundry Global lane. Its rates match Fireworks' own direct serverless rates; the separate Data Zone lane below carries the 10% premium.",
      sourceNote:
        "Azure Retail Prices API, productName 'Azure Fireworks Models', captured 2026-09-17: effective 2026-09-01 meters 'FW Kimi-K3 Gl Inp Tokens' $0.003/1K ($3.00/M), 'FW Kimi-K3 Gl Cd Inp Tokens' $0.0003/1K ($0.30/M), and 'FW Kimi-K3 Gl Opt Tokens' $0.015/1K ($15.00/M), uniform across 20 commercial Global regions. Fireworks' official Kimi K3 model page identifies the Moonshot AI model as ready for serverless inference at the same $3.00/$0.30/$15.00 per M rates with a 1.04M-token context.",
      effectiveDate: "2026-09-01",
    },
    {
      model: "Kimi K3",
      host: "Fireworks-hosted",
      tier: "DataZone",
      inputUsd: 3.3,
      cachedUsd: 0.33,
      outputUsd: 16.5,
      contextWindow: 1_000_000,
      confidence: "official",
      notes:
        "Fireworks-hosted Microsoft Foundry Data Zone counterpart to the Global lane above. Its 10% premium matches the published Fireworks regional pricing pattern.",
      sourceNote:
        "Azure Retail Prices API, productName 'Azure Fireworks Models', meters 'FW Kimi K3 Inp DZ Tokens' ($0.0033/1K = $3.30/M), 'FW Kimi K3 Cd Inp DZ Tokens' ($0.00033/1K = $0.33/M) and 'FW Kimi K3 Opt DZ Tokens' ($0.0165/1K = $16.50/M), effective 2026-08-01, captured 2026-08-21. One uniform price group across all 20 commercial Data Zone regions, no US-Gov or rounding outlier. Exactly 1.10x the new Fireworks Global lane and Moonshot's direct rate ($3.00/$0.30/$15.00), the same Data Zone premium every other Fireworks-hosted lane on Foundry carries.",
      effectiveDate: "2026-08-21",
    },
    {
      model: "Kimi K3.1 Pro",
      host: "Fireworks-hosted",
      tier: "Global",
      inputUsd: 2.5,
      cachedUsd: 0.25,
      outputUsd: 12.5,
      contextWindow: 1_000_000,
      confidence: "official",
      notes:
        "Fireworks-hosted Microsoft Foundry Global Standard lane. Live Azure meters bill $2.50/$0.25/$12.50 (above the November 10 blog post's $2.05/$0.20/$10.35). Note: Retail Prices also shows conflicting US/USA DZ meters ($2.50/$0.25/$12.50 eff. Dec 1 vs $3/$0.30/$15 eff. Nov 1), while Microsoft Learn lists Global Standard only.",
      sourceNote:
        "Azure Retail Prices API, productName 'Azure Fireworks Models', captured 2026-12-21: effective 2026-11-01 meters 'Kimi K3.1 Pro Inp - Global 1M Tokens' ($2.50/1M), 'Kimi K3.1 Pro Cd inp - Global 1M Tokens' ($0.25/1M), and 'Kimi K3.1 Pro Opt- Global 1M Tokens' ($12.50/1M). Microsoft Learn Fireworks catalog (updated 2026-11-24) lists FW-Kimi-K3.1-Pro as GA in Global Standard only.",
      effectiveDate: "2026-11-01",
    },
    {
      model: "Kimi K3.1 Pro",
      host: "Baseten-hosted",
      tier: "Global",
      inputUsd: 2.0,
      cachedUsd: 0.2,
      outputUsd: 10.0,
      contextWindow: 1_000_000,
      confidence: "official",
      notes:
        "Baseten-hosted Microsoft Foundry Global Standard lane, matching Moonshot Direct 1:1.",
      sourceNote:
        "Azure Retail Prices API, productName 'Azure Baseten Models', captured 2026-12-21: effective 2026-12-01 meters 'Kimi K3.1 Pro Inp glbl 1M Tokens' ($2.00/1M), 'Kimi K3.1 Pro cd Inp glbl 1M Tokens' ($0.20/1M), and 'Kimi K3.1 Pro Opt glbl 1M Tokens' ($10.00/1M).",
      effectiveDate: "2026-12-01",
    },
    {
      model: "Kimi K3.1 Pro",
      host: "Microsoft Foundry",
      tier: "Global",
      inputUsd: 2.3,
      cachedUsd: 0.23,
      outputUsd: 11.5,
      contextWindow: 1_000_000,
      confidence: "official",
      notes:
        "Native Microsoft Foundry Global Standard lane, sold by Azure. It is 15% above Moonshot's direct rate on every dimension and above the Fireworks-hosted Global lane. Its meters are named with the correct dimensions, unlike the older native K3 placeholder meters.",
      sourceNote:
        "Azure Retail Prices API, productName 'Azure Kimi', meters 'Kimi 3.1 Pro Inp Glbl 1M Tokens', 'Kimi 3.1 Cached Inp Glbl 1M Tokens' and 'Kimi 3.1 Pro Outp Glbl 1M Tokens' at $2.30/$0.23/$11.50 per 1M tokens, effective 2026-11-01, uniform across 36 commercial Global regions. Captured 2026-11-17; these meters were not in the November 10 feed. The US Government regions price 1.25x Global and are excluded. Microsoft's November 5 Foundry post lists Kimi K3.1 Pro at $2.30/$0.23/$11.50 per M input/cache/output. Microsoft's model retirement schedule lists Kimi-K3.1-Pro version 2026-11-04 as GA under Foundry Models sold by Azure, and the Foundry model catalog lists 1,000,000 input and 262,144 output tokens.",
      effectiveDate: "2026-11-01",
    },
    {
      model: "Kimi K3.1 Pro",
      host: "Microsoft Foundry (US)",
      tier: "DataZone",
      inputUsd: 2.53,
      cachedUsd: 0.253,
      outputUsd: 12.65,
      contextWindow: 1_000_000,
      confidence: "official",
      notes: "Native US Data Zone lane at 1.10x the Global rate.",
      sourceNote:
        "Azure Retail Prices API, productName 'Azure Kimi', meters 'Kimi 3.1 Pro Inp DZ 1M Tokens', 'Kimi 3.1 Pro Cached DZ 1M Tokens' and 'Kimi 3.1 Pro Outp DZ 1M Tokens' at $2.53/$0.253/$12.65 per 1M tokens, effective 2026-11-01, in all 9 US Data Zone regions. Captured 2026-11-17; these meters were not in the November 10 feed. The US Government regions price 1.25x Global and are excluded. Microsoft's November 5 Foundry post lists Kimi K3.1 Pro at $2.30/$0.23/$11.50 per M input/cache/output. Microsoft's model retirement schedule lists Kimi-K3.1-Pro version 2026-11-04 as GA under Foundry Models sold by Azure, and the Foundry model catalog lists 1,000,000 input and 262,144 output tokens.",
      effectiveDate: "2026-11-01",
    },
    {
      model: "Kimi K3.1 Pro",
      host: "Microsoft Foundry (EU)",
      tier: "DataZone",
      inputUsd: 2.76,
      cachedUsd: 0.276,
      outputUsd: 13.8,
      contextWindow: 1_000_000,
      confidence: "official",
      notes:
        "Native EU Data Zone lane at 1.20x the Global rate, Microsoft's premium for models launched after September 1, 2026.",
      sourceNote:
        "Azure Retail Prices API, productName 'Azure Kimi', meters 'Kimi 3.1 Pro Inp DZ 1M Tokens', 'Kimi 3.1 Pro Cached DZ 1M Tokens' and 'Kimi 3.1 Pro Outp DZ 1M Tokens' at $2.76/$0.276/$13.80 per 1M tokens, effective 2026-11-01, in all 11 EU Data Zone regions. Captured 2026-11-17; these meters were not in the November 10 feed. The US Government regions price 1.25x Global and are excluded. Microsoft's November 5 Foundry post lists Kimi K3.1 Pro at $2.30/$0.23/$11.50 per M input/cache/output. Microsoft's model retirement schedule lists Kimi-K3.1-Pro version 2026-11-04 as GA under Foundry Models sold by Azure, and the Foundry model catalog lists 1,000,000 input and 262,144 output tokens.",
      effectiveDate: "2026-11-01",
    },
  ],
  quirks: [
    {
      title: "The cache meter the pricing page omitted — now published",
      tone: "info",
      body: [
        "Microsoft Foundry's public page long showed no cached column for the K2.6 Global listing, so the rate was back-solved from a Cost Management export at ~$0.19 / CHF 0.15 per M (about 81% hit rate). As of 2026-07-01 Azure's Retail Prices API publishes a dedicated 'K2.6 cached glbl' meter at $0.16 / CHF 0.13 per M, so the catalog now carries the official figure instead of the reconciled estimate.",
      ],
    },
    {
      title: "Several Fireworks pay-per-token Kimi lanes are retired",
      tone: "warning",
      body: [
        "Microsoft Learn's Fireworks catalog lists pay-per-token FW-Kimi-K2.5 as retired on June 2, 2026, and FW-Kimi-K2.6 and FW-Kimi-K2.7-Code on September 25, 2026. Their retail meters remain in the Azure price feed, but the deployments are no longer offered, so the catalog no longer lists the Fireworks K2.6 Data Zone lane. Provisioned throughput for these models remains available.",
      ],
    },
    {
      title: "K3's other Foundry meters do not name their own dimensions",
      tone: "warning",
      body: [
        "Alongside the clearly-named Fireworks lane tracked here, Microsoft also published six K3 meters under its native 'Azure Kimi' product on 2026-08-01 — but they are labelled 'Model 6' and 'Model 7' with input/output tags that contradict their own prices. 'Model 7 Outp glbl' bills $0.33/M and 'Model 6 Outp DZ' bills $3.00/M, for instance, and no meter is named as cached input at all.",
        "The six prices do form two coherent sets — $3.00/$0.30/$15.00 across 35 regions and $3.30/$0.33/$16.50 across 19 — which look like a Global and a Data Zone lane, and the second set matches the Fireworks meters exactly. But assigning those numbers to input, cached, and output would mean importing the mapping from Moonshot's own price list and presenting the result as an Azure rate. Until Microsoft renames the meters, only the Fireworks Data Zone lane is quoted here, and no Foundry Global row for K3 is claimed.",
      ],
    },
  ],
};
