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
