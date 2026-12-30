import assert from "node:assert/strict";
import test from "node:test";
import { buildCompareRows } from "./compare-data";

function findRow(id: string) {
  const row = buildCompareRows().find((candidate) => candidate.id === id);
  assert.ok(row, `Expected compare row ${id}`);
  return row;
}

test("buildCompareRows carries cacheWriteRates through for providers with TTL-specific write fees", () => {
  const cases = [
    {
      id: "claude--claude-fable-5-2--direct",
      expected: [
        { label: "5m write", usd: 10 },
        { label: "1h write", usd: 16 },
      ],
    },
    {
      id: "claude--claude-opus-5-5--direct",
      expected: [
        { label: "5m write", usd: 5 },
        { label: "1h write", usd: 8 },
      ],
    },
    {
      id: "openai-azure--gpt-6-3-astra--direct--openai-direct-api",
      expected: [
        { label: "30m write", usd: 10 },
        { label: "12h write", usd: 20 },
      ],
    },
    {
      id: "kimi--kimi-k3-1-pro--direct--kimi-direct-api",
      expected: [
        { label: "5m write", usd: 2 },
        { label: "1h write", usd: 4 },
      ],
    },
    {
      id: "qwen--qwen4-max--direct--model-studio-intl",
      expected: [
        { label: "5m write", usd: 1.875 },
        { label: "1h write", usd: 3 },
      ],
    },
  ];

  for (const { id, expected } of cases) {
    const row = findRow(id);
    assert.deepEqual(row.cacheWriteRates, expected, `${id} cacheWriteRates mismatch`);
  }
});

test("buildCompareRows carries tokenizerNote through on Claude 5.x lanes", () => {
  const ids = [
    "claude--claude-fable-5-2--direct",
    "claude--claude-fable-5-2--global",
    "claude--claude-sonnet-5-5--direct",
  ];

  for (const id of ids) {
    const row = findRow(id);
    assert.ok(row.tokenizerNote && row.tokenizerNote.length > 0, `Expected tokenizerNote on ${id}`);
    assert.match(row.tokenizerNote, /tokenizer/i);
  }
});

test("buildCompareRows includes verified December 2026 Foundry lanes at their base rates", () => {
  const lanes = [
    { id: "qwen--qwen4-max--global--fireworks-hosted", inputUsd: 1.5, cachedUsd: 0.075, outputUsd: 4.5 },
    { id: "kimi--kimi-k3-1-pro--global--fireworks-hosted", inputUsd: 2.5, cachedUsd: 0.25, outputUsd: 12.5 },
    { id: "kimi--kimi-k3-1-pro--global--baseten-hosted", inputUsd: 2.0, cachedUsd: 0.2, outputUsd: 10.0 },
    { id: "openai-azure--gpt-6-3-astra--global", inputUsd: 8.0, cachedUsd: 0.4, outputUsd: 40.0 },
  ];

  for (const expected of lanes) {
    const row = findRow(expected.id);
    assert.equal(row.inputUsd, expected.inputUsd, `${expected.id} inputUsd mismatch`);
    assert.equal(row.cachedUsd, expected.cachedUsd, `${expected.id} cachedUsd mismatch`);
    assert.equal(row.outputUsd, expected.outputUsd, `${expected.id} outputUsd mismatch`);
  }
});
