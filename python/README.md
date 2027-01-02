# cbam-default-values

A small Python package containing the EU CBAM default values and benchmarks as offline JSON and CSV data. It provides exact lookups by country and CN code.

## Install

```bash
pip install cbam-default-values
```

## Use

```python
import cbam_default_values as cbam
row = cbam.default_value("Albania", "2523 29 00")
print(row["total"] if row else None)
print(cbam.countries())
data = cbam.load()
benchmarks = cbam.benchmarks()
```

Pass the import year explicitly (2026–2034). Two-argument lookups retain the 2026 baseline; they do not use today's year. For 2027 or later the complete replacement tables for Türkiye and Egypt are used. The 2027 CSV is `default-values-2027.csv`. The separate Annex II IEA country grid emission factors are not included.

## Legal notes

> Unofficial compilation of the European Commission's published data; the Official Journal texts are binding. EU data reused under Commission Decision 2011/833/EU. Not affiliated with the EU.

EU-owned data and the Vedacta compilation: CC BY 4.0. UK public-sector data: OGL v3.0. Attribution: "CBAM Exporter Pack (cbam.vedacta.com), based on European Commission data © European Union". Code is MIT licensed; see [LICENSE-CODE](LICENSE-CODE) and the repository [LICENSE](../LICENSE) for the data license.

Not affiliated with the EU.

## Links

- [Dataset DOI](https://doi.org/10.5281/zenodo.23778086)
- [GitHub repository](https://github.com/vedacta/cbam-default-values)
- [Live data feed](https://cbam.vedacta.com/cbam-data-feed)


## UK CBAM defaults (official, 2027–2028)

The two UK files, `uk-default-values.json` and `uk-default-values.csv`, cover 570 exact eight-digit CN codes with official descriptions and decimal values in tonnes of CO₂e per tonne of product. Source: HM Treasury, [The Carbon Border Adjustment Mechanism (Default Values) Force of Law Notice (Draft)](https://www.gov.uk/government/publications/carbon-border-adjustment-mechanism-force-of-law-notice-and-reference-document/the-carbon-border-adjustment-mechanism-default-values-force-of-law-notice-draft--4), first published 16 October 2026; page updated 18 December 2026. The notice has force of law from 1 January 2027; these values apply through 31 December 2028. The GOV.UK title retains its original “(Draft)” label as provenance, not current legal status. Country-specific values are due from 2029. The source status and value metadata match [cbam-pack PR 999](https://github.com/vedacta/cbam-pack/pull/999) at commit `64bf36ca1633de7092a89499b2815be84304b2d2`.

These files reproduce the published UK CBAM default-value notice. A row is not confirmation that its code is valid on the import date or that CBAM is due. Check the [UK Trade Tariff](https://www.gov.uk/trade-tariff) for the tax-point date and [HMRC’s CBAM scope rules](https://www.gov.uk/government/publications/check-which-goods-are-in-scope-of-carbon-border-adjustment-mechanism-cbam).

UK values already include a 10% mark-up except fertilisers, which have none. Never apply the EU mark-up to UK values. Unknown or ten-digit input returns no UK row; no prefix guessing or truncation. Contains public sector information licensed under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/). UK data and licensing are distinct from the EU data and attribution.

`uk_default_value("76011010")` returns the official row with the exact decimal string `"2.058"`.

- pypi: [EU calculator](https://cbam.vedacta.com/cbam-cost-calculator?ref=pypi) · [UK default values](https://cbam.vedacta.com/uk-cbam-default-values?ref=pypi)
