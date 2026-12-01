import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { liveLinkGuide as guide } from "../src/content/live-link-guide.js";
import { SITE_URL } from "../src/i18n/locales.js";
import { escapeHtml } from "../src/i18n/seo.js";

test("the Live Link guide is readable without JavaScript, discoverable and has matching metadata", {
  skip: !existsSync("dist/index.html") && "Run npm run build first",
}, () => {
  const html = readFileSync(`dist${guide.href}index.html`, "utf8");
  const [head, body] = html.split("<body>");
  assert.equal([...head.matchAll(/rel="canonical"/g)].length, 1);
  assert.ok(head.includes(`rel="canonical" href="${SITE_URL}${guide.href}"`));
  assert.ok(head.includes(`<title>${escapeHtml(guide.title)} | ekto</title>`));
  assert.ok(head.includes(`property="og:image" content="${SITE_URL}${guide.image}"`));
  assert.doesNotMatch(html, /name="live-link-guide-seo"|name="robots" content="noindex/);
  assert.doesNotMatch(body, /<div id="root"><\/div>/);
  assert.equal([...body.matchAll(/<h1\b/g)].length, 1);
  for (const text of [...guide.intro, ...guide.requirements.flat(), ...guide.steps.flat(), guide.guestView, ...guide.uses.flatMap(({ title, paragraphs }) => [title, ...paragraphs]), ...guide.limits, ...guide.faqs.flat()]) {
    assert.ok(body.includes(escapeHtml(text)), `Missing readable content: ${text}`);
  }
  const structured = [...head.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(([, json]) => JSON.parse(json));
  const article = structured.find(value => value["@type"] === "Article");
  assert.equal(article.mainEntityOfPage, SITE_URL + guide.href);
  assert.equal(article.image, SITE_URL + guide.image);
  assert.equal(article.datePublished, guide.date);
  assert.deepEqual(structured.find(value => value["@type"] === "FAQPage").mainEntity.map(value => [value.name, value.acceptedAnswer.text]), guide.faqs);
  const image = readFileSync(`dist${guide.image}`);
  assert.equal(image.toString("ascii", 0, 4), "RIFF");
  assert.equal(image.toString("ascii", 8, 12), "WEBP");
  assert.ok(image.length < 400_000);
  assert.ok(body.includes(guide.photo.source) && body.includes(guide.photo.profile));
  for (const [, href] of body.matchAll(/<a\b[^>]*\bhref="(\/[^"#?]*)"/g)) assert.ok(existsSync(`dist${href}index.html`), `Broken article link: ${href}`);
  for (const [, asset] of html.matchAll(/(?:src|href)="(\/(?:assets|images)\/[^"?]+)"/g)) assert.ok(existsSync(`dist${asset}`), `Missing asset: ${asset}`);
  for (const file of ["dist/index.html", "dist/blog/index.html", "dist/for-event-organizers/index.html", "dist/blog/live-translation-for-business-conferences/index.html", "dist/blog/live-captions-for-deaf-hard-of-hearing-events/index.html"]) {
    assert.ok(readFileSync(file, "utf8").includes(`href="${guide.href}"`), `${file}: missing discovery link`);
  }
  assert.ok(readFileSync("dist/sitemap.xml", "utf8").includes(`<loc>${SITE_URL}${guide.href}</loc>`));
  assert.ok(readFileSync("dist/llms.txt", "utf8").includes(SITE_URL + guide.href));
});
