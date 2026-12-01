import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { locales, SITE_URL } from "../src/i18n/locales.js";
import { escapeHtml } from "../src/i18n/seo.js";
import { sermonArticles, sermonCopy, sermonPhoto, validateSermonTranslations } from "../src/content/sermon-translation.js";

const strings = value => typeof value === "string" ? [value] : Object.values(value).flatMap(strings);
const decode = value => value.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");

test("sermon translations cover every website locale and reject incomplete copy", () => {
  validateSermonTranslations();
  assert.deepEqual(sermonArticles.map(({ locale }) => locale.code), locales.map(({ code }) => code));
  assert.equal(new Set(sermonArticles.map(({ href }) => href)).size, locales.length);
  for (const { copy, locale, href } of sermonArticles) {
    assert.ok(existsSync(`.${href}index.html`));
    assert.doesNotMatch(strings(copy).join(" "), /[—；;]/u);
    assert.ok(copy.limits[0].includes("100") && copy.limits[0].includes("PRO"));
    if (locale.code !== "en") {
      assert.notEqual(copy.title, sermonCopy.en.title);
      assert.notEqual(copy.intro, sermonCopy.en.intro);
      assert.notEqual(copy.terms[1], sermonCopy.en.terms[1]);
      assert.notEqual(copy.faqs[0][1], sermonCopy.en.faqs[0][1]);
    }
  }
  for (const mutate of [
    copy => { delete copy.vi; },
    copy => { delete copy.fi.termsTitle; },
    copy => { copy.de.before.pop(); },
    copy => { copy.ko.faqs[0][1] = " "; },
  ]) {
    const copy = structuredClone(sermonCopy);
    mutate(copy);
    assert.throws(() => validateSermonTranslations(copy), /[Tt]ranslation|locales/);
  }
});

test("built sermon articles contain complete localised content, reciprocal metadata and working links", {
  skip: !existsSync("dist/index.html") && "Run npm run build first",
}, () => {
  const sitemap = readFileSync("dist/sitemap.xml", "utf8");
  const llms = readFileSync("dist/llms.txt", "utf8");
  for (const article of sermonArticles) {
    const { copy, locale, href } = article;
    const html = readFileSync(`dist${href}index.html`, "utf8");
    const [head, body] = html.split("<body>");
    assert.ok(head.includes(`<html lang="${locale.lang}">`));
    assert.ok(head.includes(`<title>${escapeHtml(copy.title)} | ekto</title>`));
    assert.ok(head.includes(`name="description" content="${escapeHtml(copy.description)}"`));
    assert.equal([...head.matchAll(/rel="canonical"/g)].length, 1);
    assert.ok(head.includes(`rel="canonical" href="${SITE_URL}${href}"`));
    assert.equal([...head.matchAll(/hreflang=/g)].length, locales.length + 1);
    assert.ok(head.includes(`hreflang="x-default" href="${SITE_URL}/live-sermon-translation/"`));
    assert.ok(head.includes(`property="og:image" content="${SITE_URL}${article.image}"`));
    assert.doesNotMatch(html, /name="sermon-translation-seo"|name="robots" content="noindex/);
    assert.doesNotMatch(body, /<div id="root"><\/div>/);
    assert.equal([...body.matchAll(/<h1\b/g)].length, 1);
    const visible = decode(body);
    const bodyCopy = Object.fromEntries(Object.entries(copy).filter(([key]) => key !== "description"));
    for (const text of strings(bodyCopy)) assert.ok(visible.includes(text), `${locale.code}: missing content: ${text}`);
    const data = [...head.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(([, json]) => JSON.parse(json));
    const metadata = data.find(value => value["@type"] === "Article");
    assert.equal(metadata.inLanguage, locale.lang);
    assert.equal(metadata.mainEntityOfPage, SITE_URL + href);
    assert.equal(metadata.datePublished, article.date);
    assert.equal(metadata.image, SITE_URL + article.image);
    const faq = data.find(value => value["@type"] === "FAQPage");
    assert.deepEqual(faq.mainEntity.map(value => [value.name, value.acceptedAnswer.text]), copy.faqs);
    for (const other of sermonArticles) {
      assert.ok(head.includes(`hreflang="${other.locale.lang}" href="${SITE_URL}${other.href}"`));
      if (other !== article) assert.ok(body.includes(`href="${other.href}"`));
    }
    for (const [, path] of body.matchAll(/<a\b[^>]*\bhref="(\/[^"#?]*)"/g)) assert.ok(existsSync(`dist${path}index.html`), `Broken article link: ${path}`);
    for (const [, asset] of html.matchAll(/(?:src|href)="(\/(?:assets|images)\/[^"?]+)"/g)) assert.ok(existsSync(`dist${asset}`), `Missing asset: ${asset}`);
    const home = readFileSync(`dist${locale.path}index.html`, "utf8");
    assert.ok(home.includes(`href="${href}"`), `${locale.code}: missing homepage link`);
    if (["en", "ja", "ko", "es", "vi"].includes(locale.code)) assert.ok(readFileSync(`dist${article.blogPath}index.html`, "utf8").includes(`href="${href}"`));
    assert.ok(sitemap.includes(`<loc>${SITE_URL}${href}</loc>`));
    assert.ok(llms.includes(SITE_URL + href));
    assert.ok(body.includes(sermonPhoto.source) && body.includes(sermonPhoto.profile));
  }
  const image = readFileSync(`dist${sermonArticles[0].image}`);
  assert.equal(image.toString("ascii", 0, 4), "RIFF");
  assert.equal(image.toString("ascii", 8, 12), "WEBP");
  assert.ok(image.length < 400_000);
  for (const path of ["dist/share-live-captions/index.html", "dist/for-event-organizers/index.html"]) assert.ok(readFileSync(path, "utf8").includes('href="/live-sermon-translation/"'));
});
