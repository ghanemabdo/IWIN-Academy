import { readFileSync } from "node:fs";

const LANGS = ["en", "fr", "ar"];
let dict = {};
const loadDicts = () => {
  dict = Object.fromEntries(LANGS.map((l) => [l, JSON.parse(readFileSync(`src/_data/i18n/${l}.json`, "utf8"))]));
};
const lookup = (obj, path) => path.split(".").reduce((o, k) => o?.[k], obj);

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/css": "css", "src/js": "js", "src/img": "img", "src/_redirects": "_redirects" });

  loadDicts();
  eleventyConfig.on("eleventy.before", loadDicts); // pick up dictionary edits on --serve

  // {{ "nav.home" | t }}  or  {{ "categories" | t(cat.slug, "title") }}
  // Language comes from the page's `lang` data; falls back to English, then to the key itself.
  eleventyConfig.addFilter("t", function (key, ...parts) {
    const path = [key, ...parts].join(".");
    const lang = this.ctx?.lang || "en";
    return lookup(dict[lang], path) ?? lookup(dict.en, path) ?? path;
  });

  // "/fr/about/" -> "/about/"  (used by the language switcher and hreflang)
  eleventyConfig.addFilter("unlang", (url) => url.replace(/^\/[a-z]{2}\//, "/"));
}

export const config = {
  dir: { input: "src", output: "_site" },
  htmlTemplateEngine: "njk",
  markdownTemplateEngine: "njk",
};
