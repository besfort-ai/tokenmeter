import type { ProviderSlug, SourceLink } from "./types";

const OFFICIAL_SOURCES: Record<ProviderSlug, SourceLink> = {
  kimi: { label: "Moonshot Kimi pricing", href: "https://platform.kimi.ai/docs/pricing/chat-k3" },
  deepseek: { label: "DeepSeek pricing", href: "https://api-docs.deepseek.com/quick_start/pricing" },
  glm: { label: "Z.ai pricing", href: "https://docs.z.ai/guides/overview/pricing" },
  "openai-azure": {
    label: "Azure Retail Prices API, Foundry Models",
    href: "https://prices.azure.com/api/retail/prices?$filter=serviceName%20eq%20%27Foundry%20Models%27",
  },
  "openai-decisions": {
    label: "OpenAI Decisions API pricing and availability",
    href: "https://developers.openai.com/api/docs/guides/decisions",
  },
  "microsoft-decisions": {
    label: "Microsoft Learn, Microsoft-Decision-1 in Foundry",
    href: "https://learn.microsoft.com/en-us/azure/foundry/foundry-models/how-to/use-foundry-models-microsoft-decision",
  },
  cohere: { label: "Cohere API pricing", href: "https://cohere.com/pricing" },
  claude: { label: "Anthropic pricing", href: "https://platform.claude.com/docs/en/about-claude/pricing" },
  gemini: { label: "Gemini API pricing", href: "https://ai.google.dev/gemini-api/docs/pricing" },
  "gemini-decisions": {
    label: "Gemini API pricing, Gemini Decision 1",
    href: "https://ai.google.dev/gemini-api/docs/pricing#gemini-decision",
  },
  xai: { label: "xAI pricing", href: "https://docs.x.ai/developers/pricing" },
  qwen: { label: "Model Studio pricing", href: "https://www.alibabacloud.com/help/en/model-studio/model-pricing" },
  mistral: { label: "Mistral inference pricing", href: "https://docs.mistral.ai/inference/pricing" },
  minimax: { label: "MiniMax pay-as-you-go", href: "https://platform.minimax.io/docs/guides/pricing-paygo" },
  perplexity: {
    label: "Perplexity Decisions API pricing",
    href: "https://docs.perplexity.ai/docs/getting-started/pricing",
  },
  "microsoft-ai": {
    label: "Microsoft Learn, MAI-Thinking-1 in Foundry",
    href: "https://learn.microsoft.com/en-us/azure/foundry/foundry-models/how-to/use-foundry-models-mai-thinking",
  },
  embeddings: {
    label: "Azure Retail Prices API, Foundry Models and embeddings",
    href: "https://prices.azure.com/api/retail/prices?$filter=serviceName%20eq%20%27Foundry%20Models%27",
  },
};

/**
 * Pricing pages that prices cite next to the main source of their provider.
 * `scripts/watch-models.mjs` reads every `href` in this file, so these pages are tracked too.
 * The Azure OpenAI pricing page is left out. Azure serves two versions of it with different prices, and the
 * Foundry meters already cover the prices that cite it.
 */
export const ADDITIONAL_PRICING_PAGES: SourceLink[] = [
  // The Markdown version has tables that are missing from the HTML version.
  { label: "OpenAI API pricing", href: "https://developers.openai.com/api/docs/pricing.md" },
  { label: "Moonshot Kimi batch pricing", href: "https://platform.kimi.ai/docs/pricing/batch" },
  { label: "Moonshot Kimi K2.6 pricing", href: "https://platform.kimi.ai/docs/pricing/chat-k26" },
  { label: "Moonshot Kimi K2.7 Code pricing", href: "https://platform.kimi.ai/docs/pricing/chat-k27-code" },
  { label: "MiniMax pricing overview", href: "https://platform.minimax.io/docs/pricing/overview" },
];

export function officialSourceFor(providerSlug: ProviderSlug): SourceLink {
  return OFFICIAL_SOURCES[providerSlug];
}
