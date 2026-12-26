import { APP_STORE_URL } from "../i18n/locales.js"
import { lectureGuide } from "./lecture-guide-list.js"
import en from "./lecture-guides/en.js"
import ko from "./lecture-guides/ko.js"
import zhHans from "./lecture-guides/zh-hans.js"
import ja from "./lecture-guides/ja.js"
import vi from "./lecture-guides/vi.js"

const translations = { en, ko, "zh-hans": zhHans, ja, vi }

export const LECTURE_SEO_MARKER = '<meta name="lecture-guide-seo" />'
export const lectureGuides = Object.values(lectureGuide).map(entry => {
  const copy = translations[entry.locale.code]
  return {
    ...entry,
    copy,
    date: "2026-12-26",
    faqs: copy.faqs,
    appStoreUrl: APP_STORE_URL,
  }
})
