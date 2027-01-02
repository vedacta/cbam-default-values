#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { runTool, ukScope, type ToolName } from "./tools.js";

const server=new McpServer({name:"cbam-default-values-mcp",version:"1.1.0"});
const cn=z.string().describe("4 to 10 ASCII digits only.");
const readOnly={readOnlyHint:true,destructiveHint:false,idempotentHint:true,openWorldHint:false};
function add(name:ToolName, description:string, input:z.ZodRawShape){
 server.registerTool(name,{description,inputSchema:input,annotations:readOnly},args=>runTool(name,args));
}
add("eu_default_value","Exact EU default for digits-only CN and an assigned uppercase ISO alpha-2 country or 'Other countries and territories'. Import year defaults to 2026.",{cn,country:z.string().describe("Assigned uppercase ISO alpha-2 code or exact table name 'Other countries and territories'."),year:z.number().int().min(2026).max(2034).optional()});
add("uk_default_value","Exact UK value and official status; only listed eight-digit codes have a value. " + ukScope,{cn});
add("list_countries","List ISO codes and names of represented EU default-value tables.",{});
add("search_cn","Search up to 20 distinct EU CN descriptions by case-insensitive substring.",{text:z.string().describe("1 to 120 characters of description text.")});
add("eu_benchmark","List all published EU Column A/B benchmark rows for an exact CN code.",{cn});
await server.connect(new StdioServerTransport());
