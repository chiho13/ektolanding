import { floatingCaptionsArticle } from "./content/floating-captions.js";
import { getTranslation } from "./i18n/translations.js";

export default function FloatingCaptionsCard({ locale }) {
  const article = floatingCaptionsArticle[locale];
  return (
    <article className="mb-6 rounded-2xl border border-slate-200 bg-white p-6 transition-shadow hover:shadow-lg">
      <p className="mb-3 text-sm font-semibold text-blue-700">{article.category}</p>
      <h2 className="mb-3 text-2xl font-bold text-slate-900"><a href={article.href} className="hover:text-blue-700">{article.title}</a></h2>
      <p className="mb-4 text-lg leading-8 text-slate-700">{article.description}</p>
      <a href={article.href} className="inline-flex font-semibold text-blue-700 hover:text-blue-800">{getTranslation(locale).readArticle}</a>
    </article>
  );
}
