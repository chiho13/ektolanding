import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { createServer, preview } from "vite";
import { floatingCaptionsArticles } from "../src/content/floating-captions.js";
import { escapeHtml } from "../src/i18n/seo.js";
import { liveLinkGuide } from "../src/content/live-link-guide.js";
import { lectureGuides } from "../src/content/lecture-guides.js"
import { sermonArticles } from "../src/content/sermon-translation.js";

const root = fileURLToPath(new URL("..", import.meta.url));
const articles = [
  ...lectureGuides.map(article => ({ ...article, intro: article.copy.intro, entry: "/src/lecture-guide.jsx" })),
  ...sermonArticles.map(article => ({ ...article, intro: article.copy.intro, entry: "/src/sermon-translation.jsx" })),
  ...floatingCaptionsArticles.map(article => ({ ...article, intro: article.copy.intro, entry: "/src/floating-captions.jsx" })),
  { ...liveLinkGuide, intro: liveLinkGuide.intro[0], entry: "/src/live-link-guide.jsx" },
];

for (const mode of ["development", "preview"]) {
  test(`${mode} opens localised articles and the Live Link guide without a trailing slash`, {
    skip: mode === "preview" && !existsSync(new URL("../dist/index.html", import.meta.url)) && "Run npm run build first",
  }, async t => {
    const options = { root, logLevel: "silent", server: { host: "127.0.0.1", port: 0 }, preview: { host: "127.0.0.1", port: 0 } };
    const server = mode === "development" ? await createServer(options) : await preview(options);
    t.after(() => server.close());
    if (mode === "development") await server.listen();
    const base = `http://127.0.0.1:${server.httpServer.address().port}`;

    for (const article of articles) {
      const query = "?utm_source=article-test&return=%2Fpricing%3Fplan%3Dyearly";
      const source = `${base}${article.href.slice(0, -1)}${query}`;
      for (const method of ["GET", "HEAD"]) {
        const redirect = await fetch(source, { method, redirect: "manual" });
        assert.equal(redirect.status, 308, `${article.locale.code}: ${method} needs a canonical redirect`);
        assert.equal(redirect.headers.get("location"), article.href + query);
        assert.equal(await redirect.text(), "");
      }

      const response = await fetch(source);
      assert.equal(response.status, 200);
      assert.equal(response.url, base + article.href + query);
      const html = await response.text();
      assert.ok(html.includes(`<title>${escapeHtml(article.title)} | ekto</title>`), `${article.locale.code}: wrong page`);
      if (mode === "preview") {
        assert.ok(html.includes(`<h1`));
        assert.ok(html.includes(escapeHtml(article.intro)));
      } else {
        assert.ok(html.includes(`src="${article.entry}"`));
      }

      const canonical = await fetch(base + article.href, { redirect: "manual" });
      assert.equal(canonical.status, 200, `${article.locale.code}: canonical URL must not redirect`);
      await canonical.text();
    }

    for (const path of ["/", "/live/TEST123", "/favicon.svg", "/not-an-article"]) {
      const response = await fetch(base + path, { redirect: "manual" });
      assert.notEqual(response.status, 308, `${path}: unrelated routes must not redirect`);
      await response.text();
    }
  });
}
