import appIcon from "./assets/ekto.png";

const link = "font-semibold text-blue-700 underline underline-offset-4";
const h2 = "mb-5 text-2xl font-bold text-slate-900 sm:text-3xl";
const body = "text-lg leading-8 text-slate-700";

// Layout for the articles in content/language-pair-articles.js.
function LanguagePairArticlePage({ article }) {
  const { copy, locale, phrases } = article;
  return (
    <div className="min-h-screen bg-slate-50" lang={locale.lang}>
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white px-6 py-4">
        <div className="mx-auto flex max-w-[1000px] items-center justify-between gap-4">
          <a href={locale.path} className="flex items-center gap-3">
            <img src={appIcon} alt="" className="h-10 w-10 rounded-lg shadow-lg" />
            <span className="text-lg font-bold text-slate-900" lang="en">ekto: Live AI Captions</span>
          </a>
          <a href={article.appStoreUrl} className="shrink-0 rounded-lg bg-blue-700 px-4 py-2 text-sm text-white transition-colors hover:bg-blue-800 sm:text-base">{copy.download}</a>
        </div>
      </header>

      <main className="px-6 py-12 sm:py-16">
        <article className="mx-auto max-w-[1000px]">
          <nav aria-label={copy.languageLabel} className="mb-6 flex flex-wrap gap-4 text-sm">
            {article.versions.map(({ locale: other, href }) => (
              other.code === locale.code
                ? <span key={other.code} aria-current="page" className="font-semibold text-slate-900">{other.name}</span>
                : <a key={other.code} href={href} lang={other.lang} hrefLang={other.lang} className={link}>{other.name}</a>
            ))}
          </nav>
          <p className="mb-2 text-sm font-semibold text-blue-700">
            <a href={article.blogPath} className="underline underline-offset-4">{copy.allArticles}</a>
            <span className="mx-2" aria-hidden="true">/</span>{article.category}
          </p>
          <p className="mb-6 text-sm text-slate-500">{copy.byline} · <time dateTime={article.date}>{copy.dateLabel}</time></p>
          <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight text-slate-900 md:text-5xl">{article.title}</h1>
          {copy.intro.map((paragraph) => <p key={paragraph} className={`mb-6 ${body}`}>{paragraph}</p>)}

          <aside className="mb-12 mt-10 rounded-2xl border border-blue-200 bg-blue-50 p-6 sm:p-8">
            <h2 className="mb-3 text-2xl font-bold text-slate-900">{copy.summary.title}</h2>
            <p className={body}>{copy.summary.body}</p>
          </aside>

          <section className="mb-12">
            <h2 className={h2}>{copy.situations.title}</h2>
            <p className={`mb-6 ${body}`}>{copy.situations.intro}</p>
            <ul className={`list-disc space-y-4 pl-6 ${body}`}>
              {copy.situations.items.map(([title, text]) => (
                <li key={title}><strong className="text-slate-900">{title}</strong><p className="mt-1">{text}</p></li>
              ))}
            </ul>
          </section>

          <section className="mb-12">
            <h2 className={h2}>{copy.steps.title}</h2>
            <ol className={`list-decimal space-y-7 pl-6 ${body}`}>
              {copy.steps.items.map(([title, text]) => (
                <li key={title}><h3 className="font-bold text-slate-900">{title}</h3><p className="mt-2">{text}</p></li>
              ))}
            </ol>
          </section>

          <section className="mb-12">
            <h2 className={h2}>{copy.examples.title}</h2>
            <p className={`mb-6 ${body}`}>{copy.examples.intro}</p>
            <div className="grid gap-6 md:grid-cols-2">
              {phrases.map((phrase, index) => (
                <section key={phrase.source} className="rounded-2xl border border-slate-200 bg-white p-6">
                  <h3 className="mb-4 text-xl font-bold text-slate-900">{copy.examples.situations[index]}</h3>
                  <p className="mb-1 text-sm font-semibold text-slate-500">{copy.examples.sourceLabel}</p>
                  <p className="mb-4 text-lg leading-8 text-slate-700" lang={article.source}>{phrase.source}</p>
                  <p className="mb-1 text-sm font-semibold text-blue-700">{copy.examples.targetLabel}</p>
                  <p className="text-lg leading-8 text-slate-900" lang={article.target}>{phrase.target}</p>
                  {copy.examples.meaningLabel && (
                    <p className="mt-4 border-t border-slate-100 pt-4 text-base leading-7 text-slate-600">{copy.examples.meaningLabel}: {phrase[locale.code]}</p>
                  )}
                </section>
              ))}
            </div>
          </section>

          <section className="mb-12 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 className={h2}>{copy.check.title}</h2>
            {copy.check.paragraphs.map((paragraph, index) => (
              <p key={paragraph} className={`${index ? "mt-5 " : ""}${body}`}>{paragraph}</p>
            ))}
          </section>

          <section className="mb-12">
            <h2 className={`${h2} mb-6`}>{copy.faqTitle}</h2>
            <div className="space-y-6">
              {copy.faqs.map(([question, answer]) => (
                <div key={question}><h3 className="mb-2 text-xl font-bold text-slate-900">{question}</h3><p className={body}>{answer}</p></div>
              ))}
            </div>
          </section>

          <section className="rounded-3xl bg-slate-900 px-6 py-10 text-center sm:px-8">
            <h2 className="mb-4 text-3xl font-bold text-white">{copy.cta.title}</h2>
            <p className="mb-6 text-lg leading-8 text-slate-300">{copy.cta.body}</p>
            <a href={article.appStoreUrl} className="inline-flex rounded-lg bg-white px-6 py-3 font-semibold text-slate-900 transition-colors hover:bg-blue-50">{copy.cta.button}</a>
            <p className="mt-4 text-sm leading-6 text-slate-400">{copy.cta.note}</p>
          </section>
          <footer className="mt-10 text-base leading-7 text-slate-600">
            <p>{copy.related[0]}<a href={article.relatedPath} className={link}>{copy.related[1]}</a>{copy.related[2]}</p>
          </footer>
        </article>
      </main>
    </div>
  );
}

export default LanguagePairArticlePage;
