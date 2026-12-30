import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const srcDir = fileURLToPath(new URL('..', import.meta.url));
const retiredName = /llm-?spend/i;

test('src/ does not use the retired product name', () => {
  const matches = readdirSync(srcDir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => join(entry.parentPath, entry.name))
    .filter((path) => retiredName.test(relative(srcDir, path)) || retiredName.test(readFileSync(path, 'utf8')))
    .map((path) => relative(srcDir, path));

  assert.deepEqual(matches, []);
});
