import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
let cbam;
try {
  cbam = await import("cbam-default-values");
} catch {
  cbam = await import("../index.js");
}
const root = resolve(here, "../..");

test("data copies are byte-identical", async () => {
  for (const name of ["default-values.json", "default-values.csv", "benchmarks.json"]) {
    assert.deepEqual(await readFile(resolve(root, name)), await readFile(resolve(here, "../data", name)));
  }
});

test("exact Albania lookup", () => {
  const row = cbam.defaultValue("Albania", "25232900");
  assert.ok(row);
  assert.equal(row.cn, "25232900");
});

test("spaces in code are ignored", () => {
  assert.deepEqual(cbam.defaultValue("Albania", "2523 29 00"), cbam.defaultValue("Albania", "25232900"));
});

test("unknown country returns null", () => assert.equal(cbam.defaultValue("Atlantis", "25232900"), null));
test("inherited object keys are not countries", () => { for (const k of ["constructor", "__proto__", "toString"]) assert.equal(cbam.defaultValue(k, "25232900"), null); });
test("short code returns null", () => assert.equal(cbam.defaultValue("Albania", "2523"), null));
test("invalid code throws", () => assert.throws(() => cbam.defaultValue("Albania", "2523-29-00"), TypeError));

test("country count matches CSV", async () => {
  const csv = await readFile(resolve(root, "default-values.csv"), "utf8");
  const countries = new Set(csv.split(/\r?\n/).slice(1).filter(Boolean).map((line) => line.split(",", 2)[0]));
  assert.equal(cbam.countries().length, countries.size);
});
