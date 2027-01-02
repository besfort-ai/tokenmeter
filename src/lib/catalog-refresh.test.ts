import assert from "node:assert/strict";
import test from "node:test";
import { UNCONFIRMED_LANES } from "@/data/catalog-meta";
import { providers } from "@/data/providers";
import { laneId } from "@/lib/lane-id";

function lane(model: string) {
  const entry = providers
    .flatMap((provider) => provider.entries)
    .find((candidate) => candidate.model === model && candidate.tier === "Direct");
  assert.ok(entry, `expected a Direct lane for ${model}`);
  return entry;
}

const rates = (model: string) => {
  const entry = lane(model);
  return [entry.inputUsd, entry.cachedUsd, entry.outputUsd, ...(entry.cacheWriteRates ?? []).map((rate) => rate.usd)];
};

test("Claude Opus 5.6 and Sonnet 5.6 carry the published Direct rates", () => {
  assert.deepEqual(rates("Claude Opus 5.6"), [4, 0.2, 20, 5, 8]);
  assert.deepEqual(rates("Claude Sonnet 5.6"), [2, 0.1, 10, 2.5, 4]);
});

test("Claude 5.6 Direct lanes list only sourced Claude API tiers", () => {
  for (const model of ["Claude Opus 5.6", "Claude Sonnet 5.6"]) {
    const variants = lane(model).variants ?? [];
    // Anthropic offers Opus 5.6 Fast mode on Google Cloud only, not on its own API.
    assert.deepEqual(variants.map((variant) => variant.label), ["Batch"]);
    assert.match(variants[0].sourceNote ?? "", /platform\.claude\.com\/docs/);
  }
});

test("GPT-6 Rosalind keeps its earlier Direct rates and is listed as unconfirmed", () => {
  assert.deepEqual(rates("GPT-6 Rosalind"), [15, 1.5, 75]);
  assert.deepEqual(rates("GPT-6 Rosalind Long Context"), [30, 3, 112.5]);

  const unconfirmed = new Set(UNCONFIRMED_LANES.map((candidate) => candidate.id));
  for (const model of ["GPT-6 Rosalind", "GPT-6 Rosalind Long Context"]) {
    const id = laneId({ providerSlug: "openai-azure", ...lane(model) });
    assert.ok(unconfirmed.has(id), id);
  }
});

test("the Claude caching text groups the 5.6 models with their published cache-hit rate", () => {
  const text = JSON.stringify(providers.find((provider) => provider.slug === "claude")?.quirks);
  assert.match(text, /0\.05x on Opus\/Sonnet 5\.5 and 5\.6/);
});

test("Mistral Large 4 Foundry rates cite the Azure retail meters they match", () => {
  const lanes = providers
    .flatMap((provider) => provider.entries)
    .filter((entry) => entry.model === "Mistral Large 4" && entry.host?.startsWith("Microsoft Foundry"));

  assert.equal(lanes.length, 3);
  for (const entry of lanes) {
    assert.match(entry.sourceNote ?? "", /'Large 4 Inp (Glbl|DZ) Tokens'/, entry.host);
    assert.doesNotMatch(entry.sourceNote ?? "", /no Mistral Large 4 meter/, entry.host);
  }
});
