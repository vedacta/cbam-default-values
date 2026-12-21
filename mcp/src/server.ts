#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { runTool, type ToolName } from "./tools.js";

const server=new McpServer({name:"cbam-default-values-mcp",version:"1.0.0"});
const field=z.unknown().optional();
const readOnly={readOnlyHint:true,destructiveHint:false,idempotentHint:true,openWorldHint:false};
function add(name:ToolName, description:string, input:Record<string, typeof field>){
 server.registerTool(name,{description,inputSchema:input,annotations:readOnly},args=>runTool(name,args));
}
add("eu_default_value","Exact EU default for digits-only CN and assigned uppercase ISO alpha-2 country. Year defaults to 2026.",{cn:field,country:field,year:field});
add("uk_default_value","Exact UK value and draft status; only listed eight-digit codes have a value.",{cn:field});
add("list_countries","List ISO codes and names of represented EU default-value tables.",{});
add("search_cn","Search up to 20 distinct EU CN descriptions by case-insensitive substring.",{text:field});
add("eu_benchmark","List all published EU Column A/B benchmark rows for an exact CN code.",{cn:field});
await server.connect(new StdioServerTransport());
