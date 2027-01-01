import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { ukDefaultValue } from "../index.js";
test("UK exact official notice lookup, no truncation or guess", () => {
 const r = ukDefaultValue("7601 10 10");
 assert.equal(r?.value, "2.058");
 assert.equal(r?.description, "Aluminium slabs, not alloyed, unwrought");
 assert.equal(r?.status,"official");
 assert.equal(r?.from,"2027-01-01");
 assert.equal(r?.to,"2028-12-31");
 assert.equal(r?.published,"2026-10-16");
 assert.equal(r?.updated,"2026-12-18");
 assert.equal(ukDefaultValue("7601101000"),null);
 assert.equal(ukDefaultValue("99999999"),null);
 assert.equal(ukDefaultValue("7601"),null);
 assert.equal(ukDefaultValue("invalid"),null);
});

// The notice preserves official rows, not tariff classification decisions.
test("UK notice retains published rows, including the retired-code example", async () => {
 const data = JSON.parse(await readFile(new URL("../../uk-default-values.json", import.meta.url), "utf8"));
 const csv = await readFile(new URL("../../uk-default-values.csv", import.meta.url), "utf8");
 assert.equal(csv.trimEnd().split(/\r?\n/).length - 1, 570);
 assert.equal(Object.keys(data.values).length, 570);
 for (const [code, value] of [["76012030", "2.038"], ["76130000", "2.417"]]) {
  const row = ukDefaultValue(code);
  assert.equal(row?.value, value);
  assert.equal(row?.status, "official");
 }
});

test("every UK notice README and draft release copy distinguishes the data from tariff validity", async () => {
 const caveat = "These files reproduce the published UK CBAM default-value notice. A row is not confirmation that its code is valid on the import date or that CBAM is due. Check the [UK Trade Tariff](https://www.gov.uk/trade-tariff) for the tax-point date and [HMRC’s CBAM scope rules](https://www.gov.uk/government/publications/check-which-goods-are-in-scope-of-carbon-border-adjustment-mechanism-cbam).";
 for (const path of ["README.md","js/README.md","python/README.md","docs/huggingface-card-1.2.0-draft.md","docs/release-1.2.0-draft.md","docs/zenodo-1.2.0-draft.md"]) {
  const copy = await readFile(new URL("../../" + path, import.meta.url), "utf8");
  assert.ok(copy.includes(caveat), "Missing UK notice scope caveat: " + path);
 }
});
