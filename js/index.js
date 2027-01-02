import { readFileSync } from "node:fs";

let defaultValues;
let benchmarkValues;
export function load() {
  if (!defaultValues) {
    defaultValues = JSON.parse(readFileSync(new URL("./data/default-values.json", import.meta.url), "utf8"));
  }
  return defaultValues;
}

export function benchmarks() {
  benchmarkValues ??= JSON.parse(readFileSync(new URL("./data/benchmarks.json", import.meta.url), "utf8"));
  return benchmarkValues;
}

export function countries() {
  return Object.keys(load().tables).sort();
}

// The optional year is the import year; two arguments retain the 2026 baseline.
export function defaultValue(country, cn, year = 2026) {
  if (!Number.isInteger(year) || year < 2026 || year > 2034) throw new RangeError("Import year must be an integer from 2026 to 2034");
  const code = cn.replaceAll(" ", "");
  if (!/^[0-9]+$/.test(code)) throw new TypeError("CN code may contain digits and spaces only");
  const tables = load().tables;
  if (!Object.hasOwn(tables, country)) return null; // own keys only: "constructor" or "__proto__" are not countries
  const amended = load().tablesFrom2027;
  const rows = year >= 2027 && Object.hasOwn(amended, country) ? amended[country] : tables[country];
  return rows.find((row) => row.cn === code) ?? null;
}


// shortcut: SOURCE and NOTE parse the 2.3 MB JSON at import, as the Python package does; make them lazy if a benchmarks-only user asks
export const SOURCE = load().source;
export const NOTE = load().note;

let ukData;
export function ukDefaultValue(cn) {
  if (typeof cn !== "string") return null;
  const code = cn.replaceAll(" ", "");
  if (!/^[0-9]{8}$/.test(code)) return null;
  ukData ??= JSON.parse(readFileSync(new URL("./data/uk-default-values.json", import.meta.url), "utf8"));
  if (!Object.hasOwn(ukData.values, code)) return null;
  const [value, sector] = ukData.values[code];
  const {status, source, url, published, updated, from, to} = ukData;
  return {cn:code, description:ukData.descriptions[code], value, sector, status, source, url, published, updated, from, to};
}
