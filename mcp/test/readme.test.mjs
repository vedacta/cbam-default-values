import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

test("README install line names this package at this version", () => {
  const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
  const { name, version } = JSON.parse(read("package.json"));
  assert.ok(read("README.md").includes(`"args": ["-y", "${name}@${version}"]`));
});
