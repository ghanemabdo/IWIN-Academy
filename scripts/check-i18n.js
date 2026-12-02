// Fails (exit 1) when the language dictionaries don't have identical key sets.
import { readdirSync, readFileSync } from "node:fs";

const dir = new URL("../src/_data/i18n/", import.meta.url);
const flat = (o, p = "") =>
  Object.entries(o).flatMap(([k, v]) =>
    v && typeof v === "object" && !Array.isArray(v) ? flat(v, `${p}${k}.`) : [`${p}${k}`]);

const dicts = Object.fromEntries(
  readdirSync(dir).filter((f) => f.endsWith(".json"))
    .map((f) => [f.slice(0, -5), new Set(flat(JSON.parse(readFileSync(new URL(f, dir)))))]));

const all = new Set(Object.values(dicts).flatMap((s) => [...s]));
let missing = 0;
for (const [lang, keys] of Object.entries(dicts))
  for (const k of all) if (!keys.has(k)) { console.error(`${lang}: missing "${k}"`); missing++; }

if (missing) process.exit(1);
console.log(`i18n OK: ${all.size} keys × ${Object.keys(dicts).length} languages`);
