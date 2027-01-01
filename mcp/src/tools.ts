import { createRequire } from "node:module";
import iso from "i18n-iso-countries";
import { benchmarks, defaultValue, load, ukDefaultValue } from "cbam-default-values";

const require = createRequire(import.meta.url);
const eu = load();
type BenchmarkRow = { cn: string; description: string; columnA: number | null; columnB: number | null; routeA: string | null; routeB: string | null };
const bm = benchmarks() as { source: string; units: string; rows: BenchmarkRow[] };
const uk = require("cbam-default-values/data/uk-default-values.json") as { source: string; url: string; updated: string; published: string; status: string; values: Record<string, unknown>; descriptions: Record<string, string> };
const ukRows = Object.keys(uk.values).map(cn => ({ cn, description: uk.descriptions[cn] }));
const links = {
  eu: "https://cbam.vedacta.com/cbam-cost-calculator?ref=mcp",
  uk: "https://cbam.vedacta.com/uk-cbam-default-values?ref=mcp",
};
const euSource = { source: eu.source, date: eu.updated, dateKind: "dataset checked", officialUrl: "https://eur-lex.europa.eu/eli/reg_impl/2026/1740/oj" };
export const ukScope = "A row is not confirmation that its code is valid on the import date or that CBAM is due. Check the UK Trade Tariff for the tax-point date and HMRC’s CBAM scope rules.";
const exemptOrigins = new Set(["CH","IS","LI","NO"]);
const unionOrigins = new Set("AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE".split(" "));
const ukSource = { source: uk.source, date: uk.updated, firstPublished: uk.published, officialUrl: uk.url, status: uk.status };
const bmSource = { source: bm.source, date: "2026-02-06", dateKind: "Commission workbook", officialUrl: "https://eur-lex.europa.eu/eli/reg_impl/2025/2620/oj" };
const aliases: Readonly<Record<string,string>> = {
  BA:"Bosnia and Herzegovina", MM:"Myanmar", TT:"Trinidad and Tobago", BN:"Brunei", BO:"Bolivia", CG:"Congo", CD:"Congo, Democratic Republic of",
  CI:"Ivory Coast", CZ:"Czechia", HK:"Hong Kong", IR:"Iran, Islamic Republic of",
  KR:"Korea, Republic of (South Korea", KP:"North Korea (Democratic People’",
  LA:"Laos", MD:"Moldova, Republic of", NC:"New Caledonia and dependencies",
  RU:"Russian Federation", SY:"Syria", TW:"Taiwan", TZ:"Tanzania, United Republic of",
  TR:"Türkiye", GB:"United Kingdom", US:"United States", VE:"Venezuela", VN:"Viet Nam"
};
const names = new Intl.DisplayNames("en", { type:"region", style:"long", fallback:"none" });
const codes = Object.keys(iso.getAlpha2Codes()).filter(code => code !== "XK").sort();
const tables = new Map<string, string>();
for (const code of codes) {
  const name = aliases[code] ?? names.of(code);
  if (name && Object.hasOwn(eu.tables, name)) tables.set(code, name);
}
// Do not silently lose a represented geography if the dataset or ICU changes.
const otherCountries = "Other countries and territories";
const special = new Set([otherCountries,"Unknown origin (Annex IV, precursors only)"]);
const mapped = new Set(tables.values());
if (Object.keys(eu.tables).some(n => !special.has(n) && !mapped.has(n))) throw new Error("Unmapped EU dataset table");

export type ToolName = "eu_default_value" | "uk_default_value" | "list_countries" | "search_cn" | "eu_benchmark";
type Source = typeof euSource | typeof ukSource | typeof bmSource;
function response(value: object, sources: Source[], ukLink = false, isError = false) {
  const data = {...value, sources, disclaimer:"Default values only; not legal or customs advice", calculator:links.eu, ...(ukLink?{ukDefaults:links.uk}:{})};
  return { content:[{type:"text" as const,text:JSON.stringify(data)}], structuredContent:data, ...(isError?{isError:true}:{}) };
}
const notListed = { status:"not listed" };
// The tables mix 4-, 6-, 8- and 10-digit rows. A code that misses its row is pointed to the rows it belongs with, never given their value.
function missing(cn: string, rows: Iterable<{cn: string; description?: string}>, none = "") {
  const relatedRows = [...new Map([...rows].filter(r => cn.startsWith(r.cn) || r.cn.startsWith(cn)).map(r => [r.cn, {cn: r.cn, description: r.description ?? ""}])).values()].slice(0, 50);
  return relatedRows.length
    ? {...notListed, message: `The table has no row for exactly CN ${cn}, but it has the related rows below. A longer code belongs to the shorter row that starts it. Check the description, then ask again with that row's code.`, relatedRows}
    : {...notListed, ...(none ? {message: none} : {})};
}
const exactCode = (v: unknown): v is string => typeof v === "string" && /^[0-9]{4,10}$/.test(v);
const revised = (eu as typeof eu & {tablesFrom2027?: typeof eu.tables}).tablesFrom2027;
const searchRows = new Map<string,string>();
for (const rows of [...Object.values(eu.tables), ...Object.values(revised ?? {})]) for (const {cn,description} of rows) {
  if (description && !searchRows.has(cn)) searchRows.set(cn,description);
}
const searchIndex = [...searchRows].sort(([a],[b])=>a.localeCompare(b)).map(([cn,description])=>({cn,description}));
export function runTool(tool: ToolName, input: Record<string,unknown>) {
  const amendedSource = {...euSource, scope:"Türkiye and Egypt only, from import year 2027", officialUrl:"https://eur-lex.europa.eu/eli/reg_impl/2026/2865/oj/eng"};
  const meta = tool==="uk_default_value"?[ukSource]:tool==="eu_benchmark"?[bmSource]:[euSource, ...(revised && (tool!=="eu_default_value" || Number(input.year)>=2027) ? [amendedSource] : [])];
  const isUk = tool==="uk_default_value";
  const out = (value:object) => response(value,meta,isUk);
  const bad = (message:string) => response({status:"invalid input",message},meta,isUk,true);
  if (tool==="list_countries") return out({countries:[...tables].map(([code,name])=>({code,name}))});
  if (tool==="search_cn") {
    if(typeof input.text!=="string" || !input.text.trim() || input.text.length>120) return bad("Enter between 1 and 120 characters of description text.");
    const term=input.text.trim().toLowerCase();
    const rows=searchIndex.filter(r=>r.description.toLowerCase().includes(term)).slice(0,20);
    return out(rows.length?{results:rows}:notListed);
  }
  const {cn}=input;
  if(!exactCode(cn)) return bad("CN code must contain 4 to 10 ASCII digits only.");
  if(isUk) {
    const row=ukDefaultValue(cn);
    return out({scope:ukScope,...(row?{...row,units:"t CO2e per tonne",markupAlreadyIncluded:row.sector!=="fertilisers"}:missing(cn,ukRows))});
  }
  if(tool==="eu_benchmark"){
    const rows=bm.rows.filter(r=>r.cn===cn);
    return out(rows.length?{rows,units:bm.units}:missing(cn,bm.rows));
  }
  const {country}=input;
  if(typeof country!=="string" || (country!==otherCountries && (!/^[A-Z]{2}$/.test(country) || !codes.includes(country)))) return bad(`Use an uppercase assigned ISO 3166-1 alpha-2 code or "${otherCountries}".`);
  const year=input.year === undefined ? 2026 : input.year;
  if(typeof year!=="number" || !Number.isSafeInteger(year) || year<2026 || year>2034) return bad("Year must be an integer from 2026 to 2034.");
  if (exemptOrigins.has(country)) return out({...notListed,message:`Goods genuinely originating in ${country} are outside the CBAM charge. Transit does not establish origin. Check each precursor separately.`});
  const name=country===otherCountries?otherCountries:tables.get(country);
  if (year >= 2027 && (name === "Türkiye" || name === "Egypt") && !revised?.[name])
    return bad("The installed data package lacks the 2027 amendment for this country; update the data package before using 2027 defaults.");
  const selected = name && year >= 2027 && revised?.[name] ? revised[name] : name ? eu.tables[name] : undefined;
  const row=name ? defaultValue(name,cn,year) : null;
  if(!row) {
    const none=`No value is listed for CN ${cn} in ${country}.`;
    const fallback = country !== otherCountries && country !== "GI" && !unionOrigins.has(country) &&
      eu.tables[otherCountries]?.some(r => r.cn === cn && (r.total ?? r.direct) !== null);
    return out(missing(cn,selected??[],fallback ? `${none} Only for goods covered on the import date, after checking the code and origin, use 'Other countries and territories' if no country value applies.` : none));
  }
  const markup=row.sector.toLowerCase()==="fertilisers"?eu.markups.fertilisers:eu.markups[year>=2028?"2028 onwards":String(year)];
  const base=row.total ?? row.direct;
  const valueWithMarkup = base===null?null:Number((base*(1+markup)).toFixed(9));
  return out({...row,country,year,markup,base,baseKind:row.total!==null?"total":row.direct!==null?"direct":null,valueWithMarkup,units:eu.units});
}
