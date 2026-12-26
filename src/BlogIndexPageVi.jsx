import { BlogHeaderVi } from "./BlogLayoutVi.jsx";
import { liveTranslationGuide } from "./content/live-translation-guide.js";
import { languagePairArticlesFor } from "./content/language-pair-articles.js";
import { lectureGuide } from "./content/lecture-guide-list.js"
import { sermonArticle } from "./content/sermon-translation.js";

import { floatingCaptionsArticle } from "./content/floating-captions.js";

const articles = [
  lectureGuide.vi,
  sermonArticle.vi,
  floatingCaptionsArticle.vi,
  liveTranslationGuide.vi,
  ...languagePairArticlesFor("vi"),
  {
    title: "Phụ đề trực tiếp cho người Điếc và người nghe kém tại các sự kiện gặp mặt",
    description:
      "Phụ đề trực tiếp nhanh và tính năng Type Reply giúp bạn theo dõi lời nói, trả lời rõ ràng và tự chủ ở những nơi ngoài đời thực như thế nào.",
    href: "/vi/blog/live-captions-for-deaf-hard-of-hearing-events/",
    category: "Trợ năng",
  },
  {
    title: "Dịch trực tiếp cho hội nghị kinh doanh: hiểu mọi diễn giả",
    description:
      "Dịch trực tiếp giúp người đi công tác, nhóm làm việc quốc tế và ban tổ chức sự kiện theo kịp các bài thuyết trình theo thời gian thực như thế nào.",
    href: "/vi/blog/live-translation-for-business-conferences/",
    category: "Hội nghị kinh doanh",
  },
  {
    title: "Cách hiểu bài giảng bằng ngoại ngữ",
    description:
      "Mẹo thực tế cho du học sinh để theo kịp bài giảng với phụ đề theo thời gian thực, dịch trực tiếp và bản ghi văn bản đã lưu.",
    href: "/vi/blog/how-to-understand-lectures-in-a-foreign-language/",
    category: "Bài giảng",
  },
  {
    title: "5 ứng dụng phụ đề trực tiếp tốt nhất cho bài giảng",
    description:
      "So sánh các công cụ phụ đề trực tiếp phổ biến cho bài giảng và tìm hiểu vì sao dịch theo thời gian thực quan trọng với du học sinh.",
    href: "/vi/blog/top-5-best-live-caption-apps-for-lectures/",
    category: "Hướng dẫn chọn ứng dụng",
  },
];

const languageLink = "font-semibold text-blue-700 underline underline-offset-4";

function BlogIndexPageVi() {
  return (
    <div className="min-h-screen bg-slate-50">
      <BlogHeaderVi />
      <main className="px-6 py-16">
        <section className="max-w-[1000px] mx-auto">
          <nav aria-label="Ngôn ngữ blog" className="mb-8 flex flex-wrap gap-4 text-sm">
            <a href="/blog/" lang="en" className={languageLink}>English</a>
            <a href="/ja/blog/" lang="ja" className={languageLink}>日本語</a>
            <a href="/ko/blog/" lang="ko" className={languageLink}>한국어</a>
            <a href="/es/blog/" lang="es" className={languageLink}>Español</a>
            <span aria-current="page" className="font-semibold text-slate-900">Tiếng Việt</span>
          </nav>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-700 mb-4">
            Blog
          </p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-6">
            Hướng dẫn về dịch và phụ đề trực tiếp
          </h1>
          <p className="max-w-3xl text-lg leading-8 text-slate-700 mb-12">
            Những hướng dẫn thực tế về cách dùng dịch trực tiếp và phụ đề trực tiếp tại hội nghị, bài giảng, sự kiện và trong các cuộc trò chuyện gặp mặt.
          </p>

          <div className="grid gap-6">
            {articles.map((article) => (
              <article
                key={article.href}
                className="rounded-2xl border border-slate-200 bg-white p-6 transition-shadow hover:shadow-lg"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-700 mb-3">
                  {article.category}
                </p>
                <h2 className="text-2xl font-bold text-slate-900 mb-3">
                  <a href={article.href} className="hover:text-blue-700">
                    {article.title}
                  </a>
                </h2>
                <p className="text-lg leading-8 text-slate-700 mb-4">
                  {article.description}
                </p>
                <a
                  href={article.href}
                  className="inline-flex text-base font-semibold text-blue-700 hover:text-blue-800"
                >
                  Đọc bài viết
                </a>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default BlogIndexPageVi;
