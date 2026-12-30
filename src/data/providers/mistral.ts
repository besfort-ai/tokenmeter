import type { Provider } from "../types";

export const mistral: Provider = {
  slug: "mistral",
  name: "Mistral",
  org: "Mistral AI",
  tagline: "Mistral Large 4 lists $0.70/$0.07/$2.10 per M directly and on Foundry Global, with US and EU Data Zone lanes.",
  intro: [
    "On November 5, the live Standard pricing table and model card list Large 4 at $0.70/$0.07/$2.10 per M input/cached-input/output. Batch is $0.35/$0.035/$1.05 and Priority is $1.225/$0.1225/$3.675. November 5 is the first verified date of these current rates, not an asserted price-change date.",
    "Mistral Large 4 entered public preview on October 6, 2026. Mistral's October 6 changelog says its 50% launch offer lasts two weeks. The live API pricing page displayed the published Standard list rates on October 20, confirming the catalog's October 20 date-level transition; Mistral does not publish the exact cutoff time.",
    "Microsoft Foundry lists Mistral Large 4 in Preview at $0.70/$0.07/$2.10 per M on Global Standard, $0.77/$0.077/$2.31 in US Data Zone, and $0.84/$0.084/$2.52 in EU Data Zone (verified 2026-12-21 on Microsoft Learn and azure.microsoft.com/en-us/pricing/details/ai-foundry-models/mistral-ai/). Azure Retail Prices still has zero Mistral Large 4 meters.",
    "Mistral deprecated Medium 3.5 on October 31, 2026, named Large 4 as its replacement, and removed it from the pricing table, so its Direct and Foundry rows were removed. (Mistral OCR 4 is billed per page rather than per token, so it is out of this catalog's scope.)",
  ],
  entries: [
    {
      model: "Mistral Large 4",
      host: "Mistral direct API",
      tier: "Direct",
      inputUsd: 0.68,
      cachedUsd: 0.07,
      outputUsd: 2.09,
      contextWindow: 1_000_000,
      confidence: "official",
      notes:
        "Public Preview Open (v26.10). Current published rates first verified November 5: Standard $0.70/$0.07/$2.10, Batch $0.35/$0.035/$1.05, Priority $1.225/$0.1225/$3.675 per M. Historical launch and October 20 rates remain date-scoped.",
      sourceNote:
        "Mistral's official model card identifies the public-preview model ID `mistral-large-4` and 1M-token context. The live API pricing page, checked through its Standard, Batch, and Priority options on 2026-10-20, displays the published list rates. Mistral's October 6 changelog says the launch offer is 50% off for two weeks but does not publish an exact cutoff time; the catalog uses October 20 as the date-level boundary, 14 days after the release date. The full Azure Retail Prices feed checked 2026-10-20 has no Mistral Large 4 meter, so no Foundry per-token rate is inferred.",
      effectiveDate: "2026-10-06",
      variants: [
        {
          label: "Current standard (verified November 5)",
          conditions: {
            serviceTier: "standard",
            from: "2026-11-05T00:00:00Z"
          },
          inputUsd: 0.7,
          cachedUsd: 0.07,
          outputUsd: 2.1,
          confidence: "official",
          sourceNote: "Live https://docs.mistral.ai/inference/pricing checked 2026-11-05 in USD with Standard, Batch and Priority selected; the model card confirms Standard. Exact change date is unpublished; November 5 is the first verified capture, not an asserted launch date."
        },
        {
          label: "Current batch (verified November 5)",
          conditions: {
            serviceTier: "batch",
            from: "2026-11-05T00:00:00Z"
          },
          inputUsd: 0.35,
          cachedUsd: 0.035,
          outputUsd: 1.05,
          confidence: "official",
          sourceNote: "Live https://docs.mistral.ai/inference/pricing checked 2026-11-05 in USD with Standard, Batch and Priority selected; the model card confirms Standard. Exact change date is unpublished; November 5 is the first verified capture, not an asserted launch date."
        },
        {
          label: "Current priority (verified November 5)",
          conditions: {
            serviceTier: "priority",
            from: "2026-11-05T00:00:00Z"
          },
          inputUsd: 1.225,
          cachedUsd: 0.1225,
          outputUsd: 3.675,
          confidence: "official",
          sourceNote: "Live https://docs.mistral.ai/inference/pricing checked 2026-11-05 in USD with Standard, Batch and Priority selected; the model card confirms Standard. Exact change date is unpublished; November 5 is the first verified capture, not an asserted launch date."
        },
        {
          label: "List price (from October 20)",
          conditions: { from: "2026-10-20T00:00:00Z", until: "2026-11-05T00:00:00Z" },
          inputUsd: 1.36,
          cachedUsd: 0.14,
          outputUsd: 4.18,
          confidence: "official",
          notes: "Published list rates; Mistral's live pricing page displayed them on October 20. The offer notice has no exact cutoff time, so the schedule uses the October 20 UTC date boundary.",
          sourceNote:
            "Mistral's live API pricing page, checked 2026-10-20, displays Standard list prices of $1.36/M input, $0.14/M cached input, and $4.18/M output. Its October 6 changelog says launch pricing is 50% off for two weeks; October 20 is the date-level transition derived from the release date because Mistral does not publish the exact cutoff time.",
        },
        {
          label: "Batch",
          conditions: { serviceTier: "batch", until: "2026-10-20T00:00:00Z" },
          inputUsd: 0.34,
          cachedUsd: 0.035,
          outputUsd: 1.045,
          confidence: "official",
          notes: "Historical 50%-off launch price through the October 20 date boundary; Batch remains 50% of Standard after the sale.",
          sourceNote:
            "Mistral's API pricing page showed Batch sale rates of $0.34/M input, $0.035/M cached input, and $1.045/M output when captured for the October 7 launch-price entry. Its October 6 changelog says the 50% launch offer lasts two weeks. The live Batch pricing option displayed the published list rates on October 20; the exact cutoff time is unpublished.",
        },
        {
          label: "List price (from October 20)",
          conditions: { serviceTier: "batch", from: "2026-10-20T00:00:00Z", until: "2026-11-05T00:00:00Z" },
          inputUsd: 0.68,
          cachedUsd: 0.07,
          outputUsd: 2.09,
          confidence: "official",
          notes: "Batch stays 50% of Standard after the launch sale ends.",
          sourceNote:
            "Mistral's live API pricing page, checked 2026-10-20 with Batch selected, displays original list rates of $0.68/M input, $0.07/M cached input, and $2.09/M output. Its October 6 changelog says the 50% launch offer lasts two weeks; October 20 is the date-level transition derived from the release date because Mistral does not publish the exact cutoff time.",
        },
        {
          label: "Priority",
          conditions: { serviceTier: "priority", until: "2026-10-20T00:00:00Z" },
          inputUsd: 1.19,
          cachedUsd: 0.1225,
          outputUsd: 3.6575,
          confidence: "official",
          notes: "Historical 50%-off launch price through the October 20 date boundary; Priority remains 75% above Standard after the sale.",
          sourceNote:
            "Mistral's API pricing page showed Priority sale rates of $1.19/M input, $0.1225/M cached input, and $3.6575/M output when captured for the October 7 launch-price entry. Its October 6 changelog says the 50% launch offer lasts two weeks. The live Priority pricing option displayed the published list rates on October 20; the exact cutoff time is unpublished.",
        },
        {
          label: "List price (from October 20)",
          conditions: { serviceTier: "priority", from: "2026-10-20T00:00:00Z", until: "2026-11-05T00:00:00Z" },
          inputUsd: 2.38,
          cachedUsd: 0.245,
          outputUsd: 7.315,
          confidence: "official",
          notes: "Priority remains 75% above Standard after the launch sale ends.",
          sourceNote:
            "Mistral's live API pricing page, checked 2026-10-20 with Priority selected, displays original list rates of $2.38/M input, $0.245/M cached input, and $7.315/M output. Its October 6 changelog says the 50% launch offer lasts two weeks; October 20 is the date-level transition derived from the release date because Mistral does not publish the exact cutoff time.",
        },
      ],
    },
    {
      model: "Mistral Large 4",
      host: "Microsoft Foundry",
      tier: "Global",
      inputUsd: 0.7,
      cachedUsd: 0.07,
      outputUsd: 2.1,
      contextWindow: 1_000_000,
      confidence: "official",
      notes:
        "Foundry Global Standard matches Mistral's current direct Standard rate. Microsoft publishes a cached-input rate for this model.",
      sourceNote:
        "Microsoft's Foundry post on Mistral Large 4, first published 2026-10-29 and updated 2026-11-11 (version 2.0) with a pricing table, lists Global Standard at $0.70/$0.07/$2.10 per M input/cache/output. The post says the model is deployable in Sweden Central for Global Standard and EU DataZone. Microsoft Learn's region table lists `mistral-large-4-latest` for Global Standard. The full Azure Retail Prices feed captured 2026-11-17 has no Mistral Large 4 meter yet, so the rate comes from Microsoft's table rather than a billing meter.",
      effectiveDate: "2026-11-11",
    },
    {
      model: "Mistral Large 4",
      host: "Microsoft Foundry (US)",
      tier: "DataZone",
      inputUsd: 0.77,
      cachedUsd: 0.077,
      outputUsd: 2.31,
      contextWindow: 1_000_000,
      confidence: "official",
      notes:
        "US Data Zone at 1.10x Global. The post names Sweden Central as the deployment region.",
      sourceNote:
        "Microsoft's Foundry post on Mistral Large 4, first published 2026-10-29 and updated 2026-11-11 (version 2.0) with a pricing table, lists US DataZone at $0.77/$0.077/$2.31 per M input/cache/output. The post says the model is deployable in Sweden Central for Global Standard and EU DataZone. Microsoft Learn's region table lists `mistral-large-4-latest` for Global Standard. The full Azure Retail Prices feed captured 2026-11-17 has no Mistral Large 4 meter yet, so the rate comes from Microsoft's table rather than a billing meter.",
      effectiveDate: "2026-11-11",
    },
    {
      model: "Mistral Large 4",
      host: "Microsoft Foundry (EU)",
      tier: "DataZone",
      inputUsd: 0.84,
      cachedUsd: 0.084,
      outputUsd: 2.52,
      contextWindow: 1_000_000,
      confidence: "official",
      notes:
        "EU Data Zone at 1.20x Global, Microsoft's premium for models launched after September 1, 2026.",
      sourceNote:
        "Microsoft's Foundry post on Mistral Large 4, first published 2026-10-29 and updated 2026-11-11 (version 2.0) with a pricing table, lists EU DataZone at $0.84/$0.084/$2.52 per M input/cache/output. The post says the model is deployable in Sweden Central for Global Standard and EU DataZone. Microsoft Learn's region table lists `mistral-large-4-latest` for Global Standard. The full Azure Retail Prices feed captured 2026-11-17 has no Mistral Large 4 meter yet, so the rate comes from Microsoft's table rather than a billing meter.",
      effectiveDate: "2026-11-11",
    },
  ],
  quirks: [
    {
      title: "Foundry Global matches Mistral's direct API",
      tone: "info",
      body: [
        "Mistral Large 4 costs the same on Microsoft Foundry Global ($0.70/$0.07/$2.10 per M) as on Mistral's own Standard API. US Data Zone adds 10%; EU Data Zone adds 20%, Microsoft's premium for models launched after September 1, 2026.",
      ],
    },
  ],
};
