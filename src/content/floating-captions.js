import { APP_STORE_URL, getBlogPath, locales } from "../i18n/locales.js";
import en from "./floating-captions/en.js";
import fr from "./floating-captions/fr.js";
import es from "./floating-captions/es.js";
import it from "./floating-captions/it.js";
import de from "./floating-captions/de.js";
import ptBr from "./floating-captions/pt-br.js";
import nb from "./floating-captions/nb.js";
import sv from "./floating-captions/sv.js";
import fi from "./floating-captions/fi.js";
import ko from "./floating-captions/ko.js";
import ja from "./floating-captions/ja.js";
import zhHans from "./floating-captions/zh-hans.js";
import nl from "./floating-captions/nl.js";
import vi from "./floating-captions/vi.js";

export const FLOATING_CAPTIONS_SEO_MARKER = '<meta name="floating-captions-seo" />';
export const floatingCaptionsCopy = { en, fr, es, it, de, "pt-br": ptBr, nb, sv, fi, ko, ja, "zh-hans": zhHans, nl, vi };

export function validateFloatingCaptionsCopy(dictionaries = floatingCaptionsCopy) {
  function compare(reference, value, path) {
    if (typeof reference === "string") {
      if (typeof value !== "string" || !value.trim()) throw new Error(`Missing article translation: ${path}`);
      return;
    }
    if (Array.isArray(reference)) {
      if (!Array.isArray(value) || value.length !== reference.length) throw new Error(`Article translation array mismatch: ${path}`);
      reference.forEach((item, index) => compare(item, value[index], `${path}[${index}]`));
      return;
    }
    if (!value || typeof value !== "object" || Object.keys(value).sort().join() !== Object.keys(reference).sort().join()) {
      throw new Error(`Article translation keys mismatch: ${path}`);
    }
    Object.keys(reference).forEach(key => compare(reference[key], value[key], `${path}.${key}`));
  }
  if (Object.keys(dictionaries).sort().join() !== locales.map(({ code }) => code).sort().join()) throw new Error("Article locales must match the website locales");
  locales.forEach(({ code }) => compare(en, dictionaries[code], code));
}

export const floatingCaptionsArticles = locales.map(locale => {
  const copy = floatingCaptionsCopy[locale.code];
  return {
    locale,
    copy,
    title: copy.title,
    description: copy.description,
    category: copy.category,
    date: "2026-12-01",
    href: `${locale.path}floating-translated-captions-iphone/`,
    blogPath: getBlogPath(locale.code),
    appStoreUrl: APP_STORE_URL,
    faqs: copy.faqs,
  };
});
export const floatingCaptionsArticle = Object.fromEntries(floatingCaptionsArticles.map(article => [article.locale.code, article]));
