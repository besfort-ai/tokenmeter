import type { Provider } from "../types";

export const cohere: Provider = {
  slug: "cohere",
  kind: "non-chat",
  name: "Cohere",
  org: "Cohere",
  tagline: "Rerank 5 costs $0.05/M tokens for Pro and $0.02/M for Fast, both directly and in Foundry Global.",
  intro: [
    "Cohere released Rerank 5 Pro and Fast on October 21. Its current API pricing page lists $0.05 and $0.02 per 1M tokens, respectively; both models have a 32K context window.",
    "These are input-only retrieval lanes, not generative chat models, so they stay out of generation comparisons. Microsoft Foundry token meters effective November 1 match the direct rates in Global. US Data Zone costs 1.10x, while EU Data Zone costs 1.20x under Microsoft's premium for models launched after September 1, 2026.",
  ],
  entries: [
    {
      model: "Rerank 5 Pro",
      host: "Cohere API",
      tier: "Direct",
      inputUsd: 0.05,
      cachedUsd: null,
      outputUsd: 0,
      contextWindow: 32_768,
      confidence: "official",
      notes:
        "Direct Rerank API rate; no separate cached-input or generated-output rate is published. Retrieval scoring only; excluded from generation comparisons. Foundry token rates are listed separately.",
      sourceNote:
        "Cohere's Rerank 5 launch post, published 2026-10-21, and the live Advanced retrieval models tab of its API pricing page, captured 2026-10-22, publish $0.05 per 1M tokens for Pro. Cohere's model documentation gives a 32K context window. Azure Retail Prices meters for Foundry Rerank 5 appeared with an effective date of 2026-11-01 and are catalogued as separate rows.",
      effectiveDate: "2026-10-21",
    },
    {
      model: "Rerank 5 Fast",
      host: "Cohere API",
      tier: "Direct",
      inputUsd: 0.02,
      cachedUsd: null,
      outputUsd: 0,
      contextWindow: 32_768,
      confidence: "official",
      notes:
        "Direct Rerank API rate; no separate cached-input or generated-output rate is published. Retrieval scoring only; excluded from generation comparisons. Foundry token rates are listed separately.",
      sourceNote:
        "Cohere's Rerank 5 launch post, published 2026-10-21, and the live Advanced retrieval models tab of its API pricing page, captured 2026-10-22, publish $0.02 per 1M tokens for Fast. The current pricing page says Fast has the same context window as Pro; Cohere's model documentation gives Pro a 32K context window. Azure Retail Prices meters for Foundry Rerank 5 appeared with an effective date of 2026-11-01 and are catalogued as separate rows.",
      effectiveDate: "2026-10-21",
    },
    {
      model: "Rerank 5 Pro",
      host: "Microsoft Foundry",
      tier: "Global",
      inputUsd: 0.05,
      cachedUsd: null,
      outputUsd: 0,
      contextWindow: 32_768,
      confidence: "official",
      notes:
        "Foundry Global Standard rate; same as Cohere's direct price. Retrieval scoring only; excluded from generation comparisons.",
      sourceNote:
        "Azure Retail Prices API, productName 'Cohere Models', meter 'Rerank V5 Pro Glbl 1M Tokens' at $0.05 per 1M tokens, effective 2026-11-01, uniform across 39 commercial Global regions. Captured 2026-11-10. The US Government regions price 1.25x higher and are excluded.",
      effectiveDate: "2026-11-01",
    },
    {
      model: "Rerank 5 Pro",
      host: "Microsoft Foundry (US)",
      tier: "DataZone",
      inputUsd: 0.055,
      cachedUsd: null,
      outputUsd: 0,
      contextWindow: 32_768,
      confidence: "official",
      notes:
        "US Data Zone rate, 1.10x Global. Retrieval scoring only; excluded from generation comparisons.",
      sourceNote:
        "Azure Retail Prices API, productName 'Cohere Models', meter 'Rerank V5 Pro DZ 1M Tokens' at $0.055 per 1M tokens, effective 2026-11-01, in all 9 US Data Zone regions. Captured 2026-11-10. The US Government regions price 1.25x higher and are excluded.",
      effectiveDate: "2026-11-01",
    },
    {
      model: "Rerank 5 Pro",
      host: "Microsoft Foundry (EU)",
      tier: "DataZone",
      inputUsd: 0.06,
      cachedUsd: null,
      outputUsd: 0,
      contextWindow: 32_768,
      confidence: "official",
      notes:
        "EU Data Zone rate, 1.20x Global. This follows Microsoft's September 2026 premium for models launched after September 1. Retrieval scoring only; excluded from generation comparisons.",
      sourceNote:
        "Azure Retail Prices API, productName 'Cohere Models', meter 'Rerank V5 Pro DZ 1M Tokens' at $0.06 per 1M tokens, effective 2026-11-01, in all 11 EU Data Zone regions. Captured 2026-11-10. The US Government regions price 1.25x higher and are excluded.",
      effectiveDate: "2026-11-01",
    },
    {
      model: "Rerank 5 Fast",
      host: "Microsoft Foundry",
      tier: "Global",
      inputUsd: 0.02,
      cachedUsd: null,
      outputUsd: 0,
      contextWindow: 32_768,
      confidence: "official",
      notes:
        "Foundry Global Standard rate; same as Cohere's direct price. Retrieval scoring only; excluded from generation comparisons.",
      sourceNote:
        "Azure Retail Prices API, productName 'Cohere Models', meter 'Rerank V5 Fast Glbl 1M Tokens' at $0.02 per 1M tokens, effective 2026-11-01, uniform across 39 commercial Global regions. Captured 2026-11-10. The US Government regions price 1.25x higher and are excluded.",
      effectiveDate: "2026-11-01",
    },
    {
      model: "Rerank 5 Fast",
      host: "Microsoft Foundry (US)",
      tier: "DataZone",
      inputUsd: 0.022,
      cachedUsd: null,
      outputUsd: 0,
      contextWindow: 32_768,
      confidence: "official",
      notes:
        "US Data Zone rate, 1.10x Global. Retrieval scoring only; excluded from generation comparisons.",
      sourceNote:
        "Azure Retail Prices API, productName 'Cohere Models', meter 'Rerank V5 Fast DZ 1M Tokens' at $0.022 per 1M tokens, effective 2026-11-01, in all 9 US Data Zone regions. Captured 2026-11-10. The US Government regions price 1.25x higher and are excluded.",
      effectiveDate: "2026-11-01",
    },
    {
      model: "Rerank 5 Fast",
      host: "Microsoft Foundry (EU)",
      tier: "DataZone",
      inputUsd: 0.024,
      cachedUsd: null,
      outputUsd: 0,
      contextWindow: 32_768,
      confidence: "official",
      notes:
        "EU Data Zone rate, 1.20x Global. This follows Microsoft's September 2026 premium for models launched after September 1. Retrieval scoring only; excluded from generation comparisons.",
      sourceNote:
        "Azure Retail Prices API, productName 'Cohere Models', meter 'Rerank V5 Fast DZ 1M Tokens' at $0.024 per 1M tokens, effective 2026-11-01, in all 11 EU Data Zone regions. Captured 2026-11-10. The US Government regions price 1.25x higher and are excluded.",
      effectiveDate: "2026-11-01",
    },
  ],
};
