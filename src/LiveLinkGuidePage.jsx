import appIcon from "./assets/ekto.png";
import { liveLinkGuide as guide } from "./content/live-link-guide.js";

const linkStyle = "font-semibold text-blue-700 underline underline-offset-4";
const headingStyle = "text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl";
const paragraphStyle = "mt-4 text-lg leading-8 text-slate-700";

export default function LiveLinkGuidePage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white px-5 py-4">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4">
          <a href="/" className="flex items-center gap-3 text-lg font-bold">
            <img src={appIcon} width="40" height="40" alt="" className="rounded-lg shadow-sm" />
            ekto
          </a>
          <a href={guide.appStoreUrl} className="shrink-0 rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800">Download ekto</a>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-5 py-8 sm:py-12">
        <article>
          <nav aria-label="Breadcrumb" className="mb-7 text-base">
            <a href="/blog/" className={linkStyle}>Blog</a>
          </nav>
          <header>
            <p className="text-sm font-semibold text-blue-800">{guide.category} · <time dateTime={guide.date}>December 1, 2026</time> · ekto</p>
            <h1 className="mt-4 text-balance text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl">{guide.title}</h1>
            <p className="mt-6 text-xl leading-9 text-slate-700">{guide.intro[0]}</p>
          </header>
          <figure className="mt-8">
            <img src={guide.image} alt={guide.photo.alt} width={guide.photo.width} height={guide.photo.height} fetchPriority="high" decoding="async" className="aspect-video w-full rounded-2xl object-cover" />
            <figcaption className="mt-3 text-sm leading-6 text-slate-600">
              Photo by <a href={guide.photo.profile} className="underline underline-offset-4" rel="noopener" target="_blank">{guide.photo.photographer}</a> on <a href={guide.photo.source} className="underline underline-offset-4" rel="noopener" target="_blank">Unsplash</a>.
            </figcaption>
          </figure>
          <p className={paragraphStyle}>{guide.intro[1]}</p>
          <nav aria-label="In this guide" className="mt-8 flex flex-wrap gap-x-6 gap-y-3 rounded-2xl border border-slate-200 bg-white p-5 text-base">
            <a href="#setup" className={linkStyle}>Set up Live Link</a>
            <a href="#tour-guides" className={linkStyle}>Tour guides</a>
            <a href="#churches" className={linkStyle}>Churches</a>
            <a href="#conferences" className={linkStyle}>Conferences</a>
            <a href="#questions" className={linkStyle}>Questions</a>
          </nav>
          <section aria-labelledby="requirements" className="mt-12">
            <h2 id="requirements" className={headingStyle}>What the host and guests need</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {guide.requirements.map(([title, text]) => <section key={title} className="rounded-2xl border border-slate-200 bg-white p-6"><h3 className="text-xl font-semibold">{title}</h3><p className={paragraphStyle}>{text}</p></section>)}
            </div>
          </section>
          <section aria-labelledby="setup" className="mt-12">
            <h2 id="setup" className={headingStyle}>How to create and share a Live Link</h2>
            <ol className="mt-6 list-decimal space-y-6 pl-6">
              {guide.steps.map(([title, text]) => <li key={title} className="pl-2"><h3 className="text-xl font-semibold">{title}</h3><p className={paragraphStyle}>{text}</p></li>)}
            </ol>
          </section>
          <section aria-labelledby="guest-view" className="mt-10 rounded-2xl border border-blue-100 bg-blue-50 p-6 sm:p-8">
            <h2 id="guest-view" className={headingStyle}>What guests see in their browser</h2>
            <p className={paragraphStyle}>{guide.guestView}</p>
          </section>
          {guide.uses.map(({ id, title, paragraphs }) => <section key={id} aria-labelledby={id} className="mt-12"><h2 id={id} className={headingStyle}>{title}</h2>{paragraphs.map(text => <p key={text} className={paragraphStyle}>{text}</p>)}{id === "churches" && <p className={paragraphStyle}>For preparing a service, see our <a href="/live-sermon-translation/" className={linkStyle}>guide to sharing live sermon translation with your congregation</a>.</p>}</section>)}
          <section aria-labelledby="limits" className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 id="limits" className={headingStyle}>Check the session limits before your event</h2>
            <ul className="mt-5 list-disc space-y-4 pl-6 text-lg leading-8 text-slate-700">{guide.limits.map(text => <li key={text}>{text}</li>)}</ul>
            <p className={paragraphStyle}>See <a href="/for-event-organizers/" className={linkStyle}>Live Link for event organisers</a> for self-serve sessions and event enquiries.</p>
          </section>
          <section aria-labelledby="questions" className="mt-12">
            <h2 id="questions" className={headingStyle}>Frequently asked questions</h2>
            <div className="mt-6 divide-y divide-slate-200 border-y border-slate-200">{guide.faqs.map(([question, answer]) => <div key={question} className="py-6"><h3 className="text-xl font-semibold">{question}</h3><p className={paragraphStyle}>{answer}</p></div>)}</div>
          </section>
          <section className="mt-12 rounded-3xl bg-slate-900 p-7 sm:p-10">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">Host your first Live Link</h2>
            <p className="mt-4 text-lg leading-8 text-slate-200">Start in ekto on your iPhone and share the viewer link with your guests.</p>
            <a href={guide.appStoreUrl} className="mt-6 inline-flex rounded-lg bg-white px-5 py-3 font-semibold text-slate-950 hover:bg-slate-100">Download ekto to host a Live Link</a>
          </section>
          <footer className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-slate-200 pt-6">
            <a href="/for-event-organizers/" className={linkStyle}>Live Link for event organisers</a>
            <a href="/blog/live-translation-for-business-conferences/" className={linkStyle}>Live translation at conferences</a>
            <a href="/blog/" className={linkStyle}>More caption and translation guides</a>
          </footer>
        </article>
      </main>
    </div>
  );
}
