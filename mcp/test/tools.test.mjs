import assert from "node:assert/strict";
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
test("EU exact lookup has direct/total, year arithmetic and fertiliser exception",()=>{
 for(const [year,markup,value] of [[2026,.1,1.023],[2027,.2,1.116],[2028,.3,1.209],[2038,.3,1.209]]){
 const r=result("eu_default_value",{cn:"25232900",country:"AL",year}).structuredContent;
 assert.equal(r.direct,.9);assert.equal(r.total,.93);assert.equal(r.route,null);assert.equal(r.markup,markup);assert.equal(r.valueWithMarkup,value);
 }
 const f=result("eu_default_value",{cn:"28080000",country:"AL",year:2028}).structuredContent;
 assert.equal(f.markup,.01);
 assert.equal(result("eu_default_value",{cn:"25232900",country:"AL"}).structuredContent.year,2026);
});
test("no country or code guesses; strict inputs",()=>{
 for(const x of [{cn:"2523 2900",country:"AL"},{cn:"252",country:"AL"},{cn:"25232900000",country:"AL"},{cn:"25232900",country:"ZZ"},{cn:"25232900",country:"XK"},{cn:"25232900",country:"al"},{cn:"25232900",country:"AL",year:2025},{cn:"25232900",country:"AL",year:null}]){
   assert.equal(result("eu_default_value",x).isError,true);
 }
 for(const x of [{cn:"00000000",country:"AL"},{cn:"2523290000",country:"AL"},{cn:"25232900",country:"AQ"}])assert.equal(result("eu_default_value",x).structuredContent.status,"not listed");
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
 const r=await client.callTool({name:"uk_default_value",arguments:{cn:"76011010"}});
 assert.equal(r.structuredContent.status,"draft");
 } finally {await client.close();}
});
