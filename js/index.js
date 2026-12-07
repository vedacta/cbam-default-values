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

export function defaultValue(country, cn) {
  const code = cn.replaceAll(" ", "");
  if (!/^[0-9]+$/.test(code)) throw new TypeError("CN code may contain digits and spaces only");
  const tables = load().tables;
  if (!Object.hasOwn(tables, country)) return null; // own keys only: "constructor" or "__proto__" are not countries
  return tables[country].find((row) => row.cn === code) ?? null;
}


// shortcut: SOURCE and NOTE parse the 2.3 MB JSON at import, as the Python package does; make them lazy if a benchmarks-only user asks
export const SOURCE = load().source;
export const NOTE = load().note;
