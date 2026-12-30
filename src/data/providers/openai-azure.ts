import type { Provider } from "../types";


export const openaiAzure: Provider = {
  slug: "openai-azure",
  name: "OpenAI / Azure OpenAI",
  tagline: "GPT-6.3 Astra ($8/$40) and GPT-6.2 Sol ($2/$10) on Direct and Foundry; 30m/12h cache writes apply.",
  intro: [
    "OpenAI released GPT-6.3 Astra (December 11, 2026) at $8/$0.40/$40 per M short context ($16/$0.80/$60 above 272K) and GPT-6.2 Sol (November 17, 2026) at $2/$0.10/$10 ($4/$0.20/$15 above 272K). Both are now metered on Microsoft Foundry Global and Data Zones (1.10x US, 1.20x EU/APAC). On Direct, Batch is 50%, Fast mode is 2x, and eligible background requests save 30% (2h) or 40% (8h).",
    "Models released on or after March 5, 2026 add 10% for regional processing (and Private Inference alpha adds 40%). GPT-6.2 Ultrafast promo pricing ($6/$0.30/$30 on Sol) runs through February 28, 2027, then moves to 6x Standard. Foundry GPT-6.2 Sol lists Flex processing (preview) on Global Standard.",
  ],
  entries: [
    {
      model: "GPT-6.3 Astra",
      host: "OpenAI direct API",
      tier: "Direct",
      inputUsd: 8,
      cachedUsd: 0.4,
      outputUsd: 40,
      contextWindow: 1_050_000,
      maxOutput: 128_000,
      confidence: "official",
      notes:
        "Prompts up to 272K input tokens. No Flex tier; eligible background requests save 30% (2h) or 40% (8h). Separate 30m/12h cache writes listed below.",
      sourceNote:
        "OpenAI API pricing (https://developers.openai.com/api/docs/pricing), captured 2026-12-21: gpt-6.3-astra Short $8/$0.40/$40, 30m write $10, 12h write $20; Batch 50%; Fast 2x.",
      effectiveDate: "2026-12-11",
      cacheWriteRates: [
        { label: "30m write", usd: 10 },
        { label: "12h write", usd: 20 },
      ],
      variants: [
        { label: "Batch", conditions: { serviceTier: "batch" }, inputUsd: 4, cachedUsd: 0.2, outputUsd: 20, confidence: "official", sourceNote: "OpenAI API pricing, captured 2026-12-21: gpt-6.3-astra Batch." },
        { label: "Fast mode", conditions: { serviceTier: "priority" }, inputUsd: 16, cachedUsd: 0.8, outputUsd: 80, confidence: "official", sourceNote: "OpenAI API pricing, captured 2026-12-21: gpt-6.3-astra Fast mode." },
      ],
    },
    {
      model: "GPT-6.3 Astra Long Context",
      host: "OpenAI direct API",
      tier: "Direct",
      inputUsd: 16,
      cachedUsd: 0.8,
      outputUsd: 60,
      contextWindow: 1_050_000,
      maxOutput: 128_000,
      confidence: "official",
      notes:
        "Prompts above 272K input tokens. No Flex tier; eligible background requests save 30% (2h) or 40% (8h).",
      sourceNote:
        "OpenAI API pricing (https://developers.openai.com/api/docs/pricing), captured 2026-12-21: gpt-6.3-astra Long $16/$0.80/$60, 30m write $20, 12h write $40; Batch 50%; Fast 2x.",
      effectiveDate: "2026-12-11",
      cacheWriteRates: [
        { label: "30m write", usd: 20 },
        { label: "12h write", usd: 40 },
      ],
      variants: [
        { label: "Batch", conditions: { serviceTier: "batch" }, inputUsd: 8, cachedUsd: 0.4, outputUsd: 30, confidence: "official", sourceNote: "OpenAI API pricing, captured 2026-12-21: gpt-6.3-astra Long Batch." },
        { label: "Fast mode", conditions: { serviceTier: "priority" }, inputUsd: 32, cachedUsd: 1.6, outputUsd: 120, confidence: "official", sourceNote: "OpenAI API pricing, captured 2026-12-21: gpt-6.3-astra Long Fast mode." },
      ],
    },
    {
      model: "GPT-6.2 Sol",
      host: "OpenAI direct API",
      tier: "Direct",
      inputUsd: 2,
      cachedUsd: 0.1,
      outputUsd: 10,
      contextWindow: 1_050_000,
      maxOutput: 128_000,
      confidence: "official",
      notes:
        "Prompts up to 272K input tokens. No Flex tier; eligible background requests save 30% (2h) or 40% (8h). Ultrafast promo is $6/$0.30/$30 through February 28, 2027 (6x after).",
      sourceNote:
        "OpenAI API pricing (https://developers.openai.com/api/docs/pricing), captured 2026-12-21: gpt-6.2-sol Short $2/$0.10/$10, 30m write $2.50, 12h write $5; Batch 50%; Fast 2x; Ultrafast promo through 2027-02-28.",
      effectiveDate: "2026-11-17",
      cacheWriteRates: [
        { label: "30m write", usd: 2.5 },
        { label: "12h write", usd: 5 },
      ],
      variants: [
        { label: "Batch", conditions: { serviceTier: "batch" }, inputUsd: 1, cachedUsd: 0.05, outputUsd: 5, confidence: "official", sourceNote: "OpenAI API pricing, captured 2026-12-21: gpt-6.2-sol Batch." },
        { label: "Fast mode", conditions: { serviceTier: "priority" }, inputUsd: 4, cachedUsd: 0.2, outputUsd: 20, confidence: "official", sourceNote: "OpenAI API pricing, captured 2026-12-21: gpt-6.2-sol Fast mode." },
        { label: "Ultrafast (promo)", conditions: { serviceTier: "ultrafast", until: "2027-03-01T08:00:00Z" }, inputUsd: 6, cachedUsd: 0.3, outputUsd: 30, confidence: "official", sourceNote: "OpenAI API pricing, captured 2026-12-21: promotional Ultrafast through February 28, 2027 (PT)." },
        { label: "Ultrafast (from March 1)", conditions: { serviceTier: "ultrafast", from: "2027-03-01T08:00:00Z" }, inputUsd: 12, cachedUsd: 0.6, outputUsd: 60, confidence: "official", sourceNote: "OpenAI API pricing, captured 2026-12-21: 6x Standard starting March 1, 2027." },
      ],
    },
    {
      model: "GPT-6.2 Sol Long Context",
      host: "OpenAI direct API",
      tier: "Direct",
      inputUsd: 4,
      cachedUsd: 0.2,
      outputUsd: 15,
      contextWindow: 1_050_000,
      maxOutput: 128_000,
      confidence: "official",
      notes:
        "Prompts above 272K input tokens. No Flex tier; eligible background requests save 30% (2h) or 40% (8h).",
      sourceNote:
        "OpenAI API pricing (https://developers.openai.com/api/docs/pricing), captured 2026-12-21: gpt-6.2-sol Long $4/$0.20/$15, 30m write $5, 12h write $10; Batch 50%; Fast 2x.",
      effectiveDate: "2026-11-17",
      cacheWriteRates: [
        { label: "30m write", usd: 5 },
        { label: "12h write", usd: 10 },
      ],
      variants: [
        { label: "Batch", conditions: { serviceTier: "batch" }, inputUsd: 2, cachedUsd: 0.1, outputUsd: 7.5, confidence: "official", sourceNote: "OpenAI API pricing, captured 2026-12-21: gpt-6.2-sol Long Batch." },
        { label: "Fast mode", conditions: { serviceTier: "priority" }, inputUsd: 8, cachedUsd: 0.4, outputUsd: 30, confidence: "official", sourceNote: "OpenAI API pricing, captured 2026-12-21: gpt-6.2-sol Long Fast mode." },
        { label: "Ultrafast (promo)", conditions: { serviceTier: "ultrafast", until: "2027-03-01T08:00:00Z" }, inputUsd: 12, cachedUsd: 0.6, outputUsd: 45, confidence: "official", sourceNote: "OpenAI API pricing, captured 2026-12-21: promotional Ultrafast Long Context through February 28, 2027 (PT)." },
        { label: "Ultrafast (from March 1)", conditions: { serviceTier: "ultrafast", from: "2027-03-01T08:00:00Z" }, inputUsd: 24, cachedUsd: 1.2, outputUsd: 90, confidence: "official", sourceNote: "OpenAI API pricing, captured 2026-12-21: 6x Standard Long Context starting March 1, 2027." },
      ],
    },
    {
      model: "GPT-6.3 Astra",
      tier: "Global",
      inputUsd: 8,
      cachedUsd: 0.4,
      outputUsd: 40,
      contextWindow: 1_050_000,
      maxOutput: 128_000,
      confidence: "official",
      notes: "Microsoft Foundry Global Standard (prompts up to 272K). Accepts text and images at launch.",
      sourceNote:
        "Azure Retail Prices API, productName 'Azure OpenAI GPT6', captured 2026-12-21: effective 2026-12-01 meters '6.3 astra ShortCo Inp/Cd Inp/Opt Std Gl 1M Tokens' ($8/$0.40/$40) and 30m/12h writes ($10/$20). Listed on Microsoft Learn models-sold-directly-by-azure.",
      effectiveDate: "2026-12-01",
      cacheWriteRates: [
        { label: "30m write", usd: 10 },
        { label: "12h write", usd: 20 },
      ],
    },
    {
      model: "GPT-6.3 Astra Long Context",
      tier: "Global",
      inputUsd: 16,
      cachedUsd: 0.8,
      outputUsd: 60,
      contextWindow: 1_050_000,
      maxOutput: 128_000,
      confidence: "official",
      notes: "Microsoft Foundry Global Standard (prompts above 272K).",
      sourceNote:
        "Azure Retail Prices API, productName 'Azure OpenAI GPT6', captured 2026-12-21: effective 2026-12-01 meters '6.3 astra LongCo Inp/Cd Inp/Opt Std Gl 1M Tokens' ($16/$0.80/$60) and 30m/12h writes ($20/$40).",
      effectiveDate: "2026-12-01",
      cacheWriteRates: [
        { label: "30m write", usd: 20 },
        { label: "12h write", usd: 40 },
      ],
    },
    {
      model: "GPT-6.3 Astra",
      host: "US Data Zone",
      tier: "DataZone",
      inputUsd: 8.8,
      cachedUsd: 0.44,
      outputUsd: 44,
      contextWindow: 1_050_000,
      maxOutput: 128_000,
      confidence: "official",
      notes: "Foundry US Data Zone Standard (1.10x Global, prompts up to 272K).",
      sourceNote:
        "Azure Retail Prices API, productName 'Azure OpenAI GPT6', captured 2026-12-21: effective 2026-12-01 meters '6.3 astra ShortCo ... Std DZ 1M Tokens' at $8.80/$0.44/$44.",
      effectiveDate: "2026-12-01",
    },
    {
      model: "GPT-6.3 Astra Long Context",
      host: "US Data Zone",
      tier: "DataZone",
      inputUsd: 17.6,
      cachedUsd: 0.88,
      outputUsd: 66,
      contextWindow: 1_050_000,
      maxOutput: 128_000,
      confidence: "official",
      notes: "Foundry US Data Zone Standard (1.10x Global, prompts above 272K).",
      sourceNote:
        "Azure Retail Prices API, productName 'Azure OpenAI GPT6', captured 2026-12-21: effective 2026-12-01 meters '6.3 astra LongCo ... Std DZ 1M Tokens' at $17.60/$0.88/$66.",
      effectiveDate: "2026-12-01",
    },
    {
      model: "GPT-6.3 Astra",
      host: "EU/APAC Data Zone",
      tier: "DataZone",
      inputUsd: 9.6,
      cachedUsd: 0.48,
      outputUsd: 48,
      contextWindow: 1_050_000,
      maxOutput: 128_000,
      confidence: "official",
      notes: "Foundry EU/APAC Data Zone Standard (1.20x Global, prompts up to 272K).",
      sourceNote:
        "Azure Retail Prices API, productName 'Azure OpenAI GPT6', captured 2026-12-21: effective 2026-12-01 meters '6.3 astra ShortCo ... Std DZ 1M Tokens' at $9.60/$0.48/$48 (12h write $24, 30m write $12).",
      effectiveDate: "2026-12-01",
      cacheWriteRates: [
        { label: "30m write", usd: 12 },
        { label: "12h write", usd: 24 },
      ],
    },
    {
      model: "GPT-6.3 Astra Long Context",
      host: "EU/APAC Data Zone",
      tier: "DataZone",
      inputUsd: 19.2,
      cachedUsd: 0.96,
      outputUsd: 72,
      contextWindow: 1_050_000,
      maxOutput: 128_000,
      confidence: "official",
      notes: "Foundry EU/APAC Data Zone Standard (1.20x Global, prompts above 272K).",
      sourceNote:
        "Azure Retail Prices API, productName 'Azure OpenAI GPT6', captured 2026-12-21: effective 2026-12-01 meters '6.3 astra LongCo ... Std DZ 1M Tokens' at $19.20/$0.96/$72 (30m write $24).",
      effectiveDate: "2026-12-01",
      cacheWriteRates: [
        { label: "30m write", usd: 24 },
      ],
    },
    {
      model: "GPT-6.2 Sol",
      tier: "Global",
      inputUsd: 2,
      cachedUsd: 0.1,
      outputUsd: 10,
      contextWindow: 1_050_000,
      maxOutput: 128_000,
      confidence: "official",
      notes: "Microsoft Foundry Global Standard (prompts up to 272K). Flex processing (preview) is 50% of Standard.",
      sourceNote:
        "Verified 2026-12-21 against azure.microsoft.com/en-us/pricing/details/azure-openai/ and Azure Retail Prices API ('6.2-sol ShCo ... Gl 1M Tokens', eff. 2026-11-01): Standard $2/$0.10/$10, 30m write $2.50, 12h write $5, Flex $1/$0.05/$5.",
      effectiveDate: "2026-11-01",
      cacheWriteRates: [
        { label: "30m write", usd: 2.5 },
        { label: "12h write", usd: 5 },
      ],
      variants: [
        { label: "Flex", conditions: { serviceTier: "flex" }, inputUsd: 1, cachedUsd: 0.05, outputUsd: 5, confidence: "official", sourceNote: "Azure Retail Prices API, captured 2026-12-21: '6.2-sol ShCo ... Flex Gl 1M Tokens' (eff. 2026-11-01)." },
      ],
    },
    {
      model: "GPT-6.2 Sol Long Context",
      tier: "Global",
      inputUsd: 4,
      cachedUsd: 0.2,
      outputUsd: 15,
      contextWindow: 1_050_000,
      maxOutput: 128_000,
      confidence: "official",
      notes: "Microsoft Foundry Global Standard (prompts above 272K). Flex processing (preview) is 50% of Standard.",
      sourceNote:
        "Verified 2026-12-21 against azure.microsoft.com/en-us/pricing/details/azure-openai/ and Azure Retail Prices API ('6.2-sol LoCo ... Gl 1M Tokens', eff. 2026-11-01): Standard $4/$0.20/$15, 30m write $5, 12h write $10, Flex $2/$0.10/$7.50.",
      effectiveDate: "2026-11-01",
      cacheWriteRates: [
        { label: "30m write", usd: 5 },
        { label: "12h write", usd: 10 },
      ],
      variants: [
        { label: "Flex", conditions: { serviceTier: "flex" }, inputUsd: 2, cachedUsd: 0.1, outputUsd: 7.5, confidence: "official", sourceNote: "Azure Retail Prices API, captured 2026-12-21: '6.2-sol LoCo ... Flex Gl 1M Tokens' (eff. 2026-11-01)." },
      ],
    },
    {
      model: "GPT-6.2 Sol",
      host: "US Data Zone",
      tier: "DataZone",
      inputUsd: 2.2,
      cachedUsd: 0.11,
      outputUsd: 11,
      contextWindow: 1_050_000,
      maxOutput: 128_000,
      confidence: "official",
      notes: "Foundry US Data Zone Standard (1.10x Global, prompts up to 272K).",
      sourceNote:
        "Verified 2026-12-21 against azure.microsoft.com/en-us/pricing/details/azure-openai/ and Azure Retail Prices API ('6.2-sol ShCo Opt Std DZ', eff. 2026-11-01): $2.20/$0.11/$11, 30m write $2.75, 12h write $5.50.",
      effectiveDate: "2026-11-01",
      cacheWriteRates: [
        { label: "30m write", usd: 2.75 },
        { label: "12h write", usd: 5.5 },
      ],
    },
    {
      model: "GPT-6.2 Sol Long Context",
      host: "US Data Zone",
      tier: "DataZone",
      inputUsd: 4.4,
      cachedUsd: 0.22,
      outputUsd: 16.5,
      contextWindow: 1_050_000,
      maxOutput: 128_000,
      confidence: "official",
      notes: "Foundry US Data Zone Standard (1.10x Global, prompts above 272K).",
      sourceNote:
        "Verified 2026-12-21 against azure.microsoft.com/en-us/pricing/details/azure-openai/ and Azure Retail Prices API ('6.2-sol LoCo ... Std DZ', eff. 2026-11-01): $4.40/$0.22/$16.50, 30m write $5.50, 12h write $11.",
      effectiveDate: "2026-11-01",
      cacheWriteRates: [
        { label: "30m write", usd: 5.5 },
        { label: "12h write", usd: 11 },
      ],
    },
    {
      model: "GPT-6.1 Terra",
      host: "OpenAI direct API",
      tier: "Direct",
      inputUsd: 1,
      cachedUsd: 0.05,
      outputUsd: 5,
      confidence: "official",
      notes: "Prompts up to 272K input tokens. Separate cache-write fees are not included.",
      sourceNote: "Verified 2026-11-05 against https://developers.openai.com/api/docs/models/gpt-6.1-terra and https://developers.openai.com/api/docs/pricing. Above 272K prompt tokens, input/cache rates double and output is 1.5x. Batch/Flex are half Standard; Fast is 2x. Cache writes are separate.",
      effectiveDate: "2026-10-26",
      contextWindow: 1050000,
      maxOutput: 128000,
      cacheWriteRates: [
        { label: "30m write", usd: 1.25 },
        { label: "12h write", usd: 2.5 },
      ],
      variants: [
        {
          label: "Batch",
          conditions: {
            serviceTier: "batch"
          },
          inputUsd: 0.5,
          cachedUsd: 0.025,
          outputUsd: 2.5,
          confidence: "official",
          sourceNote: "Verified 2026-11-05 against https://developers.openai.com/api/docs/models/gpt-6.1-terra and https://developers.openai.com/api/docs/pricing. Above 272K prompt tokens, input/cache rates double and output is 1.5x. Batch/Flex are half Standard; Fast is 2x. Cache writes are separate."
        },
        {
          label: "Flex",
          conditions: {
            serviceTier: "flex"
          },
          inputUsd: 0.5,
          cachedUsd: 0.025,
          outputUsd: 2.5,
          confidence: "official",
          sourceNote: "Verified 2026-11-05 against https://developers.openai.com/api/docs/models/gpt-6.1-terra and https://developers.openai.com/api/docs/pricing. Above 272K prompt tokens, input/cache rates double and output is 1.5x. Batch/Flex are half Standard; Fast is 2x. Cache writes are separate."
        },
        {
          label: "Fast mode",
          conditions: {
            serviceTier: "priority"
          },
          inputUsd: 2,
          cachedUsd: 0.1,
          outputUsd: 10,
          confidence: "official",
          sourceNote: "Verified 2026-11-05 against https://developers.openai.com/api/docs/models/gpt-6.1-terra and https://developers.openai.com/api/docs/pricing. Above 272K prompt tokens, input/cache rates double and output is 1.5x. Batch/Flex are half Standard; Fast is 2x. Cache writes are separate."
        }
      ]
    },
    {
      model: "GPT-6.1 Terra Long Context",
      host: "OpenAI direct API",
      tier: "Direct",
      inputUsd: 2,
      cachedUsd: 0.1,
      outputUsd: 7.5,
      confidence: "official",
      notes: "Prompts above 272K input tokens. Separate cache-write fees are not included.",
      sourceNote: "Verified 2026-11-05 against https://developers.openai.com/api/docs/models/gpt-6.1-terra and https://developers.openai.com/api/docs/pricing. Above 272K prompt tokens, input/cache rates double and output is 1.5x. Batch/Flex are half Standard; Fast is 2x. Cache writes are separate.",
      effectiveDate: "2026-10-26",
      contextWindow: 1050000,
      maxOutput: 128000,
      variants: [
        {
          label: "Batch",
          conditions: {
            serviceTier: "batch"
          },
          inputUsd: 1.0,
          cachedUsd: 0.05,
          outputUsd: 3.75,
          confidence: "official",
          sourceNote: "Verified 2026-11-05 against https://developers.openai.com/api/docs/models/gpt-6.1-terra and https://developers.openai.com/api/docs/pricing. Above 272K prompt tokens, input/cache rates double and output is 1.5x. Batch/Flex are half Standard; Fast is 2x. Cache writes are separate."
        },
        {
          label: "Flex",
          conditions: {
            serviceTier: "flex"
          },
          inputUsd: 1.0,
          cachedUsd: 0.05,
          outputUsd: 3.75,
          confidence: "official",
          sourceNote: "Verified 2026-11-05 against https://developers.openai.com/api/docs/models/gpt-6.1-terra and https://developers.openai.com/api/docs/pricing. Above 272K prompt tokens, input/cache rates double and output is 1.5x. Batch/Flex are half Standard; Fast is 2x. Cache writes are separate."
        },
        {
          label: "Fast mode",
          conditions: {
            serviceTier: "priority"
          },
          inputUsd: 4,
          cachedUsd: 0.2,
          outputUsd: 15.0,
          confidence: "official",
          sourceNote: "Verified 2026-11-05 against https://developers.openai.com/api/docs/models/gpt-6.1-terra and https://developers.openai.com/api/docs/pricing. Above 272K prompt tokens, input/cache rates double and output is 1.5x. Batch/Flex are half Standard; Fast is 2x. Cache writes are separate."
        }
      ]
    },
    {
      model: "GPT-6.1 Terra",
      host: "Azure OpenAI",
      tier: "Global",
      inputUsd: 1,
      cachedUsd: 0.05,
      outputUsd: 5,
      confidence: "official",
      notes: "Prompts up to 272K input tokens. Separate cache-write fees are not included.",
      sourceNote: "Microsoft October 26 launch table, checked 2026-11-05: https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/gpt-6-1-terra-now-generally-available-in-microsoft-foundry-build-agents-that-see/4567769 . Published Global and US/EU/APAC Data Zone prices; no matching Terra 6.1 meter in the November 5 Retail Prices feed. Cache writes excluded.",
      effectiveDate: "2026-10-26"
    },
    {
      model: "GPT-6.1 Terra Long Context",
      host: "Azure OpenAI",
      tier: "Global",
      inputUsd: 2,
      cachedUsd: 0.1,
      outputUsd: 7.5,
      confidence: "official",
      notes: "Prompts above 272K input tokens. Separate cache-write fees are not included.",
      sourceNote: "Microsoft October 26 launch table, checked 2026-11-05: https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/gpt-6-1-terra-now-generally-available-in-microsoft-foundry-build-agents-that-see/4567769 . Published Global and US/EU/APAC Data Zone prices; no matching Terra 6.1 meter in the November 5 Retail Prices feed. Cache writes excluded.",
      effectiveDate: "2026-10-26"
    },
    {
      model: "GPT-6.1 Terra",
      host: "Azure OpenAI (US)",
      tier: "DataZone",
      inputUsd: 1.1,
      cachedUsd: 0.055,
      outputUsd: 5.5,
      confidence: "official",
      notes: "Prompts up to 272K input tokens. Separate cache-write fees are not included.",
      sourceNote: "Microsoft October 26 launch table, checked 2026-11-05: https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/gpt-6-1-terra-now-generally-available-in-microsoft-foundry-build-agents-that-see/4567769 . Published Global and US/EU/APAC Data Zone prices; no matching Terra 6.1 meter in the November 5 Retail Prices feed. Cache writes excluded.",
      effectiveDate: "2026-10-26"
    },
    {
      model: "GPT-6.1 Terra Long Context",
      host: "Azure OpenAI (US)",
      tier: "DataZone",
      inputUsd: 2.2,
      cachedUsd: 0.11,
      outputUsd: 8.25,
      confidence: "official",
      notes: "Prompts above 272K input tokens. Separate cache-write fees are not included.",
      sourceNote: "Microsoft October 26 launch table, checked 2026-11-05: https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/gpt-6-1-terra-now-generally-available-in-microsoft-foundry-build-agents-that-see/4567769 . Published Global and US/EU/APAC Data Zone prices; no matching Terra 6.1 meter in the November 5 Retail Prices feed. Cache writes excluded.",
      effectiveDate: "2026-10-26"
    },
    {
      model: "GPT-6.1 Terra",
      host: "Azure OpenAI (EU)",
      tier: "DataZone",
      inputUsd: 1.2,
      cachedUsd: 0.06,
      outputUsd: 6,
      confidence: "official",
      notes: "Prompts up to 272K input tokens. Separate cache-write fees are not included.",
      sourceNote: "Microsoft October 26 launch table, checked 2026-11-05: https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/gpt-6-1-terra-now-generally-available-in-microsoft-foundry-build-agents-that-see/4567769 . Published Global and US/EU/APAC Data Zone prices; no matching Terra 6.1 meter in the November 5 Retail Prices feed. Cache writes excluded.",
      effectiveDate: "2026-10-26"
    },
    {
      model: "GPT-6.1 Terra Long Context",
      host: "Azure OpenAI (EU)",
      tier: "DataZone",
      inputUsd: 2.4,
      cachedUsd: 0.12,
      outputUsd: 9,
      confidence: "official",
      notes: "Prompts above 272K input tokens. Separate cache-write fees are not included.",
      sourceNote: "Microsoft October 26 launch table, checked 2026-11-05: https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/gpt-6-1-terra-now-generally-available-in-microsoft-foundry-build-agents-that-see/4567769 . Published Global and US/EU/APAC Data Zone prices; no matching Terra 6.1 meter in the November 5 Retail Prices feed. Cache writes excluded.",
      effectiveDate: "2026-10-26"
    },
    {
      model: "GPT-6.1 Terra",
      host: "Azure OpenAI (APAC)",
      tier: "DataZone",
      inputUsd: 1.2,
      cachedUsd: 0.06,
      outputUsd: 6,
      confidence: "official",
      notes: "Prompts up to 272K input tokens. Separate cache-write fees are not included.",
      sourceNote: "Microsoft October 26 launch table, checked 2026-11-05: https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/gpt-6-1-terra-now-generally-available-in-microsoft-foundry-build-agents-that-see/4567769 . Published Global and US/EU/APAC Data Zone prices; no matching Terra 6.1 meter in the November 5 Retail Prices feed. Cache writes excluded.",
      effectiveDate: "2026-10-26"
    },
    {
      model: "GPT-6.1 Terra Long Context",
      host: "Azure OpenAI (APAC)",
      tier: "DataZone",
      inputUsd: 2.4,
      cachedUsd: 0.12,
      outputUsd: 9,
      confidence: "official",
      notes: "Prompts above 272K input tokens. Separate cache-write fees are not included.",
      sourceNote: "Microsoft October 26 launch table, checked 2026-11-05: https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/gpt-6-1-terra-now-generally-available-in-microsoft-foundry-build-agents-that-see/4567769 . Published Global and US/EU/APAC Data Zone prices; no matching Terra 6.1 meter in the November 5 Retail Prices feed. Cache writes excluded.",
      effectiveDate: "2026-10-26"
    },
    {
      model: "GPT-6 Rosalind",
      host: "OpenAI direct API",
      tier: "Direct",
      inputUsd: 15,
      cachedUsd: 1.5,
      outputUsd: 75,
      confidence: "official",
      notes: "Approved internal life-sciences research only. Standard short-context pricing; separate cache-write fees apply.",
      sourceNote: "OpenAI API pricing and changelog, checked 2026-11-05: https://developers.openai.com/api/docs/pricing and https://developers.openai.com/api/docs/changelog . Rates read from the Short/Long selectors. No matching Foundry meter; no Foundry price inferred.",
      effectiveDate: "2026-10-30"
    },
    {
      model: "GPT-6 Rosalind Long Context",
      host: "OpenAI direct API",
      tier: "Direct",
      inputUsd: 30,
      cachedUsd: 3,
      outputUsd: 112.5,
      confidence: "official",
      notes: "Approved internal life-sciences research only. Published Long-context pricing; separate cache-write fees apply.",
      sourceNote: "OpenAI API pricing and changelog, checked 2026-11-05: https://developers.openai.com/api/docs/pricing and https://developers.openai.com/api/docs/changelog . Rates read from the Short/Long selectors. No matching Foundry meter; no Foundry price inferred.",
      effectiveDate: "2026-10-30"
    },
    {
      model: "GPT-6 Cyber",
      host: "OpenAI direct API",
      tier: "Direct",
      inputUsd: 20,
      cachedUsd: 2,
      outputUsd: 100,
      confidence: "official",
      notes: "Requires Daybreak Red approval. Published short-context rate only; the pricing table does not publish a long-context rate. Separate cache-write fees apply.",
      sourceNote: "OpenAI API pricing and changelog, checked 2026-11-05: https://developers.openai.com/api/docs/pricing and https://developers.openai.com/api/docs/changelog . Rates read from the Short/Long selectors. No matching Foundry meter; no Foundry price inferred.",
      effectiveDate: "2026-11-05"
    },
    {
      model: "GPT-6 Astra",
      host: "OpenAI direct API",
      tier: "Direct",
      inputUsd: 10.0,
      cachedUsd: 1.0,
      outputUsd: 50.0,
      contextWindow: 1_050_000,
      maxOutput: 128_000,
      confidence: "official",
      notes:
        "OpenAI API Standard short-context rate. Prompts above 272K input tokens use the separate long-context row below; Batch and Flex are half price, Fast mode is 2x, and Ultrafast is 6x Standard.",
      sourceNote:
        "OpenAI's official GPT-6 Astra model page (developers.openai.com/api/docs/models/gpt-6-astra), captured 2026-09-07: the live API model is `gpt-6-astra` with a 1,050,000-token context window, 128,000 max output, and $10/M input, $1/M cached input, $12.50/M cache writes and $50/M output. The OpenAI API pricing page confirms the same Standard row and publishes the Batch, Flex and Fast-mode schedules.",
      effectiveDate: "2026-09-07",
      variants: [
        {
          label: "Batch",
          conditions: { serviceTier: "batch" },
          inputUsd: 5.0,
          cachedUsd: 0.5,
          outputUsd: 25.0,
          confidence: "official",
          sourceNote:
            "OpenAI's official GPT-6 Astra model page, captured 2026-09-07, states that Batch is priced at 50% of Standard; the explicit $5/$0.50/$25 per M values match the OpenAI API pricing table.",
        },
        {
          label: "Flex",
          conditions: { serviceTier: "flex" },
          inputUsd: 5.0,
          cachedUsd: 0.5,
          outputUsd: 25.0,
          confidence: "official",
          sourceNote:
            "OpenAI's official GPT-6 Astra model page, captured 2026-09-07, states that Flex is priced at 50% of Standard; the explicit $5/$0.50/$25 per M values match the OpenAI API pricing table.",
        },
        {
          label: "Fast mode",
          conditions: { serviceTier: "priority" },
          inputUsd: 20.0,
          cachedUsd: 2.0,
          outputUsd: 100.0,
          confidence: "official",
          sourceNote:
            "OpenAI's official GPT-6 Astra model page, captured 2026-09-07, states that Fast mode is priced at 2x the applicable Standard rate; the explicit $20/$2/$100 per M values match the OpenAI API pricing table. The catalog's `priority` service-tier value maps to OpenAI's Fast mode label.",
        },
        {
          label: "Ultrafast",
          conditions: { serviceTier: "ultrafast" },
          inputUsd: 60.0,
          cachedUsd: 6.0,
          outputUsd: 300.0,
          confidence: "official",
          sourceNote:
            "OpenAI's API pricing page, captured 2026-10-11, publishes GPT-6 Astra Ultrafast at $60/M input, $6/M cached input and $300/M output for short-context prompts. Cache writes are billed separately and are outside this schema.",
        },
      ],
    },
    {
      model: "GPT-6 Astra Long Context",
      host: "OpenAI direct API",
      tier: "Direct",
      inputUsd: 20.0,
      cachedUsd: 2.0,
      outputUsd: 75.0,
      contextWindow: 1_050_000,
      maxOutput: 128_000,
      confidence: "official",
      notes:
        "OpenAI API Standard long-context rate for prompts above 272K input tokens. Batch and Flex are half price, Fast mode is 2x, and Ultrafast is 6x Standard.",
      sourceNote:
        "OpenAI's official GPT-6 Astra model page (developers.openai.com/api/docs/models/gpt-6-astra), captured 2026-09-07: prompts above 272K input tokens are charged at 2x input/cache rates and 1.5x output, giving $20/M input, $2/M cached input, $25/M cache writes and $75/M output. The OpenAI API pricing page confirms the same long-context Standard row and publishes the Batch, Flex and Fast-mode schedules.",
      effectiveDate: "2026-09-07",
      variants: [
        {
          label: "Batch",
          conditions: { serviceTier: "batch" },
          inputUsd: 10.0,
          cachedUsd: 1.0,
          outputUsd: 37.5,
          confidence: "official",
          sourceNote:
            "OpenAI's official GPT-6 Astra model page, captured 2026-09-07, states that Batch is priced at 50% of the long-context Standard rate; the explicit $10/$1/$37.50 per M values match the OpenAI API pricing table.",
        },
        {
          label: "Flex",
          conditions: { serviceTier: "flex" },
          inputUsd: 10.0,
          cachedUsd: 1.0,
          outputUsd: 37.5,
          confidence: "official",
          sourceNote:
            "OpenAI's official GPT-6 Astra model page, captured 2026-09-07, states that Flex is priced at 50% of the long-context Standard rate; the explicit $10/$1/$37.50 per M values match the OpenAI API pricing table.",
        },
        {
          label: "Fast mode",
          conditions: { serviceTier: "priority" },
          inputUsd: 40.0,
          cachedUsd: 4.0,
          outputUsd: 150.0,
          confidence: "official",
          sourceNote:
            "OpenAI's official GPT-6 Astra model page, captured 2026-09-07, states that Fast mode is priced at 2x the applicable long-context Standard rate; the explicit $40/$4/$150 per M values match the OpenAI API pricing table. The catalog's `priority` service-tier value maps to OpenAI's Fast mode label.",
        },
        {
          label: "Ultrafast",
          conditions: { serviceTier: "ultrafast" },
          inputUsd: 120.0,
          cachedUsd: 12.0,
          outputUsd: 450.0,
          confidence: "official",
          sourceNote:
            "OpenAI's API pricing page, captured 2026-10-11, publishes GPT-6 Astra Ultrafast at $120/M input, $12/M cached input and $450/M output for prompts above 272K input tokens. Cache writes are billed separately and are outside this schema.",
        },
      ],
    },
    {
      model: "GPT-6.1 Sol",
      host: "OpenAI direct API",
      tier: "Direct",
      inputUsd: 2.0,
      cachedUsd: 0.1,
      outputUsd: 10.0,
      contextWindow: 1_050_000,
      maxOutput: 128_000,
      confidence: "official",
      notes:
        "Standard short-context rate for prompts up to 272K input tokens. Prompts above 272K use the long-context row below. Batch and Flex are half price; Fast mode is 2x and Ultrafast is 6x.",
      sourceNote:
        "OpenAI's official GPT-6.1 Sol model page and API pricing page, captured 2026-09-30: Standard short-context pricing is $2/M input, $0.10/M cached input, and $10/M output, with a 1,050,000-token context and 128,000 max output. Cache writes are billed separately and are outside this schema.",
      effectiveDate: "2026-09-29",
      variants: [
        {
          label: "Batch",
          conditions: { serviceTier: "batch" },
          inputUsd: 1.0,
          cachedUsd: 0.05,
          outputUsd: 5.0,
          confidence: "official",
          sourceNote:
            "OpenAI's GPT-6.1 Sol model page, captured 2026-09-30, states Batch is 50% of Standard; the explicit $1/$0.05/$5 per M values are stored here. Cache writes are outside this schema.",
        },
        {
          label: "Flex",
          conditions: { serviceTier: "flex" },
          inputUsd: 1.0,
          cachedUsd: 0.05,
          outputUsd: 5.0,
          confidence: "official",
          sourceNote:
            "OpenAI's GPT-6.1 Sol model page, captured 2026-09-30, states Flex is 50% of Standard; the explicit $1/$0.05/$5 per M values are stored here. Cache writes are outside this schema.",
        },
        {
          label: "Fast mode",
          conditions: { serviceTier: "priority" },
          inputUsd: 4.0,
          cachedUsd: 0.2,
          outputUsd: 20.0,
          confidence: "official",
          sourceNote:
            "OpenAI's GPT-6.1 Sol model page, captured 2026-09-30, states Fast mode is 2x Standard; the explicit $4/$0.20/$20 per M values are stored here. The catalog's `priority` service-tier value maps to OpenAI Fast mode.",
        },
        {
          label: "Ultrafast",
          conditions: { serviceTier: "ultrafast" },
          inputUsd: 12.0,
          cachedUsd: 0.6,
          outputUsd: 60.0,
          confidence: "official",
          sourceNote:
            "OpenAI's API pricing page, captured 2026-10-11, publishes GPT-6.1 Sol Ultrafast at $12/M input, $0.60/M cached input and $60/M output for short-context prompts. The OpenAI API changelog says Ultrafast became available for GPT-6.1 Sol on October 8, 2026. Cache writes are billed separately and are outside this schema.",
        },
      ],
    },
    {
      model: "GPT-6.1 Sol Long Context",
      host: "OpenAI direct API",
      tier: "Direct",
      inputUsd: 4.0,
      cachedUsd: 0.2,
      outputUsd: 15.0,
      contextWindow: 1_050_000,
      maxOutput: 128_000,
      confidence: "official",
      notes:
        "Standard long-context rate for prompts above 272K input tokens. Batch and Flex are half price; Fast mode is 2x and Ultrafast is 6x.",
      sourceNote:
        "OpenAI's official GPT-6.1 Sol model page and API pricing page, captured 2026-09-30: prompts above 272K input tokens use $4/M input, $0.20/M cached input, and $15/M output, with a 1,050,000-token context and 128,000 max output. Cache writes are billed separately and are outside this schema.",
      effectiveDate: "2026-09-29",
      variants: [
        {
          label: "Batch",
          conditions: { serviceTier: "batch" },
          inputUsd: 2.0,
          cachedUsd: 0.1,
          outputUsd: 7.5,
          confidence: "official",
          sourceNote:
            "OpenAI's GPT-6.1 Sol model page, captured 2026-09-30, states Batch is 50% of the long-context Standard rate; the explicit $2/$0.10/$7.50 per M values are stored here. Cache writes are outside this schema.",
        },
        {
          label: "Flex",
          conditions: { serviceTier: "flex" },
          inputUsd: 2.0,
          cachedUsd: 0.1,
          outputUsd: 7.5,
          confidence: "official",
          sourceNote:
            "OpenAI's GPT-6.1 Sol model page, captured 2026-09-30, states Flex is 50% of the long-context Standard rate; the explicit $2/$0.10/$7.50 per M values are stored here. Cache writes are outside this schema.",
        },
        {
          label: "Fast mode",
          conditions: { serviceTier: "priority" },
          inputUsd: 8.0,
          cachedUsd: 0.4,
          outputUsd: 30.0,
          confidence: "official",
          sourceNote:
            "OpenAI's GPT-6.1 Sol model page, captured 2026-09-30, states Fast mode is 2x the long-context Standard rate; the explicit $8/$0.40/$30 per M values are stored here. The catalog's `priority` service-tier value maps to OpenAI Fast mode.",
        },
        {
          label: "Ultrafast",
          conditions: { serviceTier: "ultrafast" },
          inputUsd: 24.0,
          cachedUsd: 1.2,
          outputUsd: 90.0,
          confidence: "official",
          sourceNote:
            "OpenAI's API pricing page, captured 2026-10-11, publishes GPT-6.1 Sol Ultrafast at $24/M input, $1.20/M cached input and $90/M output for prompts above 272K input tokens. The OpenAI API changelog says Ultrafast became available for GPT-6.1 Sol on October 8, 2026. Cache writes are billed separately and are outside this schema.",
        },
      ],
    },
    {
      model: "GPT-6 Luna",
      host: "OpenAI direct API",
      tier: "Direct",
      inputUsd: 0.1,
      cachedUsd: 0.01,
      outputUsd: 0.5,
      contextWindow: 1_050_000,
      maxOutput: 128_000,
      confidence: "official",
      notes:
        "Global Standard short-context rate for prompts up to 272K input tokens. Prompts above 272K use the long-context row below. Batch and Flex are half price; Fast mode is 2x. OpenAI's optional regional-processing premium is not represented as a separate Direct lane.",
      sourceNote:
        "OpenAI's official GPT-6 Luna model page (developers.openai.com/api/docs/models/gpt-6-luna), captured 2026-09-23: standard pricing is $0.10/M input, $0.01/M cached input, and $0.50/M output below 272K prompt tokens, with a 1,050,000-token context and 128,000 max output. Cache writes are outside this schema.",
      effectiveDate: "2026-09-22",
      variants: [
        {
          label: "Batch",
          conditions: { serviceTier: "batch" },
          inputUsd: 0.05,
          cachedUsd: 0.005,
          outputUsd: 0.25,
          confidence: "official",
          sourceNote:
            "OpenAI's official GPT-6 Luna model page, captured 2026-09-23, states Batch is 50% of Standard; the explicit $0.05/$0.005/$0.25 per M rates are stored here. Cache-write pricing is outside the schema.",
        },
        {
          label: "Flex",
          conditions: { serviceTier: "flex" },
          inputUsd: 0.05,
          cachedUsd: 0.005,
          outputUsd: 0.25,
          confidence: "official",
          sourceNote:
            "OpenAI's official GPT-6 Luna model page, captured 2026-09-23, states Flex is 50% of Standard; the explicit $0.05/$0.005/$0.25 per M rates are stored here. Cache-write pricing is outside the schema.",
        },
        {
          label: "Fast mode",
          conditions: { serviceTier: "priority" },
          inputUsd: 0.2,
          cachedUsd: 0.02,
          outputUsd: 1.0,
          confidence: "official",
          sourceNote:
            "OpenAI's official GPT-6 Luna model page, captured 2026-09-23, states Fast mode is 2x Standard; the explicit $0.20/$0.02/$1 per M rates are stored here. The catalog's `priority` service tier maps to OpenAI Fast mode.",
        },
      ],
    },
    {
      model: "GPT-6 Luna Long Context",
      host: "OpenAI direct API",
      tier: "Direct",
      inputUsd: 0.2,
      cachedUsd: 0.02,
      outputUsd: 0.75,
      contextWindow: 1_050_000,
      maxOutput: 128_000,
      confidence: "official",
      notes:
        "Global Standard long-context rate for prompts above 272K input tokens. Batch and Flex are half price; Fast mode is 2x. OpenAI's optional regional-processing premium is not represented as a separate Direct lane.",
      sourceNote:
        "OpenAI's official GPT-6 Luna model page (developers.openai.com/api/docs/models/gpt-6-luna), captured 2026-09-23: prompts with more than 272K input tokens use $0.20/M input, $0.02/M cached input, and $0.75/M output, with a 1,050,000-token context and 128,000 max output. Cache writes are outside this schema.",
      effectiveDate: "2026-09-22",
      variants: [
        {
          label: "Batch",
          conditions: { serviceTier: "batch" },
          inputUsd: 0.1,
          cachedUsd: 0.01,
          outputUsd: 0.375,
          confidence: "official",
          sourceNote:
            "OpenAI's official GPT-6 Luna model page, captured 2026-09-23, states Batch is 50% of the long-context Standard rate; the explicit $0.10/$0.01/$0.375 per M rates are stored here. Cache-write pricing is outside the schema.",
        },
        {
          label: "Flex",
          conditions: { serviceTier: "flex" },
          inputUsd: 0.1,
          cachedUsd: 0.01,
          outputUsd: 0.375,
          confidence: "official",
          sourceNote:
            "OpenAI's official GPT-6 Luna model page, captured 2026-09-23, states Flex is 50% of the long-context Standard rate; the explicit $0.10/$0.01/$0.375 per M rates are stored here. Cache-write pricing is outside the schema.",
        },
        {
          label: "Fast mode",
          conditions: { serviceTier: "priority" },
          inputUsd: 0.4,
          cachedUsd: 0.04,
          outputUsd: 1.5,
          confidence: "official",
          sourceNote:
            "OpenAI's official GPT-6 Luna model page, captured 2026-09-23, states Fast mode is 2x the long-context Standard rate; the explicit $0.40/$0.04/$1.50 per M rates are stored here. The catalog's `priority` service tier maps to OpenAI Fast mode.",
        },
      ],
    },
    {
      model: "GPT-Rosalind Research",
      host: "OpenAI direct API",
      tier: "Direct",
      inputUsd: 5.0,
      cachedUsd: 0.5,
      outputUsd: 25.0,
      confidence: "official",
      notes:
        "Specialized life-sciences research model. API access is limited to approved internal research; published billing begins 2026-10-05. No cache-write charge applies.",
      sourceNote:
        "OpenAI's official API pricing page (developers.openai.com/api/docs/pricing), re-read 2026-09-12: `gpt-rosalind-research` is listed at $5/M input, $0.50/M cached input and $25/M output. The same page says billing begins 2026-10-05, cache-write pricing does not apply, and access is limited to approved internal research. The full Azure Retail Prices Foundry feed checked 2026-09-12 contains no Rosalind token meter, so this is a Direct-only lane.",
      effectiveDate: "2026-10-05",
    },
    {
      model: "GPT-chat-latest",
      host: "OpenAI direct API (`chat-latest`)",
      tier: "Direct",
      inputUsd: 5.0,
      cachedUsd: 0.5,
      outputUsd: 30.0,
      contextWindow: 400_000,
      maxOutput: 128_000,
      confidence: "official",
      notes:
        "Dynamic alias for the latest Instant model used in ChatGPT. OpenAI recommends GPT-6 Astra for production API usage.",
      sourceNote:
        "OpenAI's official `chat-latest` model page, captured 2026-10-15, lists a 400,000-token context window, 128,000 max output, and $5/$0.50/$30 per M input/cached-input/output. The OpenAI API pricing page confirms the same rate. The underlying alias is regularly updated.",
      effectiveDate: "2026-10-15",
    },
    {
      model: "GPT-chat-latest",
      host: "Microsoft Foundry (`gpt-chat-latest`, Preview)",
      tier: "Global",
      inputUsd: 5.0,
      cachedUsd: 0.5,
      outputUsd: 30.0,
      contextWindow: 128_000,
      maxOutput: 128_000,
      confidence: "official",
      notes:
        "Current Foundry snapshot is dated 2026-10-07 and remains Preview. The Data Zone Standard deployment is listed as available, but the current snapshot's Data Zone rate is not modeled because its matching meter has not appeared in the Azure Retail Prices feed.",
      sourceNote:
        "Microsoft's Foundry Blog, updated 2026-10-14, publishes $5/$0.50/$30 per M input/cached-input/output for GPT-chat-latest. Microsoft Learn lists the current `gpt-chat-latest` (2026-10-07) snapshot as Preview with 128,000 context and max output, and lists Global and Data Zone Standard availability. Azure Retail Prices, queried 2026-10-15 for Azure OpenAI GPT5 chat-latest meters, includes Global rates of $5/$0.50/$30 and older snapshot names through `08062026`, but no `10072026` meter. This row uses Microsoft's current published price; no Data Zone rate is inferred from the older snapshots.",
      effectiveDate: "2026-10-15",
    },
    {
      model: "GPT-6 Astra",
      tier: "Global",
      inputUsd: 10.0,
      cachedUsd: 1.0,
      outputUsd: 50.0,
      confidence: "official",
      notes:
        "GPT-6 Astra Standard Global short-context rate. Microsoft also publishes a $12.50/M cache-write rate; this catalog models cached-input reads, not cache creation.",
      sourceNote:
        "Azure Retail Prices API, serviceName 'Foundry Models', productName 'Azure OpenAI GPT6', captured 2026-09-10: effective 2026-09-01 meters '6-astra ShortCo Inp Std Gl 1M Tokens' $10.00/M, '6-astra ShortCo Cd Inp Std Gl 1M Tokens' $1.00/M, '6-astra ShortCo Cd Wr Std Gl 1M Tokens' $12.50/M and '6-astra ShortCo Opt Std Gl 1M Tokens' $50.00/M, grouped consistently across 27 Global regions. These retail meters confirm the Global figures published in Microsoft's September 3 Foundry announcement; cache writes remain outside this schema.",
      effectiveDate: "2026-09-01",
      variants: [
        {
          label: "Flex (from 2026-10-01)",
          conditions: { from: "2026-10-01T00:00:00Z", serviceTier: "flex" },
          inputUsd: 5.0,
          cachedUsd: 0.5,
          outputUsd: 25.0,
          confidence: "official",
          notes: "Global Standard Flex processing; 50% below Standard, with variable latency and possible capacity errors.",
          sourceNote:
            "Azure Retail Prices API, serviceName 'Foundry Models', productName 'Azure OpenAI GPT6', queried 2026-10-18: effective 2026-10-01 '6-astra ShortCo Inp/Cd Inp/Opt Flex Gl' meters are $5.00/$0.50/$25.00 per M across 26 Global regions. Microsoft's Flex processing documentation confirms GPT-6 Astra support in Global Standard and a 50% discount; the $6.25/M cache-write meter is outside this schema.",
        },
      ],
    },
    {
      model: "GPT-6 Astra Long Context",
      tier: "Global",
      inputUsd: 20.0,
      cachedUsd: 2.0,
      outputUsd: 75.0,
      confidence: "official",
      notes:
        "GPT-6 Astra Standard Global long-context rate. Microsoft also publishes a $25.00/M cache-write rate; this catalog models cached-input reads, not cache creation.",
      sourceNote:
        "Azure Retail Prices API, serviceName 'Foundry Models', productName 'Azure OpenAI GPT6', captured 2026-09-10: effective 2026-09-01 meters '6-astra LongCo Inp Std Gl 1M Tokens' $20.00/M, '6-astra LongCo Cd Inp Std Gl 1M Tokens' $2.00/M, '6-astra LongCo Cd Wr Std Gl 1M Tokens' $25.00/M and '6-astra LongCo Opt Std Gl 1M Tokens' $75.00/M, grouped consistently across 27 Global regions. These retail meters confirm the Long Context figures published in Microsoft's September 3 Foundry announcement; cache writes remain outside this schema.",
      effectiveDate: "2026-09-01",
      variants: [
        {
          label: "Flex (from 2026-10-01)",
          conditions: { from: "2026-10-01T00:00:00Z", serviceTier: "flex" },
          inputUsd: 10.0,
          cachedUsd: 1.0,
          outputUsd: 37.5,
          confidence: "official",
          notes: "Global Standard Flex processing; 50% below Standard, with variable latency and possible capacity errors.",
          sourceNote:
            "Azure Retail Prices API, serviceName 'Foundry Models', productName 'Azure OpenAI GPT6', queried 2026-10-18: effective 2026-10-01 '6-astra LongCo Inp/Cd Inp/Opt Flex Gl' meters are $10.00/$1.00/$37.50 per M across 26 Global regions. Microsoft's Flex processing documentation confirms GPT-6 Astra support in Global Standard and a 50% discount; the $12.50/M cache-write meter is outside this schema.",
        },
      ],
    },
    {
      model: "GPT-6 Astra",
      tier: "DataZone",
      inputUsd: 11.0,
      cachedUsd: 1.1,
      outputUsd: 55.0,
      confidence: "official",
      notes:
        "GPT-6 Astra Standard US Data Zone short-context rate. Microsoft also publishes a $13.75/M cache-write rate; this catalog models cached-input reads, not cache creation. The same retail meter is $12.00/$1.20/$60.00 in a separate 14-region non-US Data Zone group; this catalog keeps one primary Data Zone rate per lane.",
      sourceNote:
        "Azure Retail Prices API, serviceName 'Foundry Models', productName 'Azure OpenAI GPT6', captured 2026-09-10: effective 2026-09-01 meters '6-astra ShortCo Inp Std DZ 1M Tokens' $11.00/M, '6-astra ShortCo Cd Inp Std DZ 1M Tokens' $1.10/M, '6-astra ShortCo Cd Wr Std DZ 1M Tokens' $13.75/M and '6-astra ShortCo Opt Std DZ 1M Tokens' $55.00/M across seven US regions. The same meter names are $12.00/$1.20/$15.00/$60.00 across 14 non-US regions; the catalog's single DataZone row represents the published US group and records the second group in its note. Cache writes remain outside this schema.",
      effectiveDate: "2026-09-01",
    },
    {
      model: "GPT-6 Astra Long Context",
      tier: "DataZone",
      inputUsd: 22.0,
      cachedUsd: 2.2,
      outputUsd: 82.5,
      confidence: "official",
      notes:
        "GPT-6 Astra Standard US Data Zone long-context rate. Microsoft also publishes a $27.50/M cache-write rate; this catalog models cached-input reads, not cache creation. The same retail meter is $24.00/$2.40/$90.00 in a separate 14-region non-US Data Zone group; this catalog keeps one primary Data Zone rate per lane.",
      sourceNote:
        "Azure Retail Prices API, serviceName 'Foundry Models', productName 'Azure OpenAI GPT6', captured 2026-09-10: effective 2026-09-01 meters '6-astra LongCo Inp Std DZ 1M Tokens' $22.00/M, '6-astra LongCo Cd Inp Std DZ 1M Tokens' $2.20/M, '6-astra LongCo Cd Wr Std DZ 1M Tokens' $27.50/M and '6-astra LongCo Opt Std DZ 1M Tokens' $82.50/M across seven US regions. The same meter names are $24.00/$2.40/$30.00/$90.00 across 14 non-US regions; the catalog's single DataZone row represents the published US group and records the second group in its note. Cache writes remain outside this schema.",
      effectiveDate: "2026-09-01",
    },
    {
      model: "GPT-6.1 Sol",
      tier: "Global",
      inputUsd: 2.0,
      cachedUsd: 0.1,
      outputUsd: 10.0,
      contextWindow: 1_050_000,
      maxOutput: 128_000,
      confidence: "official",
      notes:
        "Microsoft's September 29 Foundry launch lists the Global Standard short-context rate. The matching $2.50/M cache-write rate is outside this schema.",
      sourceNote:
        "Microsoft's Foundry launch announcement lists Global Standard short-context rates of $2/$0.10/$10 per M input/cached-input/output. Azure Retail Prices API, serviceName 'Foundry Models', productName 'Azure OpenAI GPT6', captured 2026-10-09, confirms matching 6.1-sol Standard Global meters effective 2026-10-01. The cache-write meter is also present but is outside this schema.",
      effectiveDate: "2026-09-29",
      variants: [
        {
          label: "Flex (from 2026-10-01)",
          conditions: { from: "2026-10-01T00:00:00Z", serviceTier: "flex" },
          inputUsd: 1.0,
          cachedUsd: 0.05,
          outputUsd: 5.0,
          confidence: "official",
          notes: "Global Standard Flex processing; 50% below Standard, with variable latency and possible capacity errors.",
          sourceNote:
            "Azure Retail Prices API, serviceName 'Foundry Models', productName 'Azure OpenAI GPT6', queried 2026-10-18: effective 2026-10-01 '6.1-sol ShortCo Inp/Cd Inp/Opt Flex Gl' meters are $1.00/$0.05/$5.00 per M across 26 Global regions. Microsoft's Flex processing documentation confirms GPT-6.1 Sol support in Global Standard and a 50% discount; the $1.25/M cache-write meter is outside this schema.",
        },
      ],
    },
    {
      model: "GPT-6.1 Sol Long Context",
      tier: "Global",
      inputUsd: 4.0,
      cachedUsd: 0.2,
      outputUsd: 15.0,
      contextWindow: 1_050_000,
      maxOutput: 128_000,
      confidence: "official",
      notes:
        "Microsoft's September 29 Foundry launch lists the Global Standard long-context rate for prompts above 272K input tokens. The matching $5/M cache-write rate is outside this schema.",
      sourceNote:
        "Microsoft's Foundry launch announcement lists Global Standard long-context rates of $4/$0.20/$15 per M input/cached-input/output for prompts above 272K tokens. Azure Retail Prices API, serviceName 'Foundry Models', productName 'Azure OpenAI GPT6', captured 2026-10-09, confirms matching 6.1-sol long-context Global meters effective 2026-10-01. The cache-write meter is also present but is outside this schema.",
      effectiveDate: "2026-09-29",
      variants: [
        {
          label: "Flex (from 2026-10-01)",
          conditions: { from: "2026-10-01T00:00:00Z", serviceTier: "flex" },
          inputUsd: 2.0,
          cachedUsd: 0.1,
          outputUsd: 7.5,
          confidence: "official",
          notes: "Global Standard Flex processing; 50% below Standard, with variable latency and possible capacity errors.",
          sourceNote:
            "Azure Retail Prices API, serviceName 'Foundry Models', productName 'Azure OpenAI GPT6', queried 2026-10-18: effective 2026-10-01 '6.1-sol LongCo Inp/Cd Inp/Opt Flex Gl' meters are $2.00/$0.10/$7.50 per M across 26 Global regions. Microsoft's Flex processing documentation confirms GPT-6.1 Sol support in Global Standard and a 50% discount; the $2.50/M cache-write meter is outside this schema.",
        },
      ],
    },
    {
      model: "GPT-6.1 Sol",
      tier: "DataZone",
      inputUsd: 2.2,
      cachedUsd: 0.11,
      outputUsd: 11.0,
      contextWindow: 1_050_000,
      maxOutput: 128_000,
      confidence: "official",
      notes:
        "Microsoft's September 29 Foundry launch lists the US Data Zone short-context rate. EU and APAC Data Zone are $2.40/$0.12/$12.00 per M; those regional alternatives are recorded here rather than as separate rows. Cache writes are outside this schema.",
      sourceNote:
        "Microsoft's Foundry launch announcement lists US Data Zone Standard short-context rates of $2.20/$0.11/$11 per M input/cached-input/output and EU/APAC Data Zone at $2.40/$0.12/$12. Azure Retail Prices API, serviceName 'Foundry Models', productName 'Azure OpenAI GPT6', captured 2026-10-09, confirms both 6.1-sol Data Zone rate groups effective 2026-10-01. The cache-write meters are also present but are outside this schema.",
      effectiveDate: "2026-09-29",
    },
    {
      model: "GPT-6.1 Sol Long Context",
      tier: "DataZone",
      inputUsd: 4.4,
      cachedUsd: 0.22,
      outputUsd: 16.5,
      contextWindow: 1_050_000,
      maxOutput: 128_000,
      confidence: "official",
      notes:
        "Microsoft's September 29 Foundry launch lists the US Data Zone long-context rate for prompts above 272K input tokens. EU and APAC Data Zone are $4.80/$0.24/$18.00 per M; those regional alternatives are recorded here rather than as separate rows. Cache writes are outside this schema.",
      sourceNote:
        "Microsoft's Foundry launch announcement lists US Data Zone Standard long-context rates of $4.40/$0.22/$16.50 per M input/cached-input/output and EU/APAC Data Zone at $4.80/$0.24/$18. Azure Retail Prices API, serviceName 'Foundry Models', productName 'Azure OpenAI GPT6', captured 2026-10-09, confirms both 6.1-sol Data Zone rate groups effective 2026-10-01. The cache-write meters are also present but are outside this schema.",
      effectiveDate: "2026-09-29",
    },
    {
      model: "GPT-6 Luna",
      tier: "Global",
      inputUsd: 0.1,
      cachedUsd: 0.01,
      outputUsd: 0.5,
      contextWindow: 1_050_000,
      maxOutput: 128_000,
      confidence: "official",
      notes: "GPT-6 Luna Standard Global short-context rate. The published $0.125/M cache-write rate is outside this schema.",
      sourceNote:
        "Azure Retail Prices API, serviceName 'Foundry Models' and productName 'Azure OpenAI GPT6', captured 2026-09-25: the '6-luna ShortCo Inp Std Gl', 'Cd Inp Std Gl' and 'Opt Std Gl' meters are $0.10/$0.01/$0.50 per M effective 2026-09-01 across 26 Global regions; the companion cache-write meter is $0.125/M and is outside this schema. Microsoft's September 22 Foundry announcement lists GPT-6 Luna as generally available.",
      effectiveDate: "2026-09-22",
      variants: [
        {
          label: "Flex (from 2026-10-01)",
          conditions: { from: "2026-10-01T00:00:00Z", serviceTier: "flex" },
          inputUsd: 0.05,
          cachedUsd: 0.005,
          outputUsd: 0.25,
          confidence: "official",
          notes: "Global Standard Flex processing; 50% below Standard, with variable latency and possible capacity errors.",
          sourceNote:
            "Azure Retail Prices API, serviceName 'Foundry Models', productName 'Azure OpenAI GPT6', queried 2026-10-18: effective 2026-10-01 '6-luna ShortCo Inp/Cd Inp/Opt Flex Gl' meters are $0.05/$0.005/$0.25 per M across 26 Global regions. Microsoft's Flex processing documentation confirms GPT-6 Luna support in Global Standard and a 50% discount; the $0.0625/M cache-write meter is outside this schema.",
        },
      ],
    },
    {
      model: "GPT-6 Luna Long Context",
      tier: "Global",
      inputUsd: 0.2,
      cachedUsd: 0.02,
      outputUsd: 0.75,
      contextWindow: 1_050_000,
      maxOutput: 128_000,
      confidence: "official",
      notes: "GPT-6 Luna Standard Global long-context rate for prompts above 272K input tokens. The published $0.25/M cache-write rate is outside this schema.",
      sourceNote:
        "Azure Retail Prices API, serviceName 'Foundry Models' and productName 'Azure OpenAI GPT6', captured 2026-09-25: the '6-luna LongCo Inp Std Gl', 'Cd Inp Std Gl' and 'Opt Std Gl' meters are $0.20/$0.02/$0.75 per M effective 2026-09-01 across 26 Global regions; the companion cache-write meter is $0.25/M and is outside this schema. Microsoft's September 22 Foundry announcement lists GPT-6 Luna as generally available.",
      effectiveDate: "2026-09-22",
      variants: [
        {
          label: "Flex (from 2026-10-01)",
          conditions: { from: "2026-10-01T00:00:00Z", serviceTier: "flex" },
          inputUsd: 0.1,
          cachedUsd: 0.01,
          outputUsd: 0.375,
          confidence: "official",
          notes: "Global Standard Flex processing; 50% below Standard, with variable latency and possible capacity errors.",
          sourceNote:
            "Azure Retail Prices API, serviceName 'Foundry Models', productName 'Azure OpenAI GPT6', queried 2026-10-18: effective 2026-10-01 '6-luna LongCo Inp/Cd Inp/Opt Flex Gl' meters are $0.10/$0.01/$0.375 per M across 26 Global regions. Microsoft's Flex processing documentation confirms GPT-6 Luna support in Global Standard and a 50% discount; the $0.125/M cache-write meter is outside this schema.",
        },
      ],
    },
    {
      model: "GPT-6 Luna",
      tier: "DataZone",
      inputUsd: 0.11,
      cachedUsd: 0.011,
      outputUsd: 0.55,
      contextWindow: 1_050_000,
      maxOutput: 128_000,
      confidence: "official",
      notes:
        "GPT-6 Luna Standard US Data Zone short-context rate. The EU Data Zone group is $0.12/$0.012/$0.60 per M; this catalog keeps the US group as its primary Data Zone lane. Cache writes are outside this schema.",
      sourceNote:
        "Azure Retail Prices API, serviceName 'Foundry Models' and productName 'Azure OpenAI GPT6', captured 2026-09-25: the '6-luna ShortCo Inp Std DZ', 'Cd Inp Std DZ' and 'Opt Std DZ' meters are $0.11/$0.011/$0.55 per M effective 2026-09-01 across seven US Data Zone regions; the companion cache-write meter is $0.1375/M. The same meters are $0.12/$0.012/$0.60/$0.15 per M across six EU regions. Microsoft's September 22 announcement confirms Standard availability in US and EU Data Zones; cache writes are outside this schema.",
      effectiveDate: "2026-09-22",
    },
    {
      model: "GPT-6 Luna Long Context",
      tier: "DataZone",
      inputUsd: 0.22,
      cachedUsd: 0.022,
      outputUsd: 0.825,
      contextWindow: 1_050_000,
      maxOutput: 128_000,
      confidence: "official",
      notes:
        "GPT-6 Luna Standard US Data Zone long-context rate for prompts above 272K input tokens. The EU Data Zone group is $0.24/$0.024/$0.90 per M; this catalog keeps the US group as its primary Data Zone lane. Cache writes are outside this schema.",
      sourceNote:
        "Azure Retail Prices API, serviceName 'Foundry Models' and productName 'Azure OpenAI GPT6', captured 2026-09-25: the '6-luna LongCo Inp Std DZ', 'Cd Inp Std DZ' and 'Opt Std DZ' meters are $0.22/$0.022/$0.825 per M effective 2026-09-01 across seven US Data Zone regions; the companion cache-write meter is $0.275/M. The same meters are $0.24/$0.024/$0.90/$0.30 per M across six EU regions. Microsoft's September 22 announcement confirms Standard availability in US and EU Data Zones; cache writes are outside this schema.",
      effectiveDate: "2026-09-22",
    },
  ],
  quirks: [
    {
      title: "GPT-chat-latest is an auto-updating Preview",
      tone: "warning",
      body: [
        "Microsoft's current `gpt-chat-latest` snapshot is Preview. The October 14 Foundry blog publishes its $5/$0.50/$30 per M rate, while the Azure Retail Prices feed still names older snapshots through 2026-08-06. The current model is listed for Data Zone Standard, but this catalog does not carry over an older snapshot's Data Zone rate without a matching current-version meter. OpenAI likewise describes `chat-latest` as a regularly updated alias and recommends GPT-6 Astra for production API use.",
      ],
    },
    {
      title: "GPT-6 Astra is now direct and Foundry",
      tone: "info",
      body: [
        "OpenAI's official API model page now lists GPT-6 Astra as the live `gpt-6-astra` model at $10/$1/$50 per M for Standard short context, with a $20/$2/$75 long-context row above 272K input tokens. Batch and Flex are half price and Fast mode is 2x; the catalog maps Fast mode to its shared Priority service-tier selector. Microsoft's Azure Retail Prices API now publishes 16 effective-2026-09-01 Astra token meters under Azure OpenAI GPT6. The Global and seven-region US Data Zone groups match Microsoft's announcement; a separate 14-region non-US Data Zone group is 1.20x Global, so the catalog's primary Data Zone rows explicitly document the regional split.",
      ],
    },
    {
      title: "Deployment types: Global vs Data Zone vs Regional",
      tone: "info",
      body: [
        "Global routes to any datacenter: cheapest, highest throughput. Data Zone pins routing to US or EU and adds ~10%. Regional pins to one region and is the most restrictive and priciest. Pick Global unless data residency forces otherwise. The premium buys geography, not capability.",
      ],
    },
    {
      title: "Data Zone is two prices, not one — APAC costs more",
      tone: "warning",
      body: [
        "For Microsoft's first-party OpenAI lines, \"Data Zone\" isn't a single premium. Two disjoint region sets carry different rates: US/EU data zone (centralus, eastus, eastus2, francecentral, germanywestcentral, northcentralus, polandcentral, southcentralus, spaincentral, swedencentral, westeurope, westus, westus3, and on some models northeurope) bills at exactly 1.10x Global, while APAC data zone (australiaeast, centralindia, eastasia, japaneast, japanwest, jioindiawest, koreacentral, southeastasia, southindia) bills at exactly 1.20x Global. The APAC rows are effective 2026-06-01, added roughly six months after the US/EU rows for GPT-5.2.",
        "Concretely: GPT-6.1 Terra Data Zone runs $1.10/$0.055/$5.50 in the US but $1.20/$0.06/$6 in EU and APAC. A customer deploying in an APAC region pays a real 20% premium over Global, not 10% — budget accordingly.",
        "This split is exclusive to Microsoft's first-party OpenAI-hosted lines: Grok, Kimi, GLM, MiniMax, Mistral, and DeepSeek (both native and Fireworks-hosted) all publish a single Data Zone rate with no APAC surcharge. Captured from the Azure Retail Prices API on 2026-07-27.",
        "A third split is now appearing, and it is the one to watch. Microsoft announced that from 2026-09-01 the EU data zone rises from 1.10x to 1.20x, applying only to models Foundry launches on or after that date — existing models are grandfathered, so nothing in this catalog changes on that day. The first meter with that shape has already shipped: a newly listed gpt-5-chat-latest snapshot bills its data-zone output at $33.00/M in seven US regions (1.10x Global) but $36.00/M in six EU regions (1.20x) — francecentral, germanywestcentral, polandcentral, spaincentral, swedencentral and westeurope. Expect new EU data-zone deployments to cost 20% over Global, not 10%. Captured from the Azure Retail Prices API on 2026-08-20.",
      ],
    },
    {
      title: "OpenAI cache-write rates depend on cache lifetime",
      tone: "warning",
      body: [
        "For GPT-5.6 and later models in the Responses API, cache writes cost 1.25x uncached input for the default 30-minute minimum lifetime, or 2.5x for a 12-hour minimum lifetime. Cache-read prices stay model-specific and do not change with the selected lifetime. These separate write charges are not included in the catalog's input/cache-read/output comparisons.",
      ],
    },
  ],
};
