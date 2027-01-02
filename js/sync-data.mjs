import { copyFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");
const dataDir = resolve(here, "data");
await mkdir(dataDir, { recursive: true });
for (const name of ["default-values.json", "default-values.csv", "default-values-2027.csv", "benchmarks.json", "uk-default-values.json", "uk-default-values.csv"]) {
  await copyFile(resolve(root, name), resolve(dataDir, name));
}
await copyFile(resolve(root, "LICENSE"), resolve(here, "LICENSE-DATA"));
