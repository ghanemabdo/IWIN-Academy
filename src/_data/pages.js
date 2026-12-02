// Pagination lists: one entry per language × category and per language × sub-activity.
import { readFileSync } from "node:fs";
import site from "./site.js";

const cats = JSON.parse(readFileSync(new URL("./activities.json", import.meta.url), "utf8"));

export default {
  categories: site.languages.flatMap((l) => cats.map((cat) => ({ ...l, cat }))),
  activities: site.languages.flatMap((l) => cats.flatMap((cat) => cat.activities.map((act) => ({ ...l, cat, act })))),
};
