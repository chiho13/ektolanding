import { BlogArticleVi } from "./BlogLayoutVi.jsx";
import { viStyles as s } from "./blog-styles-vi.js";

const slug = "live-translation-for-business-conferences";

const useCases = [
  "Hội nghị kinh doanh quốc tế",
  "Hội chợ thương mại và triển lãm",
  "Sự kiện dành cho nhà đầu tư và buổi ra mắt sản phẩm",
  "Hội nghị thượng đỉnh của ngành và các phiên thảo luận",
  "Cuộc họp của công ty toàn cầu",
  "Hội thảo đào tạo và sự kiện đối tác",
  "Hội nghị học thuật và nghiên cứu",
];

const attendeeBenefits = [
  "Theo dõi những diễn giả không trình bày bằng tiếng Anh.",
  "Hiểu rõ hơn các bài nói bằng tiếng Anh khi tiếng Anh là ngôn ngữ thứ hai của bạn.",
  "Đọc các ý chính bằng ngôn ngữ bạn muốn trong lúc diễn giả vẫn tiếp tục.",
  "Ghi chú tốt hơn trong những phiên chuyên sâu hoặc diễn ra nhanh.",
  "Tự tin hơn trong phần hỏi đáp và khi giao lưu kết nối.",
  "Nhận được nhiều giá trị hơn từ chuyến đi quốc tế và vé tham dự sự kiện.",
];

const organizerBenefits = [
  "Hỗ trợ người tham dự quốc tế dễ dàng hơn.",
  "Giúp các phiên dễ theo dõi hơn mà không cần thay đổi hình thức sự kiện.",
  "Cải thiện khả năng tiếp cận cho khán giả đa ngôn ngữ.",
  "Tăng sự hài lòng của người tham dự tại các sự kiện toàn cầu.",
  "Thêm một lớp ngôn ngữ thiết thực cho bài thuyết trình, phiên thảo luận và hội thảo.",
];

// Keep in sync with the FAQPage JSON-LD in vi/blog/live-translation-for-business-conferences/index.html.
const faqs = [
  {
    question: "Dịch trực tiếp cho hội nghị kinh doanh là gì?",
    answer:
      "Dịch trực tiếp chuyển lời nói thành văn bản đã dịch theo thời gian thực. Tại hội nghị, người tham dự có thể đọc bài nói bằng ngôn ngữ mình muốn trong khi diễn giả vẫn tiếp tục trình bày.",
  },
  {
    question: "Dịch trực tiếp có ích không nếu diễn giả đã nói tiếng Anh?",
    answer:
      "Có. Nhiều người tham dự hiểu được phần nào tiếng Anh nhưng vẫn thích đọc nội dung kinh doanh hoặc kỹ thuật bằng tiếng mẹ đẻ. Dịch trực tiếp có thể giảm sự mệt mỏi khi nghe và giúp các chi tiết dễ theo dõi hơn.",
  },
  {
    question: "Ai nên dùng dịch trực tiếp tại hội nghị?",
    answer:
      "Dịch trực tiếp hữu ích cho người đi công tác, nhóm làm việc quốc tế, ban tổ chức sự kiện, đơn vị triển lãm, sinh viên, nhà nghiên cứu và bất kỳ ai tham dự một phiên bằng ngôn ngữ mình chưa hiểu hết.",
  },
];

function BusinessConferenceTranslationPageVi() {
  return (
    <BlogArticleVi
      languages={[["en", "English", `/blog/${slug}/`], ["ja", "日本語", `/ja/blog/${slug}/`]]}
      ctaTitle="Theo dõi hội nghị sắp tới cùng ekto"
      ctaText="Dùng dịch trực tiếp để hiểu các bài thuyết trình, phiên thảo luận và phiên họp kinh doanh bằng ngôn ngữ phù hợp nhất với bạn."
    >
      <h1 className={s.h1}>Dịch trực tiếp cho hội nghị kinh doanh: hiểu mọi diễn giả</h1>
      <p className={`${s.p} mb-8`}>
        Hội nghị kinh doanh ngày càng mang tính quốc tế. Mọi người đi từ nước này sang nước khác để nghe ý tưởng mới, gặp gỡ đối tác, tìm khách hàng và học hỏi từ những người dẫn đầu ngành.
      </p>
      <p className={`${s.p} mb-10`}>
        Nhưng ngôn ngữ thường trở thành rào cản. Nhiều hội nghị không có phụ đề hay phiên dịch theo thời gian thực. Một số diễn giả không trình bày bằng tiếng Anh. Một số người tham dự hiểu tiếng Anh, nhưng chưa đủ để theo kịp những bài nói nhanh, chuyên sâu hoặc nhiều chi tiết. Dịch trực tiếp giúp giải quyết vấn đề này.
      </p>

      <section className={`mb-12 ${s.card}`}>
        <h2 className={s.h2}>Dịch trực tiếp là gì?</h2>
        <p className={`${s.p} mb-5`}>
          Dịch trực tiếp chuyển lời nói thành văn bản đã dịch theo thời gian thực. Tại một hội nghị kinh doanh, điều đó có nghĩa là người tham dự có thể đọc lời của diễn giả bằng ngôn ngữ mình hiểu rõ nhất trong khi phiên họp vẫn tiếp tục.
        </p>
        <p className={s.p}>
          Chẳng hạn, diễn giả có thể trình bày bằng tiếng Đức, tiếng Trung, tiếng Nhật, tiếng Pháp, tiếng Tây Ban Nha hoặc tiếng Ý. Với dịch trực tiếp, người tham dự có thể theo dõi bài nói bằng tiếng Việt, tiếng Anh hoặc một ngôn ngữ khác mà không phải chờ bản tóm tắt sau sự kiện.
        </p>
      </section>

      <section className="mb-12">
        <h2 className={s.h2}>Vấn đề ngôn ngữ tại các hội nghị quốc tế</h2>
        <p className={`${s.p} mb-5`}>
          Một hội nghị ở châu Âu, Trung Quốc, Nhật Bản, Hàn Quốc hay Mỹ Latinh có thể có những phiên rất hay nhưng không diễn ra bằng tiếng Anh. Nếu không có bản dịch, người tham dự không biết ngôn ngữ đó sẽ khó theo dõi các phiên này.
        </p>
        <p className={`${s.p} mb-5`}>
          Điều ngược lại cũng phổ biến. Nhiều sự kiện toàn cầu dùng tiếng Anh làm ngôn ngữ chính, nhưng nhiều người tham dự không phải là người bản ngữ. Họ có thể hiểu tiếng Anh hằng ngày, nhưng vẫn bỏ lỡ những ý quan trọng khi diễn giả nói nhanh, dùng thuật ngữ chuyên ngành hoặc có giọng lạ tai.
        </p>
        <p className={s.p}>
          Tại một sự kiện kinh doanh, bỏ lỡ chi tiết là chuyện đáng kể. Nó có thể dẫn đến ghi chú sơ sài hơn, ít câu hỏi hơn, kém tự tin hơn và nhận được ít giá trị hơn từ phiên họp.
        </p>
      </section>

      <section className="mb-12">
        <h2 className={s.h2}>Vì sao người tham dự dùng dịch trực tiếp</h2>
        <ul className={s.list}>
          {attendeeBenefits.map((benefit) => (
            <li key={benefit}>{benefit}</li>
          ))}
        </ul>
      </section>

      <section className="mb-12">
        <h2 className={s.h2}>Vì sao ban tổ chức nên cung cấp dịch trực tiếp</h2>
        <p className={`${s.p} mb-5`}>
          Dịch trực tiếp không chỉ hữu ích cho người tham dự. Nó còn giúp ban tổ chức mang lại trải nghiệm tốt hơn cho khách quốc tế. Một sự kiện đa ngôn ngữ dễ tham dự hơn, dễ được giới thiệu hơn và dễ tạo niềm tin hơn.
        </p>
        <ul className={s.list}>
          {organizerBenefits.map((benefit) => (
            <li key={benefit}>{benefit}</li>
          ))}
        </ul>
        <p className={`${s.p} mt-5`}>
          <a href="/for-event-organizers/" lang="en" hrefLang="en" className={s.link}>
            Thông tin dành cho ban tổ chức sự kiện (tiếng Anh)
          </a>
        </p>
      </section>

      <section className="mb-12">
        <h2 className={s.h2}>Dịch trực tiếp phát huy tốt nhất ở đâu</h2>
        <p className={`${s.p} mb-5`}>
          Dịch trực tiếp hữu ích ở bất cứ nơi nào mọi người cần hiểu lời nói qua rào cản ngôn ngữ. Nó đặc biệt có ích khi khán phòng mang tính quốc tế và nội dung quan trọng.
        </p>
        <ul className={s.list}>
          {useCases.map((useCase) => (
            <li key={useCase}>{useCase}</li>
          ))}
        </ul>
      </section>

      <section className="mb-12">
        <h2 className={s.h2}>Vì sao việc hiểu bằng tiếng mẹ đẻ lại quan trọng</h2>
        <p className={`${s.p} mb-5`}>
          Các bài nói tại hội nghị kinh doanh thường bao gồm chiến lược, dữ liệu thị trường, quy định, tài chính, chi tiết sản phẩm, thuật ngữ kỹ thuật và những phiên thảo luận diễn ra nhanh. Ngay cả người dùng thành thạo ngôn ngữ thứ hai cũng có thể mất mạch khi chủ đề dày đặc thông tin.
        </p>
        <p className={s.p}>
          Đọc bản dịch trực tiếp bằng ngôn ngữ bạn muốn giúp giảm công sức giải mã lời nói. Nó giúp bạn tập trung vào ý tưởng chứ không phải rào cản ngôn ngữ.
        </p>
      </section>

      <section className="mb-16">
        <h2 className={`${s.h2} mb-6`}>Câu hỏi thường gặp</h2>
        <div className="space-y-6">
          {faqs.map((faq) => (
            <section key={faq.question} className={s.card}>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{faq.question}</h3>
              <p className={s.p}>{faq.answer}</p>
            </section>
          ))}
        </div>
      </section>

      <section className="mb-16">
        <h2 className={s.h2}>Lời kết</h2>
        <p className={`${s.p} mb-5`}>
          Hội nghị quốc tế nên dễ hiểu hơn. Nếu địa điểm không cung cấp bản dịch, hoặc diễn giả trình bày bằng ngôn ngữ bạn chưa hiểu hết, dịch trực tiếp cho bạn một cách đơn giản để theo dõi phiên họp theo thời gian thực.
        </p>
        <p className={s.p}>
          Với người đi công tác, nhóm làm việc quốc tế và ban tổ chức sự kiện, dịch trực tiếp giúp các hội nghị toàn cầu hữu ích hơn, dễ tiếp cận hơn và có giá trị hơn.
        </p>
      </section>
    </BlogArticleVi>
  );
}

export default BusinessConferenceTranslationPageVi;
