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
  for (const name of ["default-values.json", "default-values.csv", "default-values-2027.csv", "benchmarks.json", "uk-default-values.json", "uk-default-values.csv"]) {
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

test("2027 amended rows require the import year, not the declaration year", () => {
  assert.equal(cbam.defaultValue("Türkiye", "25232900"), null);
  assert.equal(cbam.defaultValue("Türkiye", "25232900", 2026), null);
  assert.equal(cbam.defaultValue("Türkiye", "25232900", 2027).total, .885);
  assert.equal(cbam.defaultValue("Egypt", "72061000", 2027).total, .102);
  assert.equal(cbam.defaultValue("Egypt", "72061000", 2026), null);
  assert.deepEqual(cbam.defaultValue("India", "731815", 2027), cbam.defaultValue("India", "731815", 2026));
  for (const y of [2025, 2035, 2026.5, "2027", null]) assert.throws(() => cbam.defaultValue("Türkiye", "25232900", y), RangeError);
});


test("all exact published rows use their import year", () => {
  const data = cbam.load();
  for (const year of [2026, 2027, 2028]) {
    const tables = {...data.tables, ...(year >= 2027 ? data.tablesFrom2027 : {})};
    for (const [country, rows] of Object.entries(tables))
      for (const row of rows) assert.deepEqual(cbam.defaultValue(country, row.cn, year), row);
  }
});
