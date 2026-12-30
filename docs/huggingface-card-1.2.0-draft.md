---
license: other
license_name: "EU data CC BY 4.0; UK data OGL 3.0"
pretty_name: CBAM default values and benchmarks (EU and draft UK)
language:
- en
---

DRAFT — after release only: Copy of https://github.com/vedacta/cbam-default-values tag v1.2.0 (released SHA: TO BE VERIFIED). Zenodo version DOI: TO BE ASSIGNED AND VERIFIED. Concept DOI https://doi.org/10.5281/zenodo.23778086.

# CBAM default values

Machine-readable 2026 and 2027 EU default values, official benchmark columns and draft UK defaults. Source: https://cbam.vedacta.com/cbam-data-feed, data dated 30 December 2026. This is an unofficial compilation; the Official Journal is binding.

- default-values.json: 11,170 rows in tables for imports in 2026; use complete Türkiye and Egypt tablesFrom2027 from import year 2027, otherwise tables.
- default-values.csv: 2026 only.
- default-values-2027.csv: 11,369 rows for imports from 2027.
- benchmarks.json: 1,804 rows, Columns A/B, routes and annual CBAM factors.
- uk-default-values.json and uk-default-values.csv: 570 draft UK rows; UK mark-up already included where applicable.

EU defaults in Annex I and IV under 2025/2621 as corrected by 2026/1740, amended by [2026/2865](https://eur-lex.europa.eu/eli/reg_impl/2026/2865/oj/eng) from imports on 1 January 2027. Benchmarks under 2025/2620. See exact SHA-256 in release-source.json at the release commit. No separate Annex II IEA country grid factors are included. Annex IV returns a single total; null means unavailable, not zero.

EU-owned data CC BY 4.0, attribution CBAM Exporter Pack (cbam.vedacta.com), based on European Commission data © European Union. UK data contains public sector information licensed under Open Government Licence v3.0. See LICENSE. No affiliation with the EU.

- Live data source: https://cbam.vedacta.com/cbam-data-feed?ref=hf
- Exact EU calculator: https://cbam.vedacta.com/cbam-cost-calculator?ref=hf
- UK defaults: https://cbam.vedacta.com/uk-cbam-default-values?ref=hf
