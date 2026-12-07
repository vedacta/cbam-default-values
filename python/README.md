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

## Legal notes

> Unofficial compilation of the European Commission's published data; the Official Journal texts are binding. EU data reused under Commission Decision 2011/833/EU. Not affiliated with the EU.

Data: CC BY 4.0. Attribution: "CBAM Exporter Pack (cbam.vedacta.com), based on European Commission data © European Union". Code is MIT licensed; see [LICENSE-CODE](LICENSE-CODE) and the repository [LICENSE](../LICENSE) for the data license.

Not affiliated with the EU.

## Links

- [Dataset DOI](https://doi.org/10.5281/zenodo.23778086)
- [GitHub repository](https://github.com/vedacta/cbam-default-values)
- [Live data feed](https://cbam.vedacta.com/cbam-data-feed)
