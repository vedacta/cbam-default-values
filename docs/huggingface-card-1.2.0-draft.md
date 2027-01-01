---
license: other
license_name: "EU-owned data and compilation CC BY 4.0; UK data OGL 3.0; code MIT"
pretty_name: CBAM default values and benchmarks (EU and official UK)
language:
- en
---

DRAFT — after release only: Copy of https://github.com/vedacta/cbam-default-values tag v1.2.0 (released SHA: TO BE VERIFIED). Zenodo version DOI: pending separate mixed-licence review; do not claim it for v1.2.0 while held. Existing concept DOI https://doi.org/10.5281/zenodo.23778086.

# CBAM default values

Machine-readable 2026 and 2027 EU default values, official benchmark columns and official UK defaults. EU source: https://cbam.vedacta.com/cbam-data-feed, data dated 30 December 2026. UK source: [The Carbon Border Adjustment Mechanism (Default Values) Force of Law Notice (Draft)](https://www.gov.uk/government/publications/carbon-border-adjustment-mechanism-force-of-law-notice-and-reference-document/the-carbon-border-adjustment-mechanism-default-values-force-of-law-notice-draft--4), updated 18 December 2026 and in force from 1 January 2027. The title is historical provenance; the status is official. This is an unofficial compilation; the Official Journal is binding.

- default-values.json: 11,170 rows in tables for imports in 2026; use complete Türkiye and Egypt tablesFrom2027 from import year 2027, otherwise tables.
- default-values.csv: 2026 only.
- default-values-2027.csv: 11,369 rows for imports from 2027.
- benchmarks.json: 1,804 rows, Columns A/B, routes and annual CBAM factors.
- uk-default-values.json and uk-default-values.csv: 570 official UK rows valid from 1 January 2027 through 31 December 2028; UK mark-up already included where applicable.

These files reproduce the published UK CBAM default-value notice. A row is not confirmation that its code is valid on the import date or that CBAM is due. Check the [UK Trade Tariff](https://www.gov.uk/trade-tariff) for the tax-point date and [HMRC’s CBAM scope rules](https://www.gov.uk/government/publications/check-which-goods-are-in-scope-of-carbon-border-adjustment-mechanism-cbam).

EU defaults in Annex I and IV under 2025/2621 as corrected by 2026/1740, amended by [2026/2865](https://eur-lex.europa.eu/eli/reg_impl/2026/2865/oj/eng) from imports on 1 January 2027. Benchmarks under 2025/2620. See exact SHA-256 in release-source.json at the release commit. No separate Annex II IEA country grid factors are included. Annex IV returns a single total; null means unavailable, not zero.

EU-owned data and the Vedacta compilation CC BY 4.0, attribution CBAM Exporter Pack (cbam.vedacta.com), based on European Commission data © European Union. UK data contains public sector information licensed under Open Government Licence v3.0. Code, if included, is MIT. See LICENSE. No affiliation with the EU.

- Live data source: https://cbam.vedacta.com/cbam-data-feed?ref=hf
- Exact EU calculator: https://cbam.vedacta.com/cbam-cost-calculator?ref=hf
- UK defaults: https://cbam.vedacta.com/uk-cbam-default-values?ref=hf
