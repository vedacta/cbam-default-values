export interface DefaultValueRow {
  cn: string;
  description: string;
  sector: string;
  direct: number | null;
  indirect: number | null;
  total: number | null;
  route: string | null;
}

export interface DefaultValuesData {
  source: string;
  updated: string;
  note: string;
  howToUse: string;
  markups: Record<string, number>;
  units: string;
  tables: Record<string, DefaultValueRow[]>;
}

export function load(): DefaultValuesData;
export function benchmarks(): unknown;
export function countries(): string[];
export function defaultValue(country: string, cn: string): DefaultValueRow | null;
export const SOURCE: string;
export const NOTE: string;

export interface UkDefaultValueRow {
  cn: string;
  description: string;
  /** Exact source decimal, in t CO2e per tonne, with UK mark-up already included where applicable. */
  value: string;
  sector: string;
  status: "draft" | "final";
  source: string;
  url: string;
  published: string;
  updated: string;
  from: string;
  to: string;
}
export function ukDefaultValue(cn: string): UkDefaultValueRow | null;
