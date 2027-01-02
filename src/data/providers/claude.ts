import type { Provider } from "../types";


export const claude: Provider = {
  slug: "claude",
  name: "Claude",
  org: "Anthropic",
  tagline: "Claude Fable 5.2 launched November 9 at $8/$40 per M, with Direct and Foundry Global lanes.",
  intro: [
    "Claude Opus 5.6 costs $4/$0.20/$20 per M input/cache-read/output and Claude Sonnet 5.6 costs $2/$0.10/$10 on the Claude API, the same as Opus 5.5 and Sonnet 5.5. Batch halves input and output. Their Foundry rates are not listed here yet.",
    "Claude Fable 5.2 launched November 9, 2026, at $8/$0.20/$40 per M input/cache-read/output. It replaces Fable 5.1 and Fable 5, which cost $10/$50 and were removed from this catalog. Fast mode costs $16/$0.40/$80, and the Direct Batch lane halves input and output. Microsoft Foundry offers Fable 5.2 and Fable 5.2 Fast in Global Standard, hosted on Anthropic. Claude Mythos 5.2 has the same prices but is limited to organizations verified through Anthropic's programs.",
    "Claude Haiku 5.5 launched October 7 with a 1M-token context window and 128K max output. Its input, cache-read, and output rates depend on each prompt's length: $0.10/$0.01/$0.50 per M up to 100K tokens and $0.50/$0.05/$2.50 over 100K. The Direct API Batch lane halves input and output. Claude Sonnet 5.5 remains $2/$0.10/$10 per M after its October 7 cache-read price cut; its Batch rates are $1/$0.05/$5. Claude Opus 5.5 remains $4/$0.20/$20, with Batch at $2/$0.10/$10 and Fast mode at $8/$0.40/$40.",
    "Microsoft Foundry offers Claude Haiku 5.5 in Global Standard and US Data Zone Standard and bills Claude through CCUs at Anthropic's published per-model rates. Since October 15, Fast mode is also available for Opus 5.5 on Azure-hosted Foundry deployments. It costs $8/$0.40/$40 per M in Global and $8.80/$0.44/$44 in US Data Zone; Anthropic's cache-read and regional multipliers stack with its Fast mode rate. Fast mode is unavailable on Anthropic-hosted Foundry deployments. The compare workload stores monthly input totals rather than per-request prompt length, so Haiku's two prompt-price bands are shown as separate lanes. Foundry does not support the Message Batches API.",
  ],
  entries: [
    {
      model: "Claude Opus 5.6",
      tier: "Direct",
      inputUsd: 4,
      cachedUsd: 0.2,
      outputUsd: 20,
      confidence: "official",
      notes:
        "First-party Claude API rate. Batch halves input and output. Anthropic offers Opus 5.6 Fast mode only on Google Cloud, so this lane has no Fast mode rate.",
      sourceNote: "Anthropic's pricing page (platform.claude.com/docs/en/about-claude/pricing), checked 2027-01-02: $4/M input, $0.2/M cache hits, $20/M output, $5/M 5-minute and $8/M 1-hour cache writes.",
      effectiveDate: "2027-01-02",
      cacheWriteRates: [
        { label: "5m write", usd: 5 },
        { label: "1h write", usd: 8 },
      ],
      tokenizerNote:
        "Claude 4.7+ and 5.x use a newer tokenizer emitting ~30% more tokens for identical text than Claude 4.6 and earlier.",
      variants: [
        {
          label: "Batch",
          conditions: { serviceTier: "batch" },
          inputUsd: 2,
          cachedUsd: 0.1,
          outputUsd: 10,
          confidence: "official",
          sourceNote:
            "Anthropic's pricing page (platform.claude.com/docs/en/about-claude/pricing), checked 2027-01-02, lists Opus 5.6 Batch at $2/M input and $10/M output. Cache multipliers stack with Batch; the published 0.05x cache-hit rate yields $0.10/M. Batch is a Claude API option.",
        },
      ],
    },
    {
      model: "Claude Sonnet 5.6",
      tier: "Direct",
      inputUsd: 2,
      cachedUsd: 0.1,
      outputUsd: 10,
      confidence: "official",
      notes: "First-party Claude API rate. Batch halves input and output.",
      sourceNote: "Anthropic's pricing page (platform.claude.com/docs/en/about-claude/pricing), checked 2027-01-02: $2/M input, $0.1/M cache hits, $10/M output, $2.5/M 5-minute and $4/M 1-hour cache writes.",
      effectiveDate: "2027-01-02",
      cacheWriteRates: [
        { label: "5m write", usd: 2.5 },
        { label: "1h write", usd: 4 },
      ],
      tokenizerNote:
        "Claude 4.7+ and 5.x use a newer tokenizer emitting ~30% more tokens for identical text than Claude 4.6 and earlier.",
      variants: [
        {
          label: "Batch",
          conditions: { serviceTier: "batch" },
          inputUsd: 1,
          cachedUsd: 0.05,
          outputUsd: 5,
          confidence: "official",
          sourceNote:
            "Anthropic's pricing page (platform.claude.com/docs/en/about-claude/pricing), checked 2027-01-02, lists Sonnet 5.6 Batch at $1/M input and $5/M output. Cache multipliers stack with Batch; the published 0.05x cache-hit rate yields $0.05/M. Batch is a Claude API option.",
        },
      ],
    },
    {
      model: "Claude Haiku 5.5 Up To 100K Prompt",
      tier: "Direct",
      inputUsd: 0.1,
      cachedUsd: 0.01,
      outputUsd: 0.5,
      contextWindow: 1_000_000,
      maxOutput: 128_000,
      confidence: "official",
      notes:
        "Applies when an individual prompt is at most 100,000 tokens. Cache-write rates are listed separately (excluded from comparison totals). The separate over-100K lane keeps monthly workload totals from being mistaken for per-prompt size.",
      sourceNote:
        "Anthropic's Claude Haiku 5.5 pricing page, captured 2026-10-08, publishes $0.10/M input, $0.01/M cache reads, and $0.50/M output for prompts up to 100,000 tokens; the model has a 1M context and 128K max output. Five-minute and one-hour cache writes are $0.125/M and $0.20/M, outside this schema. Its 50% Batch discount and cache multiplier are represented in the Direct Batch variant.",
      effectiveDate: "2026-10-07",
      cacheWriteRates: [
        { label: "5m write", usd: 0.125 },
        { label: "1h write", usd: 0.2 },
      ],
      tokenizerNote:
        "Claude 4.7+ and 5.x use a newer tokenizer emitting ~30% more tokens for identical text than Claude 4.6 and earlier.",
      variants: [
        {
          label: "Batch",
          conditions: { serviceTier: "batch" },
          inputUsd: 0.05,
          cachedUsd: 0.005,
          outputUsd: 0.25,
          confidence: "official",
          sourceNote:
            "Anthropic's pricing page, captured 2026-10-08, lists Batch at $0.05/M input and $0.25/M output for prompts up to 100,000 tokens. The documented cache-read multiplier is 0.1x and cache multipliers stack with Batch, yielding $0.005/M cached input. Batch is a Direct API feature, not a Foundry deployment tier.",
        },
      ],
    },
    {
      model: "Claude Haiku 5.5 Up To 100K Prompt",
      tier: "Global",
      inputUsd: 0.1,
      cachedUsd: 0.01,
      outputUsd: 0.5,
      contextWindow: 1_000_000,
      maxOutput: 128_000,
      confidence: "official",
      notes:
        "Microsoft Foundry Global Standard; the model is available Hosted on Azure or Hosted on Anthropic. Usage is billed through CCUs at Anthropic's standard per-model rates.",
      sourceNote:
        "Microsoft Learn's Claude model quota page, captured 2026-10-08, lists claude-haiku-5-5 for Global Standard as both Hosted on Azure and Hosted on Anthropic. Anthropic's Foundry pricing page states that token usage uses the same standard model rates as the Claude API and is converted to CCUs. For prompts up to 100,000 tokens, the official rates are $0.10/M input, $0.01/M cache reads, and $0.50/M output. The full Azure Retail Prices Foundry feed has no Claude, Anthropic, or CCU meter row; no per-model retail token meter is inferred.",
      effectiveDate: "2026-10-07",
      tokenizerNote:
        "Claude 4.7+ and 5.x use a newer tokenizer emitting ~30% more tokens for identical text than Claude 4.6 and earlier.",
    },
    {
      model: "Claude Haiku 5.5 Up To 100K Prompt",
      tier: "DataZone",
      inputUsd: 0.11,
      cachedUsd: 0.011,
      outputUsd: 0.55,
      contextWindow: 1_000_000,
      maxOutput: 128_000,
      confidence: "official",
      notes:
        "Azure-hosted US Data Zone Standard. Anthropic publishes the 1.1x multiplier for all token categories; this lane applies it to the up-to-100K prompt rates.",
      sourceNote:
        "Microsoft Learn's Claude model quota page, captured 2026-10-08, lists claude-haiku-5-5 as Hosted on Azure in US Data Zone Standard. Anthropic's Foundry pricing page states this deployment uses the same 1.1x US inference multiplier across token categories. Applying it to the published up-to-100K rates of $0.10/$0.01/$0.50 per M yields $0.11/$0.011/$0.55. Foundry invoices Claude usage through CCUs; no per-model Retail Prices token meter is expected.",
      effectiveDate: "2026-10-07",
      tokenizerNote:
        "Claude 4.7+ and 5.x use a newer tokenizer emitting ~30% more tokens for identical text than Claude 4.6 and earlier.",
    },
    {
      model: "Claude Haiku 5.5 Over 100K Prompt",
      tier: "Direct",
      inputUsd: 0.5,
      cachedUsd: 0.05,
      outputUsd: 2.5,
      contextWindow: 1_000_000,
      maxOutput: 128_000,
      confidence: "official",
      notes:
        "Applies when an individual prompt exceeds 100,000 tokens. Cache-write rates are listed separately (excluded from comparison totals). The separate up-to-100K lane keeps monthly workload totals from being mistaken for per-prompt size.",
      sourceNote:
        "Anthropic's Claude Haiku 5.5 pricing page, captured 2026-10-08, publishes $0.50/M input, $0.05/M cache reads, and $2.50/M output for prompts over 100,000 tokens; the model has a 1M context and 128K max output. Five-minute and one-hour cache writes are $0.625/M and $1/M, outside this schema. Its 50% Batch discount and cache multiplier are represented in the Direct Batch variant.",
      effectiveDate: "2026-10-07",
      cacheWriteRates: [
        { label: "5m write", usd: 0.625 },
        { label: "1h write", usd: 1.0 },
      ],
      tokenizerNote:
        "Claude 4.7+ and 5.x use a newer tokenizer emitting ~30% more tokens for identical text than Claude 4.6 and earlier.",
      variants: [
        {
          label: "Batch",
          conditions: { serviceTier: "batch" },
          inputUsd: 0.25,
          cachedUsd: 0.025,
          outputUsd: 1.25,
          confidence: "official",
          sourceNote:
            "Anthropic's pricing page, captured 2026-10-08, lists Batch at $0.25/M input and $1.25/M output for prompts over 100,000 tokens. The documented cache-read multiplier is 0.1x and cache multipliers stack with Batch, yielding $0.025/M cached input. Batch is a Direct API feature, not a Foundry deployment tier.",
        },
      ],
    },
    {
      model: "Claude Haiku 5.5 Over 100K Prompt",
      tier: "Global",
      inputUsd: 0.5,
      cachedUsd: 0.05,
      outputUsd: 2.5,
      contextWindow: 1_000_000,
      maxOutput: 128_000,
      confidence: "official",
      notes:
        "Microsoft Foundry Global Standard; the model is available Hosted on Azure or Hosted on Anthropic. Usage is billed through CCUs at Anthropic's standard per-model rates.",
      sourceNote:
        "Microsoft Learn's Claude model quota page, captured 2026-10-08, lists claude-haiku-5-5 for Global Standard as both Hosted on Azure and Hosted on Anthropic. Anthropic's Foundry pricing page states that token usage uses the same standard model rates as the Claude API and is converted to CCUs. For prompts over 100,000 tokens, the official rates are $0.50/M input, $0.05/M cache reads, and $2.50/M output. The full Azure Retail Prices Foundry feed has no Claude, Anthropic, or CCU meter row; no per-model retail token meter is inferred.",
      effectiveDate: "2026-10-07",
      tokenizerNote:
        "Claude 4.7+ and 5.x use a newer tokenizer emitting ~30% more tokens for identical text than Claude 4.6 and earlier.",
    },
    {
      model: "Claude Haiku 5.5 Over 100K Prompt",
      tier: "DataZone",
      inputUsd: 0.55,
      cachedUsd: 0.055,
      outputUsd: 2.75,
      contextWindow: 1_000_000,
      maxOutput: 128_000,
      confidence: "official",
      notes:
        "Azure-hosted US Data Zone Standard. Anthropic publishes the 1.1x multiplier for all token categories; this lane applies it to the over-100K prompt rates.",
      sourceNote:
        "Microsoft Learn's Claude model quota page, captured 2026-10-08, lists claude-haiku-5-5 as Hosted on Azure in US Data Zone Standard. Anthropic's Foundry pricing page states this deployment uses the same 1.1x US inference multiplier across token categories. Applying it to the published over-100K rates of $0.50/$0.05/$2.50 per M yields $0.55/$0.055/$2.75. Foundry invoices Claude usage through CCUs; no per-model Retail Prices token meter is expected.",
      effectiveDate: "2026-10-07",
      tokenizerNote:
        "Claude 4.7+ and 5.x use a newer tokenizer emitting ~30% more tokens for identical text than Claude 4.6 and earlier.",
    },
    {
      model: "Claude Opus 5.5",
      tier: "Direct",
      inputUsd: 4.0,
      cachedUsd: 0.2,
      outputUsd: 20.0,
      contextWindow: 1_000_000,
      maxOutput: 128_000,
      confidence: "official",
      notes:
        "Previous Opus release, at the same standard rates as Opus 5.6. Anthropic includes the full 1M-token context at this rate; Batch is half price and first-party Fast mode is $8/$0.40/$40 per M.",
      sourceNote:
        "Anthropic's Opus 5.5 announcement and official pricing page, captured 2026-09-23: standard rates are $4/M input, $0.20/M cache hits, and $20/M output; the model has a 1M context and 128K max output. Cache writes are $5/M for 5 minutes and $8/M for one hour, outside this schema.",
      effectiveDate: "2026-09-22",
      cacheWriteRates: [
        { label: "5m write", usd: 5.0 },
        { label: "1h write", usd: 8.0 },
      ],
      tokenizerNote:
        "Claude 4.7+ and 5.x use a newer tokenizer emitting ~30% more tokens for identical text than Claude 4.6 and earlier.",
      variants: [
        {
          label: "Batch",
          conditions: { serviceTier: "batch" },
          inputUsd: 2.0,
          cachedUsd: 0.1,
          outputUsd: 10.0,
          confidence: "official",
          sourceNote:
            "Anthropic's pricing page, captured 2026-09-23, publishes Opus 5.5 Batch at $2/M input and $10/M output (50% of Standard). Prompt-cache discounts stack with Batch; the published 0.05x cache-hit factor yields $0.10/M. Batch is a first-party API option, not a Foundry deployment tier.",
        },
        {
          label: "Fast mode",
          conditions: { serviceTier: "priority" },
          inputUsd: 8.0,
          cachedUsd: 0.4,
          outputUsd: 40.0,
          confidence: "official",
          sourceNote:
            "Anthropic's Claude Platform release notes and Fast mode documentation, captured 2026-10-16, confirm that Opus 5.5 Fast mode left research preview on October 15. The official rate is $8/M input and $40/M output; the model's 0.05x cache-hit multiplier yields $0.40/M cached input. Fast mode is available through the Claude API and, for Opus 5.5, Azure-hosted Microsoft Foundry. The catalog's `priority` service tier maps to Fast mode.",
        },
      ],
    },
    {
      model: "Claude Opus 5.5",
      tier: "Global",
      inputUsd: 4.0,
      cachedUsd: 0.2,
      outputUsd: 20.0,
      contextWindow: 1_000_000,
      maxOutput: 128_000,
      confidence: "official",
      notes:
        "Azure-hosted Microsoft Foundry Global Standard. The published long-context offer has the same rates; cache writes are outside this schema. Foundry invoices token-equivalent usage through CCUs.",
      sourceNote:
        "Microsoft's September 22 Foundry Opus 5.5 announcement publishes Global Standard at $4/M input, $0.20/M cache hit, and $20/M output, with the same rates for its long-context offer. Microsoft Learn lists Azure-hosted Opus 5.5 as GA with a 1M context and 128K max output; CCU billing converts usage at Anthropic's per-model rates. Captured 2026-09-23; no per-model token meter is expected in the Azure Retail Prices feed.",
      effectiveDate: "2026-09-22",
      tokenizerNote:
        "Claude 4.7+ and 5.x use a newer tokenizer emitting ~30% more tokens for identical text than Claude 4.6 and earlier.",
      variants: [
        {
          label: "Fast mode",
          conditions: { serviceTier: "priority", from: "2026-10-15T00:00:00Z" },
          inputUsd: 8.0,
          cachedUsd: 0.4,
          outputUsd: 40.0,
          confidence: "official",
          sourceNote:
            "Anthropic's October 15, 2026 release notes move Opus 5.5 Fast mode out of research preview, remove the access request, and enable it for Azure-hosted Microsoft Foundry deployments. Anthropic's Fast mode pricing is $8/M input and $40/M output across the full context window; the Opus 5.5 cache-hit multiplier is 0.05x, yielding $0.40/M cached input. Foundry rates Claude token usage at the same per-model, per-feature rates as the Claude API and converts usage to CCUs. Captured 2026-10-16.",
        },
      ],
    },
    {
      model: "Claude Opus 5.5",
      tier: "DataZone",
      inputUsd: 4.4,
      cachedUsd: 0.22,
      outputUsd: 22.0,
      contextWindow: 1_000_000,
      maxOutput: 128_000,
      confidence: "official",
      notes:
        "Azure-hosted US Data Zone Standard. The Foundry launch table lists Global and US Data Zone together without a separate zone price; Anthropic explicitly documents the 1.1x US multiplier used here. The deployment has no per-model Retail Prices token meter because it bills through CCUs.",
      sourceNote:
        "Microsoft Learn lists Azure-hosted Claude Opus 5.5 as GA in US Data Zone Standard; the Foundry launch table combines Global and US Data Zone offers without separate figures. Anthropic's pricing page, captured 2026-09-23, explicitly says Foundry US Data Zone Standard uses the same 1.1x multiplier as `inference_geo: us`; applying that published multiplier to the $4/$0.20/$20 Global rates gives the explicit $4.40/$0.22/$22 per M rates stored here. CCU billing converts token usage at Anthropic's published rates before marketplace discounts.",
      effectiveDate: "2026-09-22",
      tokenizerNote:
        "Claude 4.7+ and 5.x use a newer tokenizer emitting ~30% more tokens for identical text than Claude 4.6 and earlier.",
      variants: [
        {
          label: "Fast mode",
          conditions: { serviceTier: "priority", from: "2026-10-15T00:00:00Z" },
          inputUsd: 8.8,
          cachedUsd: 0.44,
          outputUsd: 44.0,
          confidence: "official",
          sourceNote:
            "Anthropic's October 15, 2026 release notes enable Opus 5.5 Fast mode on Azure-hosted Microsoft Foundry deployments. The official Fast mode rates are $8/M input and $40/M output. The official Opus 5.5 cache-hit multiplier is 0.05x, and Foundry's US Data Zone multiplier is 1.1x across token categories; applying both documented multipliers yields $8.80/M input, $0.44/M cached input, and $44/M output. Foundry converts usage at these token-equivalent rates to CCUs. Captured 2026-10-16.",
        },
      ],
    },
    {
      model: "Claude Sonnet 5.5",
      tier: "Direct",
      inputUsd: 2.0,
      cachedUsd: 0.1,
      outputUsd: 10.0,
      contextWindow: 1_000_000,
      maxOutput: 128_000,
      confidence: "official",
      notes:
        "Released September 28, 2026. Anthropic's October 7 update cuts cache reads to $0.10/M; input/output remain $2/$10 per M. Its Batch API halves input/output and the cache-read multiplier stacks, making Batch cache reads $0.05/M.",
      sourceNote:
        "Anthropic's October 7 release note and current Claude Sonnet 5.5 pricing page, captured 2026-10-08, confirm $2/M input, $0.10/M cache reads (down from $0.20/M), and $10/M output. Cache writes remain $2.50/M for 5 minutes and $4/M for one hour, outside this schema. The Batch API halves input and output; the 0.05x cache-read multiplier stacks with Batch to yield $1/$0.05/$5 per M.",
      effectiveDate: "2026-10-07",
      cacheWriteRates: [
        { label: "5m write", usd: 2.5 },
        { label: "1h write", usd: 4.0 },
      ],
      tokenizerNote:
        "Claude 4.7+ and 5.x use a newer tokenizer emitting ~30% more tokens for identical text than Claude 4.6 and earlier.",
      variants: [
        {
          label: "Batch",
          conditions: { serviceTier: "batch" },
          inputUsd: 1.0,
          cachedUsd: 0.05,
          outputUsd: 5.0,
          confidence: "official",
          sourceNote:
            "Anthropic's pricing page, captured 2026-10-08, publishes Sonnet 5.5 Batch at $1/M input and $5/M output and a $0.10/M standard cache-read price. Its cache-read multiplier is 0.05x and cache multipliers stack with Batch, yielding $0.05/M cached input; this variant applies only to the first-party API.",
        },
      ],
    },
    {
      model: "Claude Sonnet 5.5",
      tier: "Global",
      inputUsd: 2.0,
      cachedUsd: 0.1,
      outputUsd: 10.0,
      contextWindow: 1_000_000,
      maxOutput: 128_000,
      confidence: "official",
      notes:
        "Microsoft Foundry Global Standard, generally available since September 28, 2026. The October 7 cache-read update lowers its token-equivalent rate to $0.10/M; usage is billed through CCUs.",
      sourceNote:
        "Anthropic's October 7 release note and current Sonnet 5.5 pricing page, captured 2026-10-08, confirm $2/M input, $0.10/M cache reads, and $10/M output. Anthropic states that Microsoft Foundry token usage is rated at standard per-model API prices and converted to CCUs; no per-model Retail Prices token meter is expected. Captured 2026-10-08.",
      effectiveDate: "2026-10-07",
      tokenizerNote:
        "Claude 4.7+ and 5.x use a newer tokenizer emitting ~30% more tokens for identical text than Claude 4.6 and earlier.",
    },
    {
      model: "Claude Sonnet 5.5",
      tier: "DataZone",
      inputUsd: 2.2,
      cachedUsd: 0.11,
      outputUsd: 11.0,
      contextWindow: 1_000_000,
      maxOutput: 128_000,
      confidence: "official",
      notes:
        "Azure-hosted US Data Zone Standard, generally available since September 28, 2026. The 1.1x multiplier applies to input, cached input and output; the current token-equivalent cache-read rate is $0.11/M and invoices aggregate usage through CCUs.",
      sourceNote:
        "Microsoft Learn lists Claude Sonnet 5.5 Hosted on Azure in US Data Zone Standard. Anthropic's October 7 release note and current pricing page, captured 2026-10-08, set Global rates at $2/$0.10/$10 per M; its Foundry pricing documentation applies the same 1.1x multiplier to US Data Zone token categories, giving $2.20/$0.11/$11.00. The model is billed through CCUs rather than per-model Azure Retail Prices token meters. Anthropic's Foundry guide currently says Sonnet 5.5 supports Global only, while Microsoft Learn still lists US Data Zone; this deployment-availability discrepancy remains under review.",
      effectiveDate: "2026-10-07",
      tokenizerNote:
        "Claude 4.7+ and 5.x use a newer tokenizer emitting ~30% more tokens for identical text than Claude 4.6 and earlier.",
    },
    {
      model: "Claude Fable 5.2",
      tier: "Direct",
      inputUsd: 8.0,
      cachedUsd: 0.2,
      outputUsd: 40.0,
      contextWindow: 1_000_000,
      maxOutput: 128_000,
      confidence: "official",
      notes:
        "Anthropic's most capable generally available model, launched November 9, 2026. It costs 20% less than Fable 5.1 on input and output. Cache reads cost 0.025x input. Batch is half price; Fast mode is $16/$0.40/$80 per M.",
      sourceNote:
        "Anthropic's release notes (November 9, 2026) and pricing page, read 2026-11-10: $8/M input, $0.20/M cache hits, and $40/M output, with a 1M context and 128K max output. Cache writes are $10/M (5 minutes) and $16/M (1 hour), outside this schema. Batch is $4/$20; Fast mode is $16/$80, with the 0.025x cache-hit factor applied.",
      effectiveDate: "2026-11-09",
      cacheWriteRates: [
        { label: "5m write", usd: 10.0 },
        { label: "1h write", usd: 16.0 },
      ],
      tokenizerNote:
        "Claude 4.7+ and 5.x use a newer tokenizer emitting ~30% more tokens for identical text than Claude 4.6 and earlier.",
      variants: [
        {
          label: "Batch",
          conditions: { serviceTier: "batch" },
          inputUsd: 4.0,
          cachedUsd: 0.1,
          outputUsd: 20.0,
          confidence: "official",
          sourceNote:
            "Anthropic's pricing page, read 2026-11-10, lists Claude Fable 5.2 Batch at $4/M input and $20/M output. Cache multipliers stack with Batch; the published 0.025x cache-hit factor yields $0.10/M.",
        },
        {
          label: "Fast mode",
          conditions: { serviceTier: "priority" },
          inputUsd: 16.0,
          cachedUsd: 0.4,
          outputUsd: 80.0,
          confidence: "official",
          sourceNote:
            "Anthropic's pricing page, read 2026-11-10, lists Claude Fable 5.2 Fast mode at $16/M input and $80/M output. Prompt-caching multipliers apply on top, so the 0.025x cache-hit factor yields $0.40/M. The catalog's `priority` service tier maps to Fast mode.",
        },
      ],
    },
    {
      model: "Claude Fable 5.2",
      tier: "Global",
      inputUsd: 8.0,
      cachedUsd: 0.2,
      outputUsd: 40.0,
      contextWindow: 1_000_000,
      maxOutput: 128_000,
      confidence: "official",
      notes:
        "Microsoft Foundry Global Standard, hosted on Anthropic. Fast mode is $16/$0.40/$80 per M. Foundry invoices token-equivalent usage through CCUs; cache writes are outside this schema.",
      sourceNote:
        "Microsoft's November 9, 2026 Foundry launch table lists Claude Fable 5.2 at $8/M input, $0.20/M cache read, $10/M cache write, and $40/M output. It lists Fable 5.2 Fast at $16/$0.40/$80. Anthropic's Foundry guide, read 2026-11-10, lists Fable 5.2 only as Hosted on Anthropic and offers Data Zone only for Azure-hosted models. Microsoft's table also mentions US DataZone, so no Data Zone row is added until the two sources agree. No Anthropic token meter appears in the November 10 Azure Retail Prices feed; Foundry bills Claude through CCUs.",
      effectiveDate: "2026-11-09",
      tokenizerNote:
        "Claude 4.7+ and 5.x use a newer tokenizer emitting ~30% more tokens for identical text than Claude 4.6 and earlier.",
      variants: [
        {
          label: "Fast mode",
          conditions: { serviceTier: "priority" },
          inputUsd: 16.0,
          cachedUsd: 0.4,
          outputUsd: 80.0,
          confidence: "official",
          sourceNote:
            "Microsoft's November 9, 2026 Foundry launch table lists Claude Fable 5.2 Fast at $16/M input, $0.40/M cache read, and $80/M output. Anthropic's pricing page says Fable 5.2 Fast mode is available on Foundry deployments hosted on Anthropic. Batch is not offered for this lane.",
        },
      ],
    },
    {
      model: "Claude Mythos 5.2",
      tier: "Direct",
      inputUsd: 8.0,
      cachedUsd: 0.2,
      outputUsd: 40.0,
      contextWindow: 1_000_000,
      maxOutput: 128_000,
      confidence: "official",
      notes:
        "Limited to organizations verified through Anthropic's verification programs. Same prices and limits as Claude Fable 5.2, including Batch and Fast mode.",
      sourceNote:
        "Anthropic's release notes (November 9, 2026) and pricing page, read 2026-11-10: Claude Mythos 5.2 costs $8/M input, $0.20/M cache hits, and $40/M output, with a 1M context and 128K max output. Batch is $4/$20; Fast mode is $16/$80 on the Claude API. Microsoft says Foundry access requires account-team eligibility confirmation and publishes no Mythos 5.2 rate, so no Foundry row is added.",
      effectiveDate: "2026-11-09",
      cacheWriteRates: [
        { label: "5m write", usd: 10.0 },
        { label: "1h write", usd: 16.0 },
      ],
      tokenizerNote:
        "Claude 4.7+ and 5.x use a newer tokenizer emitting ~30% more tokens for identical text than Claude 4.6 and earlier.",
      variants: [
        {
          label: "Batch",
          conditions: { serviceTier: "batch" },
          inputUsd: 4.0,
          cachedUsd: 0.1,
          outputUsd: 20.0,
          confidence: "official",
          sourceNote:
            "Anthropic's pricing page, read 2026-11-10, lists Claude Mythos 5.2 Batch at $4/M input and $20/M output; the 0.025x cache-hit factor yields $0.10/M.",
        },
        {
          label: "Fast mode",
          conditions: { serviceTier: "priority" },
          inputUsd: 16.0,
          cachedUsd: 0.4,
          outputUsd: 80.0,
          confidence: "official",
          sourceNote:
            "Anthropic's pricing page, read 2026-11-10, lists Claude Mythos 5.2 Fast mode at $16/M input and $80/M output on the Claude API; the 0.025x cache-hit factor yields $0.40/M.",
        },
      ],
    },
  ],
  quirks: [
    {
      title: "Tokenizer shift (~30% more tokens on 4.7+/5.x)",
      tone: "warning",
      body: [
        "Claude 4.7 and later models (including Opus/Sonnet/Haiku 5.5 and Fable/Mythos 5.2) use an updated tokenizer producing roughly 30% more tokens for identical text compared to Claude Sonnet 4.6 and earlier. Account for total token count when comparing list prices across generations.",
      ],
    },
    {
      title: "Cache writes and data residency (inference_geo)",
      tone: "info",
      body: [
        "Explicit cache-hit rates are 0.025x on Fable/Mythos 5.2, 0.05x on Opus/Sonnet 5.5 and 5.6, and 0.1x on other models. Cache writes cost 1.25x base input (5m TTL, breaks even after 1 read) or 2x (1h TTL, breaks even after 2 reads). Setting inference_geo: \"us\" applies a 1.1x multiplier across all token categories. Claude Sonnet 4.5 retired on November 30, 2026.",
      ],
    },
    {
      title: "Foundry billing switched to Claude Consumption Units",
      tone: "info",
      body: [
        "Claude usage on Microsoft Foundry is billed in Claude Consumption Units (CCU), replacing the old per-model Azure token meters. Microsoft and Anthropic now document the exact conversion: token usage is rated at Anthropic's published per-model prices, converted at $0.01 per CCU, then adjusted for any private-offer discount. Azure Cost Management shows aggregated CCUs, while standard token-equivalent rates remain official; US Data Zone Standard carries Anthropic's explicit 1.1x multiplier for eligible models.",
      ],
    },
  ],
};
