import appIcon from "./assets/ekto.png"
import { getBlogPath } from "./i18n/locales.js"
import { getTranslation } from "./i18n/translations.js"
import { lectureGuides } from "./content/lecture-guides.js"

const linkStyle = "font-semibold text-blue-700 underline underline-offset-4 hover:text-blue-900"
const headingStyle = "text-balance text-2xl font-bold leading-snug text-slate-900 sm:text-3xl"
const sectionStyle = "mt-10 space-y-4 text-lg leading-8 text-slate-700"

function LectureExample({ example }) {
  return (
    <figure className={sectionStyle}>
      <h2 className={headingStyle}>{example.title}</h2>
      <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
        <div className="space-y-5 bg-slate-900 p-6 sm:p-8">
          <div>
            <p className="mb-1 text-sm font-semibold text-slate-300">{example.sourceLabel}</p>
            <p lang={example.language} className="text-slate-100">{example.source}</p>
          </div>
          <div>
            <p className="mb-1 text-sm font-semibold text-sky-300">{example.translationLabel}</p>
            <p className="text-xl font-medium leading-8 text-white">{example.translation}</p>
          </div>
        </div>
        <div className="bg-amber-50 px-6 py-5 sm:px-8">
          <p className="mb-1 text-sm font-semibold text-amber-900">{example.noteLabel}</p>
          <p className="font-medium text-slate-900">{example.note}</p>
        </div>
      </div>
      <figcaption>{example.explanation}</figcaption>
    </figure>
  )
}

export default function LectureGuidePage({ article }) {
  const { copy, locale, appStoreUrl } = article
  const t = getTranslation(locale.code)
  const date = new Intl.DateTimeFormat(locale.lang, { dateStyle: "long", timeZone: "UTC" }).format(new Date(article.date))
  return (
    <div lang={locale.lang} className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white px-5 py-4">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4">
          <a href={locale.path} className="flex items-center gap-3 text-lg font-bold">
            <img src={appIcon} width="40" height="40" alt="" className="rounded-lg shadow-sm" />
            <span lang="en">ekto</span>
          </a>
          <a href={appStoreUrl} className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800">{t.download}</a>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-5 py-8 sm:py-12">
        <nav aria-label={t.chooseLanguage} className="mb-7 flex flex-wrap gap-x-5 gap-y-3">
          {lectureGuides.map(({ locale: other, href }) => other.code === locale.code
            ? <span key={other.code} aria-current="page" className="font-semibold">{other.name}</span>
            : <a key={other.code} href={href} hrefLang={other.lang} lang={other.lang} className={linkStyle}>{other.name}</a>)}
        </nav>
        <article>
          <header className="rounded-3xl border border-blue-100 bg-blue-50 p-6 sm:p-9">
            <p className="mb-3 text-sm font-semibold text-blue-800">{article.category} · <time dateTime={article.date}>{date}</time></p>
            <h1 className="text-balance text-3xl font-bold leading-tight tracking-tight sm:text-5xl">{article.title}</h1>
            <p className="mt-5 text-lg leading-8 text-slate-800">{copy.intro}</p>
          </header>
          <section className={sectionStyle}>
            <h2 className={headingStyle}>{copy.before}</h2>
            <p>{copy.setup}</p>
            <ol className="list-decimal space-y-3 pl-6 marker:font-semibold marker:text-blue-700">
              {copy.steps.map(step => <li key={step} className="pl-2">{step}</li>)}
            </ol>
          </section>
          <section className={sectionStyle}>
            <h2 className={headingStyle}>{copy.during}</h2>
            <p>{copy.audio}</p>
            <p>{copy.adjustment}</p>
          </section>
          <section className={sectionStyle}>
            <h2 className={headingStyle}>{copy.notes}</h2>
            <p>{copy.pip}</p>
            <p><a href={`${locale.path}floating-translated-captions-iphone/`} className={linkStyle}>{copy.pipLink}</a></p>
          </section>
          <LectureExample example={copy.example} />
          <section className={sectionStyle}>
            <h2 className={headingStyle}>{copy.after}</h2>
            <p>{copy.review}</p>
          </section>
          <section className={sectionStyle}>
            <h2 className={headingStyle}>{t.faqTitle}</h2>
            <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-6">
              {article.faqs.map(([question, answer]) => (
                <div key={question} className="py-5">
                  <h3 className="mb-2 text-xl font-semibold text-slate-900">{question}</h3>
                  <p>{answer}</p>
                </div>
              ))}
            </div>
          </section>
          <section className="mt-10 rounded-3xl bg-slate-900 p-7 text-center text-white sm:p-10">
            <h2 className="text-balance text-2xl font-bold">{copy.cta}</h2>
            <a href={appStoreUrl} className="mt-6 inline-flex rounded-lg bg-white px-5 py-3 font-semibold text-slate-900 hover:bg-blue-50">{t.downloadLabel}</a>
          </section>
          <footer className="mt-8">
            <a href={getBlogPath(locale.code)} className={linkStyle}>{t.blog}{locale.code === "zh-hans" && "（英文）"}</a>
          </footer>
        </article>
      </main>
    </div>
  )
}
