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

Unofficial compilation of the European Commission's published data; the Official Journal texts are binding. EU data reused under Commission Decision 2011/833/EU. Not affiliated with the EU.

Data and text are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Attribution: CBAM Exporter Pack (cbam.vedacta.com), based on European Commission data © European Union.

Not affiliated with the EU.

- DOI: https://doi.org/10.5281/zenodo.23778086
- GitHub: https://github.com/vedacta/cbam-default-values
- Data feed: https://cbam.vedacta.com/cbam-data-feed
