import appIcon from "./assets/ekto.png";
import { getTranslation } from "./i18n/translations.js";
import { sermonArticles, sermonPhoto } from "./content/sermon-translation.js";

const linkStyle = "font-semibold text-blue-700 underline underline-offset-4";
const headingStyle = "text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl";
const paragraphStyle = "mt-4 text-lg leading-8 text-slate-700";

export default function SermonTranslationPage({ article }) {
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
          <nav aria-label={t.chooseLanguage} className="mb-8 flex flex-wrap gap-x-5 gap-y-3 text-base">
            {sermonArticles.map(({ locale: other, href }) => other.code === locale.code
              ? <span key={other.code} aria-current="page" className="font-semibold">{other.name}</span>
              : <a key={other.code} href={href} hrefLang={other.lang} lang={other.lang} className={linkStyle}>{other.name}</a>)}
          </nav>
          <header>
            <p className="text-sm font-semibold text-blue-800">{copy.category} · <time dateTime={article.date}>{date}</time> · <span lang="en">ekto</span></p>
            <h1 className="mt-4 text-balance text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl">{copy.title}</h1>
            <p className="mt-6 text-xl leading-9 text-slate-700">{copy.intro}</p>
          </header>
          <figure className="mt-8">
            <img src={article.image} alt={copy.photoAlt} width={sermonPhoto.width} height={sermonPhoto.height} fetchPriority="high" decoding="async" className="aspect-video w-full rounded-2xl object-cover" />
            <figcaption className="mt-3 text-sm leading-6 text-slate-600">{copy.photoCredit} <a href={sermonPhoto.profile} className="underline underline-offset-4" target="_blank" rel="noopener">{sermonPhoto.photographer}</a> · <a href={sermonPhoto.source} className="underline underline-offset-4" target="_blank" rel="noopener">Unsplash</a></figcaption>
          </figure>
          <section aria-labelledby="prepare" className="mt-12">
            <h2 id="prepare" className={headingStyle}>{copy.beforeTitle}</h2>
            <ol className="mt-6 list-decimal space-y-6 pl-6">{copy.before.map(([title, text]) => <li key={title} className="pl-2"><h3 className="text-xl font-semibold">{title}</h3><p className={paragraphStyle}>{text}</p></li>)}</ol>
          </section>
          <section aria-labelledby="join" className="mt-12">
            <h2 id="join" className={headingStyle}>{copy.joiningTitle}</h2>
            {copy.joining.map(text => <p key={text} className={paragraphStyle}>{text}</p>)}
          </section>
          <section aria-labelledby="terminology" className="mt-12">
            <h2 id="terminology" className={headingStyle}>{copy.termsTitle}</h2>
            {copy.terms.map(text => <p key={text} className={paragraphStyle}>{text}</p>)}
          </section>
          <section aria-labelledby="during" className="mt-12">
            <h2 id="during" className={headingStyle}>{copy.duringTitle}</h2>
            <ul className="mt-5 list-disc space-y-4 pl-6 text-lg leading-8 text-slate-700">{copy.during.map(text => <li key={text}>{text}</li>)}</ul>
          </section>
          <section aria-labelledby="limits" className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 id="limits" className={headingStyle}>{copy.limitsTitle}</h2>
            {copy.limits.map(text => <p key={text} className={paragraphStyle}>{text}</p>)}
            <p className={paragraphStyle}><a href="/for-event-organizers/" hrefLang="en" className={linkStyle}>{copy.organizerLinkLabel}</a></p>
          </section>
          <section aria-labelledby="questions" className="mt-12">
            <h2 id="questions" className={headingStyle}>{t.faqTitle}</h2>
            <div className="mt-6 divide-y divide-slate-200 border-y border-slate-200">{copy.faqs.map(([question, answer]) => <div key={question} className="py-6"><h3 className="text-xl font-semibold">{question}</h3><p className={paragraphStyle}>{answer}</p></div>)}</div>
          </section>
          <section aria-labelledby="setup" className="mt-12 rounded-2xl border border-blue-100 bg-blue-50 p-6 sm:p-8">
            <h2 id="setup" className={headingStyle}>{copy.setupTitle}</h2>
            <p className={paragraphStyle}>{copy.setupText}</p>
            <p className={paragraphStyle}><a href="/share-live-captions/" hrefLang="en" className={linkStyle}>{copy.setupLinkLabel}</a></p>
          </section>
          <section className="mt-12 rounded-3xl bg-slate-900 p-7 sm:p-10">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">{copy.cta}</h2>
            <a href={article.appStoreUrl} className="mt-6 inline-flex rounded-lg bg-white px-5 py-3 font-semibold text-slate-950 hover:bg-slate-100">{copy.ctaButton}</a>
          </section>
          <footer className="mt-10 border-t border-slate-200 pt-6"><a href={article.blogPath} hrefLang={article.blogPath === "/blog/" ? "en" : locale.lang} className={linkStyle}>{t.blog}</a></footer>
        </article>
      </main>
    </div>
  );
}
