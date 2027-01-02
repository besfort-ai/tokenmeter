/**
 * The UTC day of the repository's most recent full catalog audit. Every price was
 * checked against its source, except the lanes in `UNCONFIRMED_LANES`.
 */
export const CATALOG_VERIFIED_AT = "2027-01-02T00:00:00Z";

/** Lanes whose price the audit could not confirm. They keep their earlier price. */
export const UNCONFIRMED_LANES: readonly { id: string; label: string; reason: string }[] = [
  {
    id: "deepseek--deepseek-v4-pro--direct--fireworks-direct-api",
    label: "DeepSeek-V4 Pro, Fireworks direct API",
    reason: "Fireworks no longer lists a per-token price for this model.",
  },
  {
    id: "perplexity--pplx-decider-flash-v1-2--direct--perplexity-decisions-api",
    label: "pplx-decider-flash-v1.2, Perplexity Decisions API",
    reason: "Perplexity's pricing page lists v1.3 of this model and no longer lists v1.2.",
  },
  {
    id: "embeddings--cohere-embed-v-4-0--direct",
    label: "Cohere embed-v-4-0, Cohere API",
    reason: "Cohere's pricing page no longer shows a price for Embed 4.",
  },
  {
    id: "openai-azure--gpt-6-rosalind--direct--openai-direct-api",
    label: "GPT-6 Rosalind, OpenAI direct API",
    reason: "The current price could not be confirmed on OpenAI's pricing page. It was last checked on 2026-11-05.",
  },
  {
    id: "openai-azure--gpt-6-rosalind-long-context--direct--openai-direct-api",
    label: "GPT-6 Rosalind Long Context, OpenAI direct API",
    reason: "The current price could not be confirmed on OpenAI's pricing page. It was last checked on 2026-11-05.",
  },
];

/** Age bands used to communicate catalog freshness without implying live data. */
export const FRESHNESS_THRESHOLDS_DAYS = {
  currentMax: 7,
  reviewDueMax: 30,
} as const;
