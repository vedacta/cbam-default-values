# cbam-default-values

An offline JavaScript data package containing CBAM default values and benchmarks. It provides exact country and CN code lookups; values are distributed as data files and no network access is needed.

Install with `npm install cbam-default-values`.

```js
import { defaultValue, countries, load, benchmarks, SOURCE, NOTE } from "cbam-default-values";
const row = defaultValue("Albania", "25232900");
console.log(row?.total);
console.log(countries());
console.log(load().updated, benchmarks(), SOURCE, NOTE);
```

Pass the import year explicitly (2026–2034). Two-argument lookups retain the 2026 baseline; they do not use today's year. For 2027 or later the complete replacement tables for Türkiye and Egypt are used. The 2027 CSV is `default-values-2027.csv`. The separate Annex II IEA country grid emission factors are not included.

Unofficial compilation of the European Commission's published data; the Official Journal texts are binding. EU data reused under Commission Decision 2011/833/EU. Not affiliated with the EU.

EU-owned data and the Vedacta compilation are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). UK public-sector data is under OGL v3.0; code is MIT (see LICENSE-DATA and LICENSE-CODE). Attribution: CBAM Exporter Pack (cbam.vedacta.com), based on European Commission data © European Union.


- DOI: https://doi.org/10.5281/zenodo.23778086
- GitHub: https://github.com/vedacta/cbam-default-values
- Data feed: https://cbam.vedacta.com/cbam-data-feed


## UK CBAM defaults (official, 2027–2028)

The two UK files, `uk-default-values.json` and `uk-default-values.csv`, cover 570 exact eight-digit CN codes with official descriptions and decimal values in tonnes of CO₂e per tonne of product. Source: HM Treasury, [The Carbon Border Adjustment Mechanism (Default Values) Force of Law Notice (Draft)](https://www.gov.uk/government/publications/carbon-border-adjustment-mechanism-force-of-law-notice-and-reference-document/the-carbon-border-adjustment-mechanism-default-values-force-of-law-notice-draft--4), first published 16 October 2026; page updated 18 December 2026. The notice has force of law from 1 January 2027; these values apply through 31 December 2028. The GOV.UK title retains its original “(Draft)” label as provenance, not current legal status. Country-specific values are due from 2029. The source status and value metadata match [cbam-pack PR 999](https://github.com/vedacta/cbam-pack/pull/999) at commit `64bf36ca1633de7092a89499b2815be84304b2d2`.

These files reproduce the published UK CBAM default-value notice. A row is not confirmation that its code is valid on the import date or that CBAM is due. Check the [UK Trade Tariff](https://www.gov.uk/trade-tariff) for the tax-point date and [HMRC’s CBAM scope rules](https://www.gov.uk/government/publications/check-which-goods-are-in-scope-of-carbon-border-adjustment-mechanism-cbam).

UK values already include a 10% mark-up except fertilisers, which have none. Never apply the EU mark-up to UK values. Unknown or ten-digit input returns no UK row; no prefix guessing or truncation. Contains public sector information licensed under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/). UK data and licensing are distinct from the EU data and attribution.

`ukDefaultValue("76011010")` returns the official row with the exact decimal string `"2.058"`.

- npm: [EU calculator](https://cbam.vedacta.com/cbam-cost-calculator?ref=npm) · [UK default values](https://cbam.vedacta.com/uk-cbam-default-values?ref=npm)
