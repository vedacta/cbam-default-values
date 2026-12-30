# EU CBAM default values

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.23778086.svg)](https://doi.org/10.5281/zenodo.23778086)

The EU's official CBAM default values as machine-readable JSON and CSV: direct, indirect and total embedded emissions (t CO2e per tonne of good) for the published CN/TARIC rows and countries in Annex I, plus "Other countries and territories" and Annex IV (precursors of unknown origin). 11,170 baseline rows and 11,369 rows from 2027, 121 countries. Also the Column A and B benchmarks with the CBAM factor for each year.

Files:

- [`default-values.json`](default-values.json): `tables` contains the 2026 baseline; from 2027 use the complete tables for Türkiye and Egypt in `tablesFrom2027` and `tables` for other origins. Each row identifies the CN/TARIC code, description, sector, direct, indirect, total and route; mark-ups remain separate.
- [`default-values.csv`](default-values.csv): 2026 imports only.
- [`default-values-2027.csv`](default-values-2027.csv): complete table for imports from 2027 (same columns as the baseline CSV).
- [`benchmarks.json`](benchmarks.json): Column A and B benchmarks per CN code and production route, with the CBAM factor for each year.

Look up a value with the mark-up already applied, per country or per CN code: **[CBAM default values on the CBAM Exporter Pack](https://cbam.vedacta.com/cbam-default-values)** (for example [India](https://cbam.vedacta.com/cbam-default-values/india), [China](https://cbam.vedacta.com/cbam-default-values/china), [Türkiye](https://cbam.vedacta.com/cbam-default-values/turkiye)). The same files are served for ERP systems at [cbam.vedacta.com/cbam-data-feed](https://cbam.vedacta.com/cbam-data-feed), which is updated first.

## Using the values

Choose the year of import, not the year of declaration. Use the 2026 baseline for goods imported in 2026 even when declared in 2027. For covered goods where the mark-up applies, multiply the total by 1 + the mark-up: 10% in 2026, 20% in 2027, 30% from 2028, 1% for fertilisers. Null is not zero. Use "Other countries and territories" only for covered goods lacking a country value; exact package lookups do not silently substitute. Annex IV applies only to precursors whose country of production is unknown and reports a single total. The origin and prior-release conditions are described in the feed's `howToUse` field.

Free allocation deducted per tonne = CBAM factor × Column B benchmark of the default value's route. To see what this costs per shipment, use the free [CBAM cost calculator](https://cbam.vedacta.com/cbam-cost-calculator).

## Source

- Default values: Implementing Regulation (EU) 2025/2621, Annex I and IV, as corrected by Implementing Regulation (EU) 2026/1740; Commission file "DV correcting act_final update_06.08.xlsx" (6 August 2026).
- Benchmarks: Implementing Regulation (EU) 2025/2620; Commission file "CBAM Benchmarks_20260206.xlsx".

- Amendment: [Implementing Regulation (EU) 2026/2865](https://eur-lex.europa.eu/eli/reg_impl/2026/2865/oj/eng), Article 1 and Annex (Annex I changes), adopted 21 December 2026, published 29 December 2026; Article 2 applies it from 1 January 2027.

Commission source: [CBAM legislation and guidance](https://taxation-customs.ec.europa.eu/carbon-border-adjustment-mechanism/cbam-legislation-and-guidance_en). The four EU files are copied byte-for-byte from the site data feed dated 30 December 2026. The release checklist records the exact source and checksums.

Unofficial compilation, not affiliated with or endorsed by the EU, provided as is. The Official Journal texts are binding: check values there before you rely on them.

## Licence

[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), commercial use included. Credit "CBAM Exporter Pack (cbam.vedacta.com), based on European Commission data © European Union". EU-owned content only: see [Commission Decision 2011/833/EU](https://eur-lex.europa.eu/eli/dec/2011/833/oj) and [Commission legal notice](https://commission.europa.eu/legal-notice_en). The separate Annex II country electricity grid emission factors in Regulation 2026/2865 are not included or licensed by this repository. They have an IEA non-commercial redistribution restriction. The Annex I goods' indirect embedded-emissions columns are not the separate Annex II country grid-factor table.

Maintained by [Vedacta](https://vedacta.com/). Found an error? Open an issue.

## Python package

Install the offline data package with `pip install cbam-default-values`. The package version follows the data release.
Install the JavaScript package with `npm install cbam-default-values`. The package version follows the data release. Pass the import year explicitly: `defaultValue("Türkiye", "25232900", 2027)` or `default_value("Türkiye", "25232900", 2027)`. Two-argument calls deliberately retain 2026; they do not use today's year.


## UK CBAM defaults (draft)

The two UK files, `uk-default-values.json` and `uk-default-values.csv`, cover 570 exact eight-digit CN codes with official descriptions and decimal values in tonnes of CO₂e per tonne of product. Source: HM Treasury, [The Carbon Border Adjustment Mechanism (Default Values) Force of Law Notice (Draft)](https://www.gov.uk/government/publications/carbon-border-adjustment-mechanism-force-of-law-notice-and-reference-document/the-carbon-border-adjustment-mechanism-default-values-force-of-law-notice-draft--4), first published 16 October 2026; page updated 18 December 2026. The draft specifies 1 January 2027 through 31 December 2028. This is not final law.

UK values already include a 10% mark-up except fertilisers, which have none. Never apply the EU mark-up to UK values. Unknown or ten-digit input returns no UK row; no prefix guessing or truncation. Contains public sector information licensed under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/). UK data and licensing are distinct from the EU data and attribution.

- npm: [EU calculator](https://cbam.vedacta.com/cbam-cost-calculator?ref=npm) · [UK default values](https://cbam.vedacta.com/uk-cbam-default-values?ref=npm)

- pypi: [EU calculator](https://cbam.vedacta.com/cbam-cost-calculator?ref=pypi) · [UK default values](https://cbam.vedacta.com/uk-cbam-default-values?ref=pypi)

- hf: [EU calculator](https://cbam.vedacta.com/cbam-cost-calculator?ref=hf) · [UK default values](https://cbam.vedacta.com/uk-cbam-default-values?ref=hf)
