import test from "node:test";
import assert from "node:assert/strict";
import { ukDefaultValue } from "../index.js";
test("UK exact draft lookup, no truncation or guess", () => {
 const r = ukDefaultValue("7601 10 10");
 assert.equal(r?.value, "2.058");
 assert.equal(r?.description, "Aluminium slabs, not alloyed, unwrought");
 assert.equal(r?.status,"draft");
 assert.equal(r?.published,"2026-10-16");
 assert.equal(r?.updated,"2026-12-18");
 assert.equal(ukDefaultValue("7601101000"),null);
 assert.equal(ukDefaultValue("99999999"),null);
 assert.equal(ukDefaultValue("7601"),null);
 assert.equal(ukDefaultValue("invalid"),null);
});
