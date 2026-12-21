# CBAM default values MCP server

Read-only stdio server for local CBAM reference lookups. It reads the separately installed `cbam-default-values@^1.1.0` data package; the server does not bundle a second copy. No runtime network requests or file writes, no keys, no telemetry and no collection. The MCP client receives results over stdio; your client controls its own data handling.

**Draft:** The data package 1.1.0 is published; this server is not. The installation commands below are for after the MCP server is published.

- Claude Desktop: add the following under `mcpServers` in its configuration, then restart:
  ```json
  {"cbam-default-values":{"command":"npx","args":["-y","cbam-default-values-mcp"]}}
  ```
- Claude Code: `claude mcp add --transport stdio cbam-default-values -- npx -y cbam-default-values-mcp`
- Other stdio MCP clients: `npx cbam-default-values-mcp`. npm may access its registry on first installation; the running server does not.

| Tool | Inputs and output |
| --- | --- |
| `eu_default_value` | Exact CN, uppercase assigned ISO alpha-2 country, optional year (defaults to 2026). Total/direct/default route and mark-up (10% in 2026, 20% in 2027, 30% from 2028; 1% for fertilisers). |
| `uk_default_value` | Exact CN; only listed eight-digit rows return a value, with the official draft flag. Published UK values already include the applicable mark-up. |
| `list_countries` | ISO codes and names of exact EU country tables. |
| `search_cn` | Description substring, maximum 20 distinct EU CN codes. |
| `eu_benchmark` | Exact CN; all published Column A/B rows for that code, without picking a route. |

Code inputs are 4–10 ASCII digits, no spaces or normalization. Unlisted countries/codes return “not listed”; no prefix, geographic, or rate guessing. All tool responses include a source/date and [EU calculator](https://cbam.vedacta.com/cbam-cost-calculator?ref=mcp). Default values only; not legal or customs advice.

SDK: [official TypeScript SDK](https://ts.sdk.modelcontextprotocol.io/server). Draft metadata: [MCP Registry schema](https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json). Code MIT. Dataset credit: CBAM Exporter Pack (cbam.vedacta.com), based on European Commission data © European Union (CC BY 4.0); UK data contains public sector information licensed under OGL v3.0.
