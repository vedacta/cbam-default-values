import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

test("README has no npx instructions before publication", () => {
  const readme = readFileSync(new URL("../README.md", import.meta.url), "utf8");
  assert.doesNotMatch(readme, /\bnpx\b/i);
  assert.match(readme, /server has not been published yet\./i);
});
