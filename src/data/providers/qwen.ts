import type { Provider } from "../types";

export const qwen: Provider = {
  slug: "qwen",
  name: "Qwen",
  org: "Alibaba",
  tagline: "Qwen4-Max ($1.50/$0.075/$4.50) is now on Foundry via Fireworks at parity with Model Studio International.",
  intro: [
    "Qwen4-Max, released November 16, 2026, is Alibaba's flagship at $1.50/M input, $0.075/M cache read and $4.50/M output. Microsoft Foundry now publishes its first per-token Qwen meters via Fireworks (`FW Qwen4 Max`, Global Standard, effective December 1, 2026) at the exact same $1.50/$0.075/$4.50 rates. Qwen3.8 Flash and Qwen3.7 Plus remain Direct-only on Alibaba Cloud Model Studio's International (Singapore) endpoint.",
  ],
  entries: [
    {
      model: "Qwen4-Max",
      host: "Model Studio (Intl)",
      tier: "Direct",
      inputUsd: 1.5,
      cachedUsd: 0.075,
      cachedConfidence: "official",
      outputUsd: 4.5,
      contextWindow: 1_000_000,
      confidence: "official",
      notes:
        "Next-generation flagship released November 16, 2026, with text, image and video understanding and deep reasoning. One price across the full 1M window; thinking and non-thinking modes cost the same. It is cheaper than Qwen3.8 Max ($2/$0.17/$6) on every dimension, so that row was removed. Cache writes cost $1.875/M (5 minutes) or $3/M (1 hour), outside the shared schema. 1M-token free quota.",
      sourceNote:
        "Alibaba Cloud Model Studio newly released models page lists qwen4-max on 2026-11-16 with International deployment scope in Singapore. The Model Studio pricing page (updated 2026-11-17), Singapore/International table, lists qwen4-max at $1.5/M input and $4.5/M output for 0<Token≤1M in Non-Thinking and Thinking modes, with cache write $1.875 (5m) / $3 (1h) and explicit/implicit cache read $0.075 per M. The China (Beijing) and Global tables list a different $1.413/$4.24 rate; the tracked lane is International. qwen4-max-preview (November 11) is Token Plan only. No Azure Retail Prices meter mentions Qwen4.",
      effectiveDate: "2026-11-16",
      cacheWriteRates: [
        { label: "5m write", usd: 1.875 },
        { label: "1h write", usd: 3.0 },
      ],
    },
    {
      model: "Qwen4-Max",
      host: "Fireworks-hosted",
      tier: "Global",
      inputUsd: 1.5,
      cachedUsd: 0.075,
      cachedConfidence: "official",
      outputUsd: 4.5,
      contextWindow: 1_000_000,
      confidence: "official",
      notes:
        "First serverless per-token Qwen meter on Microsoft Foundry, matching Model Studio International 1:1.",
      sourceNote:
        "Azure Retail Prices API, productName 'Azure Fireworks Models', captured 2026-12-21: effective 2026-12-01 meters 'FW Qwen4 Max Inp - Global 1M Tokens' ($1.50/1M), 'FW Qwen4 Max Cd Inp - Global 1M Tokens' ($0.075/1M), and 'FW Qwen4 Max Opt - Global 1M Tokens' ($4.50/1M).",
      effectiveDate: "2026-12-01",
    },
    {
      model: "Qwen3.8 Flash",
      host: "Model Studio (Intl)",
      tier: "Direct",
      inputUsd: 0.15,
      cachedUsd: 0.016,
      cachedConfidence: "official",
      outputUsd: 0.47,
      contextWindow: 1_000_000,
      maxOutput: 131_000,
      confidence: "official",
      notes:
        "New hybrid-thinking multimodal model with image, video and text input, a 1M-token context window and 131K max output. The International rate has no promotional label; its implicit-cache and explicit-cache-read rates are both $0.016/M.",
      sourceNote:
        "Alibaba Cloud Model Studio pricing page, Singapore/International endpoint, captured 2026-08-28 via direct DOM inspection: qwen3.8-flash is listed at $0.15/M input and $0.47/M output for the single 0<Token≤1M band and is marked as supporting context caching. QwenCloud's first-party model page (using the same DashScope International endpoint) publishes $0.016/M implicit cached input, $0.20/M explicit cache creation and $0.016/M explicit cache read. Alibaba's context-cache documentation explicitly lists qwen3.8-flash as a Qwen3.8 exception to the generic 10% cache-read rule, so the cached figure is not derived. A full Azure Retail Prices API sweep on 2026-08-28 found no Foundry meter for Qwen3.8-Flash, so this direct-API row is the only lane.",
      effectiveDate: "2026-08-28",
    },
    {
      model: "Qwen3.7 Plus (Promo)",
      host: "Model Studio (Intl)",
      tier: "Direct",
      inputUsd: 0.32,
      cachedUsd: 0.032,
      cachedConfidence: "derived",
      outputUsd: 1.28,
      contextWindow: 1_000_000,
      confidence: "official",
      notes:
        "Effective rate under a limited-time 20% discount (list $0.40/$1.60); no promo end date published. Rates shown are ≤256K prompt tokens; 256K–1M bills $0.96/$3.84 effective ($1.20/$4.80 list). Thinking and non-thinking output priced the same.",
      sourceNote:
        "Alibaba Cloud Model Studio pricing page, International endpoint, captured 2026-07-20: list prices marked 'Limited-time 20% off'. Cached input derived as 10% of effective input per the official context-cache rule.",
      effectiveDate: "2026-07-20",
    },
    {
      model: "Qwen3.7 Flash",
      host: "Model Studio (Intl)",
      tier: "Direct",
      inputUsd: 0.1,
      cachedUsd: 0.01,
      cachedConfidence: "derived",
      outputUsd: 0.4,
      confidence: "official",
      notes:
        "Full tier ladder: 0-32K $0.030 in / $0.130 out; 32K-256K $0.100 in / $0.400 out (rate shown, matching the band tracked for the Qwen3.6 Flash row); 256K-1M $0.200 in / $0.800 out.",
      sourceNote:
        "Alibaba Cloud Model Studio pricing page, International endpoint, snapshot qwen3.7-flash-2026-07-15, captured 2026-07-26. Rate shown is the 32K<tokens≤256K band, chosen to match the context band tracked for the existing Qwen3.6 Flash row (≤256K) so the two are directly comparable. Cached input derived as 10% of input per the official context-cache rule (explicit cache hits), same shape as the rest of the Qwen family.",
      effectiveDate: "2026-07-26",
    },
  ],
  quirks: [
    {
      title: "No per-token Qwen meter on Foundry",
      tone: "warning",
      body: [
        "Microsoft Foundry hosts Qwen models (e.g. the Qwen3-VL family) only via Managed Compute: dedicated A100/H100/MI300 GPUs at $4-8 / CHF 3.22-6.44 per compute hour. There is no serverless per-token Qwen listing on the Foundry pricing page — neither native nor Fireworks-hosted — so cost per token depends entirely on your utilization.",
      ],
    },
    {
      title: "Endpoint pricing differs sharply",
      tone: "info",
      body: [
        "The Chinese-mainland (Beijing) endpoint is far cheaper than International: Qwen4-Max drops from $1.50 to $1.413 input and from $4.50 to $4.24 output. The catalog lists International (Singapore) rates as the realistic option for most non-China deployments.",
      ],
    },
    {
      title: "Qwen3.8 cache rates are model-specific",
      tone: "insight",
      body: [
        "Model Studio's Context Cache doc states the generic rule — explicit cache hits at 10% of the input rate, cache creation at 125%, and implicit hits at 20% — but Qwen3.8 and Qwen4 models publish their own cache prices. The catalog uses those official figures for Qwen4-Max and Qwen3.8 Flash; the Qwen3.7 rows continue to use the derived 10% explicit-cache-read convention.",
      ],
    },
    {
      title: "Qwen3.7 Plus pricing is promotional",
      tone: "warning",
      body: [
        "Qwen3.7 Plus is still billed at 20% off with no published end date. If the promotion lapses it reverts to $0.40/$1.60 per M. Budget against list price for anything long-lived.",
      ],
    },
  ],
};
