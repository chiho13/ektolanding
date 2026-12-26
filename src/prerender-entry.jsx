import { renderToString } from "react-dom/server";
import App from "./App.jsx";
import FloatingCaptionsPage from "./FloatingCaptionsPage.jsx";
import { floatingCaptionsArticles } from "./content/floating-captions.js";
import BlogIndexPage from "./BlogIndexPage.jsx";
import BlogArticlePage from "./BlogArticlePage.jsx";
import ForeignLanguageLecturesPage from "./ForeignLanguageLecturesPage.jsx";
import BusinessConferenceTranslationPage from "./BusinessConferenceTranslationPage.jsx";
import DeafHardOfHearingCaptionsPage from "./DeafHardOfHearingCaptionsPage.jsx";
import BlogIndexPageJa from "./BlogIndexPageJa.jsx";
import BlogArticlePageJa from "./BlogArticlePageJa.jsx";
import ForeignLanguageLecturesPageJa from "./ForeignLanguageLecturesPageJa.jsx";
import BusinessConferenceTranslationPageJa from "./BusinessConferenceTranslationPageJa.jsx";
import DeafHardOfHearingCaptionsPageJa from "./DeafHardOfHearingCaptionsPageJa.jsx";
import EventOrganizersPage from "./EventOrganizersPage.jsx";
import KoreanEnglishPracticePage from "./KoreanEnglishPracticePage.jsx";
import BlogIndexPageKo from "./BlogIndexPageKo.jsx";
import EnglishPracticePage from "./EnglishPracticePage.jsx";
import ForeignLanguageLecturesPageKo from "./ForeignLanguageLecturesPageKo.jsx";
import BlogIndexPageEs from "./BlogIndexPageEs.jsx";
import SpanishLecturesWorkPage from "./SpanishLecturesWorkPage.jsx";
import SpanishConversationsPage from "./SpanishConversationsPage.jsx";
import { viBlogPages } from "./blog-pages-vi.js";
import LanguagePairArticlePage from "./LanguagePairArticlePage.jsx";
import { languagePairArticles } from "./content/language-pair-articles.js";
import LiveTranslationGuidePage from "./LiveTranslationGuidePage.jsx";
import { liveTranslationGuides } from "./content/live-translation-guide.js";
import LiveLinkGuidePage from "./LiveLinkGuidePage.jsx";
import LectureGuidePage from "./LectureGuidePage.jsx"
import { lectureGuides } from "./content/lecture-guides.js"
import SermonTranslationPage from "./SermonTranslationPage.jsx";
import { sermonArticles } from "./content/sermon-translation.js";

// Maps each built HTML file (relative to dist/) to the component that should be
// rendered into its <div id="root"> at build time. Keep this in sync with the
// Rollup inputs in vite.config.js.
const pages = [
  ["share-live-captions/index.html", LiveLinkGuidePage],
  ["index.html", App],
  ["for-event-organizers/index.html", EventOrganizersPage],
  ["blog/index.html", BlogIndexPage],
  ["blog/top-5-best-live-caption-apps-for-lectures/index.html", BlogArticlePage],
  ["blog/how-to-understand-lectures-in-a-foreign-language/index.html", ForeignLanguageLecturesPage],
  ["blog/live-translation-for-business-conferences/index.html", BusinessConferenceTranslationPage],
  ["blog/live-captions-for-deaf-hard-of-hearing-events/index.html", DeafHardOfHearingCaptionsPage],
  ["blog/practice-english-with-korean-to-english-live-translation/index.html", EnglishPracticePage],
  ["ko/blog/index.html", BlogIndexPageKo],
  ["ko/blog/how-to-understand-lectures-in-a-foreign-language/index.html", ForeignLanguageLecturesPageKo],
  ["ko/blog/practice-english-with-korean-to-english-live-translation/index.html", KoreanEnglishPracticePage],
  ["es/blog/index.html", BlogIndexPageEs],
  ["es/blog/como-entender-clases-y-reuniones-de-trabajo-en-ingles/index.html", SpanishLecturesWorkPage],
  ["es/blog/traductor-de-conversaciones-en-tiempo-real/index.html", SpanishConversationsPage],
  ["ja/blog/index.html", BlogIndexPageJa],
  ["ja/blog/top-5-best-live-caption-apps-for-lectures/index.html", BlogArticlePageJa],
  ["ja/blog/how-to-understand-lectures-in-a-foreign-language/index.html", ForeignLanguageLecturesPageJa],
  ["ja/blog/live-translation-for-business-conferences/index.html", BusinessConferenceTranslationPageJa],
  ["ja/blog/live-captions-for-deaf-hard-of-hearing-events/index.html", DeafHardOfHearingCaptionsPageJa],
  ...Object.entries(viBlogPages).map(([slug, Component]) => [`vi/blog/${slug && `${slug}/`}index.html`, Component]),
];

export function renderAll() {
  const out = {};
  for (const article of lectureGuides) {
    out[`${article.href.slice(1)}index.html`] = renderToString(<LectureGuidePage article={article} />)
  }

  for (const article of sermonArticles) {
    out[`${article.href.slice(1)}index.html`] = renderToString(<SermonTranslationPage article={article} />);
  }
  for (const [htmlPath, Component] of pages) {
    out[htmlPath] = renderToString(<Component />);
  }
  for (const guide of liveTranslationGuides) {
    out[`${guide.href.slice(1)}index.html`] = renderToString(<LiveTranslationGuidePage guide={guide} />);
  }
  for (const article of languagePairArticles) {
    out[`${article.href.slice(1)}index.html`] = renderToString(<LanguagePairArticlePage article={article} />);
  }
  for (const article of floatingCaptionsArticles) {
    out[`${article.href.slice(1)}index.html`] = renderToString(<FloatingCaptionsPage article={article} />);
  }
  return out;
}

export function renderLandingPage(locale) {
  return renderToString(<App locale={locale} />);
}
