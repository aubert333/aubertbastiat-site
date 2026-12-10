// Eleventy build for aubertbastiat.com
// - New pages live in src/ (Nunjucks templates + shared layout)
// - legacy/ holds only old image assets from the previous site
export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/static": "static" });
  eleventyConfig.addPassthroughCopy({ "legacy": "." }); // old image assets kept for any external links
  eleventyConfig.addPassthroughCopy({ "src/downloads": "downloads" });
  eleventyConfig.addPassthroughCopy({ "src/_redirects": "_redirects" });
  eleventyConfig.addPassthroughCopy({ "src/robots.txt": "robots.txt" });
  eleventyConfig.addFilter("year", () => new Date().getFullYear());
  // Turn on-page FAQs into FAQPage structured data so search engines can show them
  eleventyConfig.addTransform("faq-schema", function (html) {
    if (!this.page.outputPath || !this.page.outputPath.endsWith(".html") || !html.includes('class="faq"')) return html;
    const strip = (t) => t.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
    const items = [...html.matchAll(/<details[^>]*><summary>([\s\S]*?)<\/summary><div>([\s\S]*?)<\/div><\/details>/g)]
      .map((m) => ({ "@type": "Question", name: strip(m[1]), acceptedAnswer: { "@type": "Answer", text: strip(m[2]) } }));
    if (!items.length) return html;
    const ld = `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items })}</script>`;
    return html.replace("</head>", ld + "</head>");
  });
  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    templateFormats: ["njk", "md", "html"],
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
  };
}
