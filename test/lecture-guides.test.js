import test from "node:test"
import assert from "node:assert/strict"
import { existsSync, readFileSync } from "node:fs"
import { lectureGuides } from "../src/content/lecture-guides.js"
import { getBlogPath, SITE_URL } from "../src/i18n/locales.js"
import { escapeHtml } from "../src/i18n/seo.js"

const built = existsSync("dist/index.html")
const page = href => readFileSync(`dist${href}index.html`, "utf8")

test("lecture guides have five distinct localized versions", () => {
  assert.deepEqual(lectureGuides.map(({ locale }) => locale.code).sort(), ["en", "ja", "ko", "vi", "zh-hans"])
  assert.equal(new Set(lectureGuides.map(article => article.title)).size, lectureGuides.length)
  assert.equal(new Set(lectureGuides.map(article => article.copy.intro)).size, lectureGuides.length)
  for (const { title, description, copy, href } of lectureGuides) {
    assert.doesNotMatch(JSON.stringify([title, description, copy]), /[\u003b\uff1b\u2014]/u)
    assert.ok(existsSync(`.${href}index.html`))
  }
})

test("lecture guides link to their translations and show the answers in their structured data", {
  skip: !built && "Run npm run build first",
}, () => {
  const sitemap = readFileSync("dist/sitemap.xml", "utf8")
  const llms = readFileSync("dist/llms.txt", "utf8")
  for (const { locale, href, copy, faqs, title } of lectureGuides) {
    const html = page(href)
    const body = html.split("<body>")[1]
    assert.ok(html.includes(`<html lang="${locale.lang}">`))
    assert.ok(sitemap.includes(`<loc>${SITE_URL}${href}</loc>`))
    assert.ok(llms.includes(SITE_URL + href))
    assert.ok(page(locale.path).includes(`href="${href}"`))
    if (locale.code !== "zh-hans") assert.ok(page(getBlogPath(locale.code)).includes(`href="${href}"`))
    for (const version of lectureGuides) {
      assert.ok(html.includes(`hreflang="${version.locale.lang}" href="${SITE_URL}${version.href}"`))
      if (version.href !== href) assert.ok(body.includes(`href="${version.href}"`))
    }
    const schemas = [...html.matchAll(/<script type="application\/ld\+json">(.+?)<\/script>/g)].map(match => JSON.parse(match[1]))
    assert.equal(schemas.find(schema => schema["@type"] === "Article").headline, title)
    const questions = schemas.find(schema => schema["@type"] === "FAQPage").mainEntity
    assert.deepEqual(questions.map(item => [item.name, item.acceptedAnswer.text]), faqs)
    for (const text of [title, copy.intro, ...copy.steps, copy.example.translation, ...faqs.flat()]) {
      assert.ok(body.includes(escapeHtml(text)), `Missing content on ${href}`)
    }
  }
})
