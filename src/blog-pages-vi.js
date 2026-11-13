import BlogIndexPageVi from "./BlogIndexPageVi.jsx";
import BlogArticlePageVi from "./BlogArticlePageVi.jsx";
import ForeignLanguageLecturesPageVi from "./ForeignLanguageLecturesPageVi.jsx";
import BusinessConferenceTranslationPageVi from "./BusinessConferenceTranslationPageVi.jsx";
import DeafHardOfHearingCaptionsPageVi from "./DeafHardOfHearingCaptionsPageVi.jsx";

// Vietnamese blog pages by slug under /vi/blog/ ("" is the blog index). Each slug
// also needs an HTML shell in vi/blog/ and a Rollup input in vite.config.js.
export const viBlogPages = {
  "": BlogIndexPageVi,
  "top-5-best-live-caption-apps-for-lectures": BlogArticlePageVi,
  "how-to-understand-lectures-in-a-foreign-language": ForeignLanguageLecturesPageVi,
  "live-translation-for-business-conferences": BusinessConferenceTranslationPageVi,
  "live-captions-for-deaf-hard-of-hearing-events": DeafHardOfHearingCaptionsPageVi,
};
