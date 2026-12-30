import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { runTool } from "../dist/tools.js";

function result(tool, input) {
  const output=runTool(tool,input);
  assert.equal(output.structuredContent.disclaimer,"Default values only; not legal or customs advice");
  assert.ok(output.structuredContent.calculator.endsWith("?ref=mcp"));
  for(const s of output.structuredContent.sources) {assert.ok(s.source);assert.match(s.date,/^\d{4}-\d\d-\d\d$/);}
  return output;
}
test("MCP uses the pinned data package version",()=>{
  const manifest=JSON.parse(readFileSync(new URL("../package.json",import.meta.url),"utf8"));
  const installed=JSON.parse(readFileSync(new URL("./package.json",import.meta.resolve("cbam-default-values")),"utf8"));
  assert.equal(manifest.dependencies["cbam-default-values"],"1.1.0");
  assert.equal(installed.version,"1.1.0");
});
test("EU exact lookup has direct/total, year arithmetic and fertiliser exception",()=>{
 for(const [year,markup,value] of [[2026,.1,1.023],[2027,.2,1.116],[2028,.3,1.209],[2034,.3,1.209]]){
 const r=result("eu_default_value",{cn:"25232900",country:"AL",year}).structuredContent;
 assert.equal(r.direct,.9);assert.equal(r.total,.93);assert.equal(r.route,null);assert.equal(r.markup,markup);assert.equal(r.valueWithMarkup,value);
 }
 const f=result("eu_default_value",{cn:"28080000",country:"AL",year:2028}).structuredContent;
 assert.equal(f.markup,.01);
 assert.equal(result("eu_default_value",{cn:"25232900",country:"AL"}).structuredContent.year,2026);
});
test("EU year must be an integer from 2026 through 2034",()=>{
  for (const year of [2025,2035,1000000000000000,2026.5,"2026",null]) {
    const output=result("eu_default_value",{cn:"25232900",country:"AL",year});
    assert.equal(output.isError,true);
    assert.match(output.structuredContent.message,/2026.*2034/);
  }
});
test("no country or code guesses; strict inputs",()=>{
 for(const x of [{cn:"2523 2900",country:"AL"},{cn:"252",country:"AL"},{cn:"25232900000",country:"AL"},{cn:"25232900",country:"ZZ"},{cn:"25232900",country:"XK"},{cn:"25232900",country:"al"},{cn:"25232900",country:"AL",year:2025},{cn:"25232900",country:"AL",year:null}]){
   assert.equal(result("eu_default_value",x).isError,true);
 }
 for(const x of [{cn:"00000000",country:"AL"},{cn:"2523290000",country:"AL"},{cn:"25232900",country:"AQ"}])assert.equal(result("eu_default_value",x).structuredContent.status,"not listed");
});
test("EU missing rows explain the Other countries and territories rule and require an explicit lookup",()=>{
  const other="Other countries and territories";
  const rule="A country not listed, or a good with no value for it, uses 'Other countries and territories'.";
  for (const [cn,country] of [["25232900","AQ"],["7201","AL"]]) {
    const missing=result("eu_default_value",{cn,country}).structuredContent;
    assert.equal(missing.status,"not listed");
    assert.ok(missing.message.includes(cn));
    assert.ok(missing.message.includes(rule));
    assert.equal(Object.hasOwn(missing,"valueWithMarkup"),false);
  }
  const listed=result("eu_default_value",{cn:"25232900",country:other}).structuredContent;
  assert.equal(listed.country,other);
  assert.equal(listed.total,1.44);
  assert.equal(listed.valueWithMarkup,1.584);
  const missing=result("eu_default_value",{cn:"00000000",country:other}).structuredContent;
  assert.equal(missing.status,"not listed");
  assert.ok(missing.message.includes("00000000"));
  assert.ok(missing.message.includes(other));
  for (const country of [other.toLowerCase(),"Unknown origin (Annex IV, precursors only)"]) {
    assert.equal(result("eu_default_value",{cn:"25232900",country}).isError,true);
  }
});
test("UK exact draft, including source; no UK mark-up applied",()=>{
 const r=result("uk_default_value",{cn:"76011010"}).structuredContent;
 assert.equal(r.status,"draft");assert.equal(r.value,"2.058");assert.equal(r.markupAlreadyIncluded,true);
 assert.equal(result("uk_default_value",{cn:"28080000"}).structuredContent.markupAlreadyIncluded,false);
 assert.equal(result("uk_default_value",{cn:"7601101000"}).structuredContent.status,"not listed");
 assert.equal(result("uk_default_value",{cn:76011010}).isError,true);
});
test("countries, search cap and exact benchmark",()=>{
 const countries=result("list_countries",{}).structuredContent.countries;
 assert.ok(countries.some(x=>x.code==="IN"&&x.name==="India"));
 assert.ok(countries.some(x=>x.code==="KR"));
 assert.equal(new Set(countries.map(x=>x.code)).size,countries.length);
 const results=result("search_cn",{text:"steel"}).structuredContent.results;
 assert.equal(results.length,20);
 assert.equal(result("search_cn",{text:"zzzxxyy"}).structuredContent.status,"not listed");
 assert.equal(result("search_cn",{text:" "}).isError,true);
 const bm=result("eu_benchmark",{cn:"25070080"}).structuredContent.rows;
 assert.equal(bm[0].columnB,.666);
 assert.equal(result("eu_benchmark",{cn:"2507008000"}).structuredContent.status,"not listed");
});
test("official stdio client lists five tools and returns a read-only result",{timeout:15000},async()=>{
 const client=new Client({name:"offline-test",version:"1.0.0"});
 const transport=new StdioClientTransport({command:process.execPath,args:[fileURLToPath(new URL("../dist/server.js",import.meta.url))],stderr:"pipe"});
 try {
 await client.connect(transport);
 const {tools}=await client.listTools();
 assert.deepEqual(tools.map(t=>t.name).sort(),["eu_benchmark","eu_default_value","list_countries","search_cn","uk_default_value"]);
 assert.ok(tools.every(t=>t.annotations?.readOnlyHint===true&&t.annotations.openWorldHint===false));
 const euSchema=tools.find(t=>t.name==="eu_default_value").inputSchema;
 assert.equal(euSchema.properties.cn.type,"string");
 assert.equal(euSchema.properties.country.type,"string");
 assert.equal(euSchema.properties.year.type,"integer");
 assert.equal(euSchema.properties.year.minimum,2026);
 assert.equal(euSchema.properties.year.maximum,2034);
 assert.deepEqual(euSchema.required.sort(),["cn","country"]);
 for (const name of ["uk_default_value","eu_benchmark","search_cn"]) {
   const schema=tools.find(t=>t.name===name).inputSchema;
   const field=name==="search_cn"?"text":"cn";
   assert.equal(schema.properties[field].type,"string");
   assert.deepEqual(schema.required,[field]);
 }
 for (const args of [{cn:25232900,country:"AL"},{cn:"25232900",country:8},{cn:"25232900",country:"AL",year:"2026"}]) {
   const invalid=await client.callTool({name:"eu_default_value",arguments:args});
   assert.equal(invalid.isError,true);
 }
 const other=await client.callTool({name:"eu_default_value",arguments:{cn:"25232900",country:"Other countries and territories"}});
 assert.equal(other.structuredContent.valueWithMarkup,1.584);
 const r=await client.callTool({name:"uk_default_value",arguments:{cn:"76011010"}});
 assert.equal(r.structuredContent.status,"draft");
 } finally {await client.close();}
});
test("a code without its own row is pointed to its related rows, not to the wrong table",()=>{
  const bolt=result("eu_default_value",{cn:"73181582",country:"IN"}).structuredContent;
  assert.equal(bolt.status,"not listed");
  assert.deepEqual(bolt.relatedRows.map(r=>r.cn),["731815"]);
  assert.doesNotMatch(bolt.message,/Other countries/);
  assert.equal(bolt.total,undefined);
  assert.equal(result("eu_default_value",{cn:"731815",country:"IN"}).structuredContent.total,5.72);
  const heading=result("eu_default_value",{cn:"7318",country:"IN"}).structuredContent.relatedRows.map(r=>r.cn);
  assert.ok(heading.includes("731815")&&heading.every(c=>c.startsWith("7318")));
  assert.equal(result("eu_default_value",{cn:"00000000",country:"IN"}).structuredContent.relatedRows,undefined);
  assert.deepEqual(result("uk_default_value",{cn:"7601101000"}).structuredContent.relatedRows.map(r=>r.cn),["76011010"]);
});

test("a stale data package refuses amended countries for imports from 2027",()=>{
 for (const [country,cn] of [["TR","25232900"],["EG","72061000"]]) {
   const r=result("eu_default_value",{cn,country,year:2027});
   assert.equal(r.isError,true);
   assert.match(r.structuredContent.message,/installed data package lacks the 2027 amendment/);
   assert.equal(r.structuredContent.valueWithMarkup,undefined);
 }
 assert.equal(result("eu_default_value",{cn:"731815",country:"IN",year:2027}).structuredContent.total,5.72);
});
