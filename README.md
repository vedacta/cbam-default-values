# EU CBAM default values

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.23778086.svg)](https://doi.org/10.5281/zenodo.23778086)

The EU's official CBAM default values as machine-readable JSON and CSV: direct, indirect and total embedded emissions (t CO2e per tonne of good) for the published CN/TARIC rows and countries in Annex I, plus "Other countries and territories" and Annex IV (precursors of unknown origin). 11,170 baseline rows and 11,369 rows from 2027, 121 countries. Also the Column A and B benchmarks with the CBAM factor for each year.

Files:

- [`default-values.json`](default-values.json): `tables` contains the 2026 baseline; from 2027 use the complete tables for Türkiye and Egypt in `tablesFrom2027` and `tables` for other origins. Each row identifies the CN/TARIC code, description, sector, direct, indirect, total and route; mark-ups remain separate.
- [`default-values.csv`](default-values.csv): 2026 imports only.
- [`default-values-2027.csv`](default-values-2027.csv): complete table for imports from 2027 (same columns as the baseline CSV).
- [`benchmarks.json`](benchmarks.json): Column A and B benchmarks per CN code and production route, with the CBAM factor for each year.

Look up a value with the mark-up already applied, per country or per CN code: **[CBAM default values on the CBAM Exporter Pack](https://cbam.vedacta.com/cbam-default-values)** (for example [India](https://cbam.vedacta.com/cbam-default-values/india), [China](https://cbam.vedacta.com/cbam-default-values/china), [Türkiye](https://cbam.vedacta.com/cbam-default-values/turkiye)). The four EU data files are served for ERP systems at [cbam.vedacta.com/cbam-data-feed](https://cbam.vedacta.com/cbam-data-feed), which is updated first.

## Using the values

Choose the year of import, not the year of declaration. Use the 2026 baseline for goods imported in 2026 even when declared in 2027. For covered goods where the mark-up applies, multiply the total by 1 + the mark-up: 10% in 2026, 20% in 2027, 30% from 2028, 1% for fertilisers. Null is not zero. Use "Other countries and territories" only for covered goods lacking a country value; exact package lookups do not silently substitute. Annex IV applies only to precursors whose country of production is unknown and reports a single total. The origin and prior-release conditions are described in the feed's `howToUse` field.

For goods using default values, specific embedded free allocation per tonne (SEFA) = CBAM factor × cross-sectoral correction factor (CSCF) × applicable Column B benchmark (origin, CN, relevant parameters and route); see [Regulation (EU) 2025/2620, Annex point 4, Equation 6](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX%3A32025R2620#page=8). The [CSCF is 100% for 2026–2030 under Decision (EU) 2026/1862, Article 1](https://eur-lex.europa.eu/eli/dec_impl/2026/1862/oj/eng), so within those years it simplifies to CBAM factor × applicable Column B benchmark. For 2031 onward use the factor and benchmarks applicable to that reporting period; do not assume 100% CSCF or carry forward 2026–2030 benchmark figures. Electricity has zero free allocation adjustment (Article 1(2) of 2025/2620). To see what this costs per shipment, use the free [CBAM cost calculator](https://cbam.vedacta.com/cbam-cost-calculator).

## Source

- Default values: Implementing Regulation (EU) 2025/2621, Annex I and IV, as corrected by Implementing Regulation (EU) 2026/1740; Commission file "DV correcting act_final update_06.08.xlsx" (6 August 2026).
- Benchmarks: Implementing Regulation (EU) 2025/2620; Commission file "CBAM Benchmarks_20260206.xlsx".

- Amendment: [Implementing Regulation (EU) 2026/2865](https://eur-lex.europa.eu/eli/reg_impl/2026/2865/oj/eng), Article 1 and Annex (Annex I changes), adopted 21 December 2026, published 29 December 2026; Article 2 applies it from 1 January 2027.

Commission source: [CBAM legislation and guidance](https://taxation-customs.ec.europa.eu/carbon-border-adjustment-mechanism/cbam-legislation-and-guidance_en). The four EU files are copied byte-for-byte from the site data feed dated 30 December 2026. The release checklist records the exact source and checksums. For backward-compatible exact country lookups, the source retains two truncated workbook sheet names: `Korea, Republic of (South Korea` (Republic of Korea) and `North Korea (Democratic People’` (Democratic People's Republic of Korea). Pass those literal strings or use `countries()` to discover the keys; the labels are not changes to country names.

Unofficial compilation, not affiliated with or endorsed by the EU, provided as is. The Official Journal texts are binding: check values there before you rely on them.

## How to cite

Vedacta. *EU CBAM default values and benchmarks (JSON and CSV)*, version 1.2.0, 1 January 2027. https://cbam.vedacta.com/cbam-default-values. Version DOI: [10.5281/zenodo.25872254](https://doi.org/10.5281/zenodo.25872254).

For all versions, use the [concept DOI 10.5281/zenodo.23778086](https://doi.org/10.5281/zenodo.23778086), which links to the latest version. Cite the version DOI for the data you actually used. GitHub's "Cite this repository" button offers APA and BibTeX citations. Include the web page when citing the data.

## Licence

EU-owned data and the Vedacta compilation: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), commercial use included. UK public-sector data: [OGL v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/). Code: MIT, see [js/LICENSE-CODE](js/LICENSE-CODE), [python/LICENSE-CODE](python/LICENSE-CODE) and [mcp/LICENSE](mcp/LICENSE). Credit "CBAM Exporter Pack (cbam.vedacta.com), based on European Commission data © European Union". EU-owned content only: see [Commission Decision 2011/833/EU](https://eur-lex.europa.eu/eli/dec/2011/833/oj) and [Commission legal notice](https://commission.europa.eu/legal-notice_en). The separate Annex II country electricity grid emission factors in Regulation 2026/2865 are not included or licensed by this repository. They have an IEA non-commercial redistribution restriction. The Annex I goods' indirect embedded-emissions columns are not the separate Annex II country grid-factor table.

Maintained by [Vedacta](https://vedacta.com/). Found an error? Open an issue.

## Python package

Install the offline data package with `pip install cbam-default-values`. The package version follows the data release.
Install the JavaScript package with `npm install cbam-default-values`. The package version follows the data release. Pass the import year explicitly: `defaultValue("Türkiye", "25232900", 2027)` or `default_value("Türkiye", "25232900", 2027)`. Two-argument calls deliberately retain 2026; they do not use today's year.


## UK CBAM defaults (official, 2027–2028)

The two UK files, `uk-default-values.json` and `uk-default-values.csv`, cover 570 exact eight-digit CN codes with official descriptions and decimal values in tonnes of CO₂e per tonne of product. Source: HM Treasury, [The Carbon Border Adjustment Mechanism (Default Values) Force of Law Notice (Draft)](https://www.gov.uk/government/publications/carbon-border-adjustment-mechanism-force-of-law-notice-and-reference-document/the-carbon-border-adjustment-mechanism-default-values-force-of-law-notice-draft--4), first published 16 October 2026; page updated 18 December 2026. The notice has force of law from 1 January 2027; these values apply through 31 December 2028. The GOV.UK title retains its original “(Draft)” label as provenance, not current legal status. Country-specific values are due from 2029. The source status and value metadata match [cbam-pack PR 999](https://github.com/vedacta/cbam-pack/pull/999) at commit `64bf36ca1633de7092a89499b2815be84304b2d2`.

[`sources/uk-default-values.json`](sources/uk-default-values.json) is a byte-for-byte snapshot of the compact source JSON at that commit. The expanded dataset JSON preserves every compact field and adds official descriptions; the CSV contains the same 570 rows and status. There is no UK CSV or descriptions table in that compact source. The `/data/v1/` feed currently serves EU reference data, not these UK files; compare the UK data to the live UK's table after PR 999 goes live.

These files reproduce the published UK CBAM default-value notice. A row is not confirmation that its code is valid on the import date or that CBAM is due. Check the [UK Trade Tariff](https://www.gov.uk/trade-tariff) for the tax-point date and [HMRC’s CBAM scope rules](https://www.gov.uk/government/publications/check-which-goods-are-in-scope-of-carbon-border-adjustment-mechanism-cbam).

UK values already include a 10% mark-up except fertilisers, which have none. Never apply the EU mark-up to UK values. Unknown or ten-digit input returns no UK row; no prefix guessing or truncation. Contains public sector information licensed under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/). UK data and licensing are distinct from the EU data and attribution.

- npm: [EU calculator](https://cbam.vedacta.com/cbam-cost-calculator?ref=npm) · [UK default values](https://cbam.vedacta.com/uk-cbam-default-values?ref=npm)

- pypi: [EU calculator](https://cbam.vedacta.com/cbam-cost-calculator?ref=pypi) · [UK default values](https://cbam.vedacta.com/uk-cbam-default-values?ref=pypi)

- hf: [EU calculator](https://cbam.vedacta.com/cbam-cost-calculator?ref=hf) · [UK default values](https://cbam.vedacta.com/uk-cbam-default-values?ref=hf)
