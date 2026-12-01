import { APP_STORE_URL, getBlogPath, locales } from "../i18n/locales.js";
import en from "./sermon-translation/en.js";
import fr from "./sermon-translation/fr.js";
import es from "./sermon-translation/es.js";
import it from "./sermon-translation/it.js";
import de from "./sermon-translation/de.js";
import ptBr from "./sermon-translation/pt-br.js";
import nb from "./sermon-translation/nb.js";
import sv from "./sermon-translation/sv.js";
import fi from "./sermon-translation/fi.js";
import ko from "./sermon-translation/ko.js";
import ja from "./sermon-translation/ja.js";
import zhHans from "./sermon-translation/zh-hans.js";
import nl from "./sermon-translation/nl.js";
import vi from "./sermon-translation/vi.js";

export const SERMON_SEO_MARKER = '<meta name="sermon-translation-seo" />';
export const sermonCopy = { en, fr, es, it, de, "pt-br": ptBr, nb, sv, fi, ko, ja, "zh-hans": zhHans, nl, vi };

export function validateSermonTranslations(dictionaries = sermonCopy) {
  function compare(reference, value, path) {
    if (typeof reference === "string") {
      if (typeof value !== "string" || !value.trim()) throw new Error(`Missing sermon translation: ${path}`);
      return;
    }
    if (Array.isArray(reference)) {
      if (!Array.isArray(value) || value.length !== reference.length) throw new Error(`Sermon translation array mismatch: ${path}`);
      reference.forEach((item, index) => compare(item, value[index], `${path}[${index}]`));
      return;
    }
    if (!value || typeof value !== "object" || Object.keys(value).sort().join() !== Object.keys(reference).sort().join()) {
      throw new Error(`Sermon translation keys mismatch: ${path}`);
    }
    Object.keys(reference).forEach(key => compare(reference[key], value[key], `${path}.${key}`));
  }
  if (Object.keys(dictionaries).sort().join() !== locales.map(({ code }) => code).sort().join()) throw new Error("Sermon locales must match website locales");
  locales.forEach(({ code }) => compare(en, dictionaries[code], code));
}

export const sermonArticles = locales.map(locale => {
  const copy = sermonCopy[locale.code];
  return {
    locale,
    copy,
    title: copy.title,
    description: copy.description,
    category: copy.category,
    date: "2026-12-01",
    href: `${locale.path}live-sermon-translation/`,
    blogPath: getBlogPath(locale.code),
    appStoreUrl: APP_STORE_URL,
    image: "/images/church-service.webp",
    faqs: copy.faqs,
  };
});

export const sermonArticle = Object.fromEntries(sermonArticles.map(article => [article.locale.code, article]));
export const sermonPhoto = {
  width: 1600,
  height: 900,
  photographer: "Benito sanity",
  profile: "https://unsplash.com/@benitosito",
  source: "https://unsplash.com/photos/congregation-seated-in-a-church-during-a-service-bJnndmmymW8",
  license: "https://unsplash.com/license",
};
