module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("assets");

  eleventyConfig.addCollection("decisions", function (collectionApi) {
    return collectionApi.getFilteredByGlob("content/decisions/*.md").sort((a, b) => {
      return (a.data.number || 0) - (b.data.number || 0);
    });
  });

  eleventyConfig.addCollection("notes", function (collectionApi) {
    return collectionApi.getFilteredByGlob("content/notes/*.md").sort((a, b) => {
      return new Date(b.data.date) - new Date(a.data.date);
    });
  });

  eleventyConfig.addCollection("backlog", function (collectionApi) {
    return collectionApi.getFilteredByGlob("content/backlog/*.md").sort((a, b) => {
      const order = { high: 0, medium: 1, low: 2 };
      return (order[a.data.priority] ?? 3) - (order[b.data.priority] ?? 3);
    });
  });

  eleventyConfig.addCollection("tasks", function (collectionApi) {
    return collectionApi.getFilteredByGlob("content/tasks/*.md").sort((a, b) => {
      const order = { high: 0, medium: 1, low: 2 };
      return (order[a.data.priority] ?? 3) - (order[b.data.priority] ?? 3);
    });
  });

  return {
    dir: {
      input: ".",
      includes: "_includes",
      output: "_site",
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
};
