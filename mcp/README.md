# CBAM default values MCP server

Read-only stdio server for local CBAM reference lookups. It reads the separately installed `cbam-default-values@1.2.0` data package; the server does not bundle a second copy. No runtime network requests or file writes, no keys, no telemetry and no collection. The MCP client receives results over stdio; your client controls its own data handling.

After publication, replace `cbam-default-values-mcp@1.0.0` in pinned configurations with `cbam-default-values-mcp@1.1.0` and restart the client.

Needs Node 20 or later. Add it to your MCP client:

```json
{
 "mcpServers": {
  "cbam-default-values": { "command": "npx", "args": ["-y", "cbam-default-values-mcp@1.1.0"] }
 }
}
```

| Tool | Inputs and output |
| --- | --- |
| `eu_default_value` | Exact CN, uppercase assigned ISO alpha-2 country or `Other countries and territories`, optional import year from 2026 to 2034 (defaults to 2026). Total/direct/default route and mark-up (10% in 2026, 20% in 2027, 30% from 2028; 1% for fertilisers). |
| `uk_default_value` | Exact CN; only listed eight-digit rows return a value, with the official status and validity dates. Published UK values already include the applicable mark-up. |
| `list_countries` | ISO codes and names of exact EU country tables. |
| `search_cn` | Description substring, maximum 20 distinct EU CN codes. |
| `eu_benchmark` | Exact CN; all published Column A/B rows for that code, without picking a route. |

Code inputs are 4–10 ASCII digits, no spaces or normalization. Unlisted countries/codes return “not listed”; no prefix, geographic, or rate guessing. The tables mix 4-, 6-, 8- and 10-digit rows: a code without its own row returns the related rows, so 73181582 for India points to 731815. Only for goods covered on the import date, after checking the code and origin, use 'Other countries and territories' if no country value applies. Goods genuinely originating in Switzerland, Liechtenstein, Norway, Iceland or exempt territories are outside the charge. Transit does not establish origin. All tool responses include a source/date and [EU calculator](https://cbam.vedacta.com/cbam-cost-calculator?ref=mcp). Default values only; not legal or customs advice.

SDK: [official TypeScript SDK](https://ts.sdk.modelcontextprotocol.io/server). Metadata: [MCP Registry schema](https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json). Code MIT. Dataset credit: CBAM Exporter Pack (cbam.vedacta.com), based on European Commission data © European Union (CC BY 4.0); UK data contains public sector information licensed under OGL v3.0.

## Import year

Pass the import year explicitly. Omitting it selects 2026 for compatibility. From 2027, Regulation (EU) 2026/2865 replaces the Türkiye and Egypt tables. For example, TR 25232900 has a base value of 0.885 and EG 7203 has 0.549 in 2027. Neither has an exact row in its 2026 country table.

The UK Force of Law Notice updated on 18 December 2026 covers 1 January 2027 through 31 December 2028. A row is not confirmation that its code is valid on the import date or that CBAM is due. Check the UK Trade Tariff for the tax-point date and HMRC’s CBAM scope rules.

## How to cite

Vedacta. *EU CBAM default values and benchmarks (JSON and CSV)*, version 1.2.0, 1 January 2027. https://cbam.vedacta.com/cbam-default-values. Version DOI: [10.5281/zenodo.25872254](https://doi.org/10.5281/zenodo.25872254).

For all versions, use the [concept DOI 10.5281/zenodo.23778086](https://doi.org/10.5281/zenodo.23778086), which links to the latest version. Cite the version DOI for the data you actually used. GitHub's "Cite this repository" button offers APA and BibTeX citations. Include the web page when citing the data.
