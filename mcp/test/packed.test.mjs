import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import test from "node:test";

test("packed MCP selects the import-year table and never invents an exact row", async t => {
  // Extract under the project so the tarball resolves the same pinned dependencies as the build.
  const dir = mkdtempSync(process.cwd() + "/.packed-");
  t.after(() => rmSync(dir, {recursive:true, force:true}));
  const archive = execFileSync("npm", ["pack", "--ignore-scripts", "--silent", "--pack-destination", dir], {encoding:"utf8"}).trim();
  execFileSync("tar", ["-xzf", dir + "/" + archive, "-C", dir]);
  const client = new Client({name:"archive-test",version:"1.0.0"});
  await client.connect(new StdioClientTransport({command:process.execPath,args:[dir + "/package/dist/server.js"]}));
  t.after(() => client.close());
  const lookup = async (name, args) => (await client.callTool({name,arguments:args})).structuredContent;
  const find = (country, cn, year) => lookup("eu_default_value", {country,cn,year});
  for (const [country, cn, base, marked] of [["TR","25232900",0.885,1.062],["EG","7203",0.549,0.6588]]) {
    const row = await find(country, cn, 2027);
    assert.equal(row.base, base);
    assert.equal(row.valueWithMarkup, marked);
    assert.ok(row.sources.some(s => s.officialUrl.includes("2026/2865")));
    assert.equal((await find(country, cn, 2026)).status, "not listed");
  }
  assert.equal((await find("TR","25233000",2026)).base,1.95);
  const absent = await find("EG","99999999",2027);
  assert.equal(absent.status,"not listed");
  assert.ok(!("valueWithMarkup" in absent));
  assert.equal((await lookup("uk_default_value",{cn:"76011010"})).status,"official");
  for (const country of ["CH","NO","IS","LI","LT"]) {
    const missing = await find(country,"731815",2027);
    assert.equal(missing.status,"not listed");
    assert.doesNotMatch(missing.message,/Other countries/);
    if (country !== "LT") assert.match(missing.message,/outside the CBAM charge/);
  }
  assert.doesNotMatch(absent.message,/Other countries/);
  const clay = await find("TR","2507008080",2027);
  assert.match(clay.message,/Other countries and territories/);
  assert.equal((await find("Other countries and territories","2507008080",2027)).valueWithMarkup,0.336);
  assert.match((await lookup("uk_default_value",{cn:"76011010"})).scope,/UK Trade Tariff/);
});
