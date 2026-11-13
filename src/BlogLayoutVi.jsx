import appStoreButton from "./assets/downloadbtn.svg";
import appIcon from "./assets/ekto.png";

import { viStyles } from "./blog-styles-vi.js";

const APP_STORE_URL = viStyles.appStoreUrl;
const linkClass = viStyles.link;

// Header shared by every Vietnamese blog page.
export function BlogHeaderVi() {
  return (
    <header className="px-6 py-4 bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-[1000px] mx-auto flex items-center justify-between gap-4">
        <a href="/vi/" className="flex items-center gap-3">
          <img
            src={appIcon}
            alt="Biểu tượng ứng dụng ekto: Live AI Captions"
            className="w-10 h-10 rounded-lg shadow-lg"
          />
          <span className="text-lg font-bold text-slate-900">
            ekto: Live AI Captions
          </span>
        </a>
        <a
          href={APP_STORE_URL}
          className="bg-blue-700 text-white px-4 sm:px-5 py-2 rounded-lg hover:bg-blue-800 transition-colors text-sm sm:text-base"
        >
          Tải về
        </a>
      </div>
    </header>
  );
}

// Article shell: header, language links, eyebrow, body, and the closing download block.
export function BlogArticleVi({ languages, ctaTitle, ctaText, children }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <BlogHeaderVi />
      <main className="px-6 py-16">
        <article className="max-w-[1000px] mx-auto">
          <nav aria-label="Ngôn ngữ bài viết" className="mb-6 flex flex-wrap gap-4 text-sm">
            {languages.map(([lang, name, href]) => (
              <a key={lang} href={href} lang={lang} hrefLang={lang} className={linkClass}>{name}</a>
            ))}
            <span aria-current="page" className="font-semibold text-slate-900">Tiếng Việt</span>
          </nav>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-700 mb-2">
            <a href="/vi/blog/">Blog</a>
          </p>
          <p className="text-sm text-slate-500 mb-6">Cập nhật tháng 11 năm 2026</p>
          {children}
          <section className="rounded-3xl bg-slate-900 px-8 py-10 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">{ctaTitle}</h2>
            <p className="text-lg leading-8 text-slate-300 mb-8">{ctaText}</p>
            <a href={APP_STORE_URL} aria-label="Tải ekto: Live AI Captions trên App Store">
              <img
                src={appStoreButton}
                alt="Tải ekto: Live AI Captions trên App Store"
                className="h-16 mx-auto hover:scale-105 transition-transform"
              />
            </a>
          </section>
        </article>
      </main>
    </div>
  );
}
