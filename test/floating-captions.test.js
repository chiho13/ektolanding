import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { locales, SITE_URL } from "../src/i18n/locales.js";
import { floatingCaptionsArticles, floatingCaptionsCopy, validateFloatingCaptionsCopy } from "../src/content/floating-captions.js";
import { escapeHtml } from "../src/i18n/seo.js";

const built = existsSync("dist/index.html");
const decode = text => text.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");

test("floating-caption articles cover all website languages without missing or fallback copy", () => {
  validateFloatingCaptionsCopy();
  assert.deepEqual(floatingCaptionsArticles.map(({ locale }) => locale.code), locales.map(({ code }) => code));
  assert.equal(new Set(floatingCaptionsArticles.map(({ href }) => href)).size, locales.length);
  for (const article of floatingCaptionsArticles) {
    assert.ok(existsSync(`.${article.href}index.html`));
    assert.equal(article.href, `${article.locale.path}floating-translated-captions-iphone/`);
    if (article.locale.code !== "en") {
      assert.notEqual(article.title, floatingCaptionsCopy.en.title);
      assert.notEqual(article.copy.intro, floatingCaptionsCopy.en.intro);
      assert.notEqual(article.faqs[0][1], floatingCaptionsCopy.en.faqs[0][1]);
    }
  }
  for (const mutate of [
    copy => { delete copy.fr; },
    copy => { delete copy.ko.stepsTitle; },
    copy => { copy.fi.steps.pop(); },
    copy => { copy.vi.faqs[0][1] = " "; },
  ]) {
    const copy = structuredClone(floatingCaptionsCopy);
    mutate(copy);
    assert.throws(() => validateFloatingCaptionsCopy(copy), /[Tt]ranslation|locales/);
  }
});

test("each built article has readable translated content, reciprocal metadata, matching FAQ and working links", { skip: !built && "Run npm run build first" }, () => {
  const sitemap = readFileSync("dist/sitemap.xml", "utf8");
  for (const article of floatingCaptionsArticles) {
    const html = readFileSync(`dist${article.href}index.html`, "utf8");
    const [head, body] = html.split("<body>");
    assert.ok(head.includes(`<html lang="${article.locale.lang}">`));
    assert.ok(head.includes(`<title>${escapeHtml(article.title)} | ekto</title>`));
    assert.equal([...head.matchAll(/rel="canonical"/g)].length, 1);
    assert.ok(head.includes(`rel="canonical" href="${SITE_URL}${article.href}"`));
    assert.equal([...head.matchAll(/hreflang=/g)].length, locales.length + 1);
    assert.ok(head.includes(`hreflang="x-default" href="${SITE_URL}/floating-translated-captions-iphone/"`));
    assert.doesNotMatch(html, /name="floating-captions-seo"/);
    const data = [...head.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(([, json]) => JSON.parse(json));
    const metadata = data.find(item => item["@type"] === "Article");
    assert.equal(metadata.inLanguage, article.locale.lang);
    assert.equal(metadata.mainEntityOfPage, SITE_URL + article.href);
    assert.equal(metadata.datePublished, article.date);
    const faq = data.find(item => item["@type"] === "FAQPage");
    assert.deepEqual(faq.mainEntity.map(item => [item.name, item.acceptedAnswer.text]), article.faqs);
    assert.equal([...body.matchAll(/<h1\b/g)].length, 1);
    assert.doesNotMatch(body, /<div id="root"><\/div>/);
    const visible = decode(body);
    for (const text of [article.title, article.copy.intro, ...article.copy.workflows.flat(), ...article.copy.steps.flat(), ...article.copy.uses.flat(), ...article.copy.limits, ...article.faqs.flat()]) {
      assert.ok(visible.includes(text), `${article.locale.code}: missing article content: ${text}`);
    }
    for (const other of floatingCaptionsArticles) {
      assert.ok(head.includes(`hreflang="${other.locale.lang}" href="${SITE_URL}${other.href}"`));
      if (other !== article) assert.ok(body.includes(`href="${other.href}"`));
    }
    for (const [, href] of body.matchAll(/<a\b[^>]*\bhref="(\/[^"#?]*)"/g)) {
      assert.ok(existsSync(`dist${href}index.html`), `Broken article link: ${href}`);
    }
    for (const [, asset] of html.matchAll(/(?:src|href)="(\/assets\/[^"?]+)"/g)) assert.ok(existsSync(`dist${asset}`));
    const home = readFileSync(`dist${article.locale.path}index.html`, "utf8");
    assert.ok(home.includes(`href="${article.href}"`), `Homepage must link to ${article.href}`);
    assert.ok(sitemap.includes(`<loc>${SITE_URL}${article.href}</loc>`));
    if (["en", "ja", "ko", "es", "vi"].includes(article.locale.code)) {
      assert.ok(readFileSync(`dist${article.blogPath}index.html`, "utf8").includes(`href="${article.href}"`));
    }
  }
});
