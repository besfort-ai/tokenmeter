import type { Provider } from "../types";

export const geminiDecisions: Provider = {
  slug: "gemini-decisions",
  kind: "non-chat",
  name: "Gemini Decisions API",
  org: "Google",
  tagline: "Gemini Decision 2 and Decision 1 score bounded choices at $0.10 per million input tokens, with zero output charge.",
  intro: [
    "Google released Gemini Decision 2 on December 15, 2026 (succeeding Decision 1 from November 11). Both return calibrated probabilities for binary, categorical, and rubric questions across text, images, video, audio, and PDFs at $0.10 per 1M input tokens and zero output tokens.",
    "Context caching and the Batch API are not supported. Decision lanes stay outside generative comparisons.",
  ],
  entries: [
    {
      model: "Gemini Decision 2",
      host: "Gemini Decisions API",
      tier: "Direct",
      inputUsd: 0.1,
      cachedUsd: null,
      outputUsd: 0,
      contextWindow: 262_144,
      confidence: "official",
      notes:
        "Latest decision-scoring model (released December 15, 2026). Returns probabilities with zero output tokens; up to 1,000 questions per request. No context caching or Batch API.",
      sourceNote:
        "Google Gemini API release notes (December 15, 2026) and pricing page (https://ai.google.dev/gemini-api/docs/pricing#gemini-decision-2), captured 2026-12-21: $0.10/M input, 0 output tokens, no context caching, no Batch API.",
      effectiveDate: "2026-12-15",
    },
    {
      model: "Gemini Decision 1",
      host: "Gemini Decisions API",
      tier: "Direct",
      inputUsd: 0.1,
      cachedUsd: null,
      outputUsd: 0,
      contextWindow: 262_144,
      confidence: "official",
      notes:
        "Decision-scoring model for binary, categorical, and rubric questions; it returns probabilities with zero output tokens. Up to 1,000 questions per request. No context caching and no Batch API.",
      sourceNote:
        "Google Gemini API release notes (November 11, 2026) announce `gemini-decision-1` and the Decisions API. The Gemini API pricing page (https://ai.google.dev/gemini-api/docs/pricing), captured 2026-11-17, lists Standard input at $0.10 per 1M tokens for text, image, video, audio, and PDF, output 'Not applicable (0 output tokens)', context caching 'Not available', and says the Batch API isn't supported. The model page lists a 262,144-token input limit and an output limit of 0 (up to 1,000 questions per request). No Azure Retail Prices meter mentions Gemini, so no Foundry rate is inferred.",
      effectiveDate: "2026-11-11",
    },
  ],
};
