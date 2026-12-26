import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import tailwindcss from "@tailwindcss/vite";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { getLocaleFromPath, isLandingPath } from "./src/i18n/locales.js";
import { liveTranslationGuides } from "./src/content/live-translation-guide.js";
import { languagePairArticles } from "./src/content/language-pair-articles.js";
import { floatingCaptionsArticles, FLOATING_CAPTIONS_SEO_MARKER, validateFloatingCaptionsCopy } from "./src/content/floating-captions.js";
import { addGuideSeo, GUIDE_SEO_MARKER } from "./src/i18n/live-translation-guide-seo.js";
import { localizeHtml } from "./src/i18n/seo.js";
import { validateTranslations } from "./src/i18n/translations.js";
import { articleRouteRedirects } from "./scripts/article-route-redirects.js";
import { liveLinkGuide, LIVE_LINK_SEO_MARKER } from "./src/content/live-link-guide.js";
import { lectureGuides, LECTURE_SEO_MARKER } from "./src/content/lecture-guides.js"
import { sermonArticles, SERMON_SEO_MARKER, validateSermonTranslations } from "./src/content/sermon-translation.js";

const rootDir = fileURLToPath(new URL(".", import.meta.url));

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(), tailwindcss(),
    articleRouteRedirects([...floatingCaptionsArticles, liveLinkGuide, ...sermonArticles, ...lectureGuides]),
    {
      name: "landing-localization",
      buildStart() { validateTranslations(); validateFloatingCaptionsCopy(); validateSermonTranslations(); },
      transformIndexHtml(html, context) {
        const pathname = (context.originalUrl || context.path).split("?")[0];
        return isLandingPath(pathname) ? localizeHtml(html, getLocaleFromPath(pathname).code) : html;
      },
    },
    {
      name: "live-translation-guide-seo",
      transformIndexHtml(html, context) {
        if (html.includes(LECTURE_SEO_MARKER)) {
          const pathname = (context.originalUrl || context.path).split("?")[0].replace(/index\.html$/, "").replace(/\/?$/, "/")
          const article = lectureGuides.find(({ href }) => href === pathname)
          if (!article) throw new Error(`Missing lecture guide for ${pathname}`)
          return addGuideSeo(html, article, lectureGuides, LECTURE_SEO_MARKER)
        }
        if (html.includes(SERMON_SEO_MARKER)) {
          const pathname = (context.originalUrl || context.path).split("?")[0].replace(/index\.html$/, "").replace(/\/?$/, "/");
          const article = sermonArticles.find(({ href }) => href === pathname);
          if (!article) throw new Error(`Missing sermon article for ${pathname}`);
          return addGuideSeo(html, article, sermonArticles, SERMON_SEO_MARKER);
        }
        if (html.includes(LIVE_LINK_SEO_MARKER)) {
          return addGuideSeo(html, liveLinkGuide, [liveLinkGuide], LIVE_LINK_SEO_MARKER);
        }
        if (html.includes(FLOATING_CAPTIONS_SEO_MARKER)) {
          const pathname = (context.originalUrl || context.path).split("?")[0].replace(/index\.html$/, "").replace(/\/?$/, "/");
          const article = floatingCaptionsArticles.find(({ href }) => href === pathname);
          if (!article) throw new Error(`Missing floating captions article for ${pathname}`);
          return addGuideSeo(html, article, floatingCaptionsArticles, FLOATING_CAPTIONS_SEO_MARKER);
        }
        if (!html.includes(GUIDE_SEO_MARKER)) return html;
        const pathname = (context.originalUrl || context.path).split("?")[0].replace(/index\.html$/, "");
        const matches = ({ href }) => href === pathname || href === `${pathname}/`;
        const guide = liveTranslationGuides.find(matches);
        if (guide) return addGuideSeo(html, guide);
        const article = languagePairArticles.find(matches);
        if (!article) throw new Error(`Missing guide or language-pair article for ${pathname}`);
        return addGuideSeo(html, article, article.versions);
      },
    },
  ],
  build: {
    rollupOptions: {
      input: {
        ...Object.fromEntries(lectureGuides.map(({ href, locale }) => [
          `lectureGuide-${locale.code}`,
          resolve(rootDir, `${href.slice(1)}index.html`),
        ])),
        ...Object.fromEntries(sermonArticles.map(({ href, locale }) => [
          `sermonTranslation-${locale.code}`,
          resolve(rootDir, `${href.slice(1)}index.html`),
        ])),
        liveLinkGuide: resolve(rootDir, "share-live-captions/index.html"),
        ...Object.fromEntries(floatingCaptionsArticles.map(({ href, locale }) => [
          `floatingCaptions-${locale.code}`,
          resolve(rootDir, `${href.slice(1)}index.html`),
        ])),
        ...Object.fromEntries(liveTranslationGuides.map(({ href, locale }) => [
          `liveTranslationGuide-${locale.code}`,
          resolve(rootDir, `${href.slice(1)}index.html`),
        ])),
        ...Object.fromEntries(languagePairArticles.map(({ href, slug, locale }) => [
          `${slug}-${locale.code}`,
          resolve(rootDir, `${href.slice(1)}index.html`),
        ])),
        main: resolve(rootDir, "index.html"),
        liveRoom: resolve(rootDir, "live/index.html"),
        eventOrganizers: resolve(rootDir, "for-event-organizers/index.html"),
        blogIndex: resolve(rootDir, "blog/index.html"),
        lectureCaptionsArticle: resolve(
          rootDir,
          "blog/top-5-best-live-caption-apps-for-lectures/index.html"
        ),
        foreignLanguageLecturesArticle: resolve(
          rootDir,
          "blog/how-to-understand-lectures-in-a-foreign-language/index.html"
        ),
        businessConferenceTranslationArticle: resolve(
          rootDir,
          "blog/live-translation-for-business-conferences/index.html"
        ),
        deafHardOfHearingCaptionsArticle: resolve(
          rootDir,
          "blog/live-captions-for-deaf-hard-of-hearing-events/index.html"
        ),
        englishPracticeArticle: resolve(
          rootDir,
          "blog/practice-english-with-korean-to-english-live-translation/index.html"
        ),
        foreignLanguageLecturesArticleKo: resolve(
          rootDir,
          "ko/blog/how-to-understand-lectures-in-a-foreign-language/index.html"
        ),
        blogIndexKo: resolve(rootDir, "ko/blog/index.html"),
        koreanEnglishPracticeArticle: resolve(
          rootDir,
          "ko/blog/practice-english-with-korean-to-english-live-translation/index.html"
        ),
        blogIndexEs: resolve(rootDir, "es/blog/index.html"),
        spanishConversationsArticle: resolve(
          rootDir,
          "es/blog/traductor-de-conversaciones-en-tiempo-real/index.html"
        ),
        spanishLecturesWorkArticle: resolve(
          rootDir,
          "es/blog/como-entender-clases-y-reuniones-de-trabajo-en-ingles/index.html"
        ),
        blogIndexVi: resolve(rootDir, "vi/blog/index.html"),
        lectureCaptionsArticleVi: resolve(rootDir, "vi/blog/top-5-best-live-caption-apps-for-lectures/index.html"),
        foreignLanguageLecturesArticleVi: resolve(rootDir, "vi/blog/how-to-understand-lectures-in-a-foreign-language/index.html"),
        businessConferenceTranslationArticleVi: resolve(rootDir, "vi/blog/live-translation-for-business-conferences/index.html"),
        deafHardOfHearingCaptionsArticleVi: resolve(rootDir, "vi/blog/live-captions-for-deaf-hard-of-hearing-events/index.html"),
        blogIndexJa: resolve(rootDir, "ja/blog/index.html"),
        lectureCaptionsArticleJa: resolve(
          rootDir,
          "ja/blog/top-5-best-live-caption-apps-for-lectures/index.html"
        ),
        foreignLanguageLecturesArticleJa: resolve(
          rootDir,
          "ja/blog/how-to-understand-lectures-in-a-foreign-language/index.html"
        ),
        businessConferenceTranslationArticleJa: resolve(
          rootDir,
          "ja/blog/live-translation-for-business-conferences/index.html"
        ),
        deafHardOfHearingCaptionsArticleJa: resolve(
          rootDir,
          "ja/blog/live-captions-for-deaf-hard-of-hearing-events/index.html"
        ),
      },
    },
  },
});
