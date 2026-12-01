import appIcon from "./assets/ekto.png";
import { getTranslation } from "./i18n/translations.js";
import { floatingCaptionsArticles } from "./content/floating-captions.js";

const linkStyle = "font-semibold text-blue-700 underline underline-offset-4";

export default function FloatingCaptionsPage({ article }) {
  const { copy, locale } = article;
  const t = getTranslation(locale.code);
  const date = new Intl.DateTimeFormat(locale.lang, { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${article.date}T12:00:00Z`));
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900" lang={locale.lang}>
      <header className="border-b border-slate-200 bg-white px-5 py-4">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4">
          <a href={locale.path} className="flex items-center gap-3 text-lg font-bold">
            <img src={appIcon} width="40" height="40" alt={t.iconAlt} className="rounded-lg shadow-sm" />
            <span lang="en">ekto</span>
          </a>
          <a href={article.appStoreUrl} className="shrink-0 rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800">{t.download}</a>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-5 py-8 sm:py-12">
        <article>
          <nav aria-label={t.chooseLanguage} className="mb-7 flex flex-wrap gap-x-5 gap-y-3 text-base">
            {floatingCaptionsArticles.map(({ locale: other, href }) => other.code === locale.code
              ? <span key={other.code} aria-current="page" className="font-semibold">{other.name}</span>
              : <a key={other.code} href={href} hrefLang={other.lang} lang={other.lang} className={linkStyle}>{other.name}</a>)}
          </nav>
          <div className="rounded-3xl border border-blue-100 bg-blue-50 p-6 sm:p-9">
            <p className="mb-3 text-sm font-semibold text-blue-800">{copy.category} · <time dateTime={article.date}>{date}</time> · <span lang="en">ekto</span></p>
            <h1 className="text-balance text-3xl font-bold leading-tight tracking-tight sm:text-5xl">{article.title}</h1>
            <p className="mt-5 text-lg leading-8 text-slate-800">{copy.intro}</p>
          </div>
          <section aria-labelledby="audio-sources" className="mt-10">
            <h2 id="audio-sources" className="text-2xl font-bold sm:text-3xl">{copy.workflowsTitle}</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {copy.workflows.map(([title, text]) => <section key={title} className="rounded-2xl border border-slate-200 bg-white p-6"><h3 className="text-xl font-bold">{title}</h3><p className="mt-3 text-lg leading-8 text-slate-700">{text}</p></section>)}
            </div>
          </section>
          <section aria-labelledby="setup" className="mt-10">
            <h2 id="setup" className="text-2xl font-bold sm:text-3xl">{copy.stepsTitle}</h2>
            <ol className="mt-6 list-decimal space-y-6 pl-6">
              {copy.steps.map(([title, text]) => <li key={title} className="pl-2"><h3 className="text-xl font-semibold">{title}</h3><p className="mt-2 text-lg leading-8 text-slate-700">{text}</p></li>)}
            </ol>
          </section>
          <section aria-labelledby="use-cases" className="mt-10">
            <h2 id="use-cases" className="text-2xl font-bold sm:text-3xl">{copy.usesTitle}</h2>
            <ul className="mt-5 list-disc space-y-4 pl-6 text-lg leading-8 text-slate-700">{copy.uses.map(([title, text]) => <li key={title}><strong className="text-slate-900">{title}</strong> {text}</li>)}</ul>
          </section>
          <section aria-labelledby="limits" className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 id="limits" className="text-2xl font-bold sm:text-3xl">{copy.limitsTitle}</h2>
            <ul className="mt-5 list-disc space-y-4 pl-6 text-lg leading-8 text-slate-700">{copy.limits.map(text => <li key={text}>{text}</li>)}</ul>
          </section>
          <section aria-labelledby="questions" className="mt-10">
            <h2 id="questions" className="text-2xl font-bold sm:text-3xl">{t.faqTitle}</h2>
            <div className="mt-5 space-y-5">{article.faqs.map(([question, answer]) => <div key={question} className="rounded-2xl border border-slate-200 bg-white p-6"><h3 className="text-xl font-semibold">{question}</h3><p className="mt-3 text-lg leading-8 text-slate-700">{answer}</p></div>)}</div>
          </section>
          <section className="mt-10 rounded-3xl bg-slate-900 p-7 text-center sm:p-10">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">{copy.cta}</h2>
            <a href={article.appStoreUrl} className="mt-6 inline-flex rounded-lg bg-white px-5 py-3 font-semibold text-slate-900 hover:bg-blue-50">{t.downloadLabel}</a>
          </section>
          <footer className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-base">
            <a href={locale.path} className={linkStyle}>{t.seoTitle}</a>
            <a href={article.blogPath} className={linkStyle}>{t.blog}</a>
          </footer>
        </article>
      </main>
    </div>
  );
}
