export default {
  layout: "base.njk",
  pagination: { size: 1, alias: "p" },
  eleventyComputed: {
    lang: (d) => d.p?.lang,
    dir: (d) => d.p?.dir,
  },
};
