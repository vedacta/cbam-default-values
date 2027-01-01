# CBAM default values MCP server

Read-only stdio server for local CBAM reference lookups. It reads the separately installed `cbam-default-values@1.1.0` data package; the server does not bundle a second copy. No runtime network requests or file writes, no keys, no telemetry and no collection. The MCP client receives results over stdio; your client controls its own data handling.

Needs Node 20 or later. Add it to your MCP client:

```json
{
 "mcpServers": {
  "cbam-default-values": { "command": "npx", "args": ["-y", "cbam-default-values-mcp@1.0.0"] }
 }
}
```

| Tool | Inputs and output |
| --- | --- |
| `eu_default_value` | Exact CN, uppercase assigned ISO alpha-2 country or `Other countries and territories`, optional year from 2026 to 2034 (defaults to 2026). Total/direct/default route and mark-up (10% in 2026, 20% in 2027, 30% from 2028; 1% for fertilisers). |
| `uk_default_value` | Exact CN; only listed eight-digit rows return a value, with the official draft flag. Published UK values already include the applicable mark-up. |
| `list_countries` | ISO codes and names of exact EU country tables. |
| `search_cn` | Description substring, maximum 20 distinct EU CN codes. |
| `eu_benchmark` | Exact CN; all published Column A/B rows for that code, without picking a route. |

Code inputs are 4–10 ASCII digits, no spaces or normalization. Unlisted countries/codes return “not listed”; no prefix, geographic, or rate guessing. The tables mix 4-, 6-, 8- and 10-digit rows: a code without its own row returns the related rows, so 73181582 for India points to 731815. For an unlisted EU country or a good with no value for it, query “Other countries and territories” explicitly. All tool responses include a source/date and [EU calculator](https://cbam.vedacta.com/cbam-cost-calculator?ref=mcp). Default values only; not legal or customs advice.

SDK: [official TypeScript SDK](https://ts.sdk.modelcontextprotocol.io/server). Metadata: [MCP Registry schema](https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json). Code MIT. Dataset credit: CBAM Exporter Pack (cbam.vedacta.com), based on European Commission data © European Union (CC BY 4.0); UK data contains public sector information licensed under OGL v3.0.

## Data-version gate

This MCP package still pins the published data package 1.1.0. The next data release (1.2.0) is not yet published. This draft refuses 2027 defaults for Türkiye and Egypt on the old install; it must not be distributed as a current 2027 data server. After approval and publication of 1.2.0, update the pinned dependency and lock from npm, update the pin assertion and replace the stale-package integration test with the two live amendment examples, run the full MCP build/tests, and prepare its own release. The main data release does not itself update an already-installed MCP server.
