import { BlogArticleVi } from "./BlogLayoutVi.jsx";
import { viStyles as s } from "./blog-styles-vi.js";

const slug = "live-captions-for-deaf-hard-of-hearing-events";

const everydaySituations = [
  "Bữa tối với bạn bè hoặc gia đình, nhất là khi mọi người nói chuyện qua lại quanh bàn.",
  "Bài giảng, buổi nói chuyện, buổi gặp gỡ và buổi lễ nhà thờ, nơi người nói không ở gần bạn.",
  "Buổi khám bệnh, phòng khám và quầy lễ tân, nơi từng chi tiết đều quan trọng.",
  "Sân bay, khách sạn, quầy dịch vụ du lịch và những nơi công cộng đông đúc khác.",
  "Hội nghị, chuyến tham quan, hội thảo và sự kiện cộng đồng có nhiều người nói thay phiên nhau.",
];

function DeafHardOfHearingCaptionsPageVi() {
  return (
    <BlogArticleVi
      languages={[["en", "English", `/blog/${slug}/`], ["ja", "日本語", `/ja/blog/${slug}/`]]}
      ctaTitle="Dùng ekto để tự chủ trong những cuộc trò chuyện ngoài đời"
      ctaText="Theo dõi lời nói và trả lời trong những cuộc trò chuyện ngoài đời thực, từ bữa tối và buổi hẹn đến sân bay, khách sạn, bài giảng và sự kiện."
    >
      <h1 className={s.h1}>Phụ đề trực tiếp cho người Điếc và người nghe kém tại các sự kiện gặp mặt</h1>
      <p className={`${s.p} mb-8`}>
        Phụ đề trực tiếp không chỉ dành cho cuộc gọi video. Chúng còn giúp người Điếc và người nghe kém theo dõi những gì đang được nói ở những nơi ngoài đời thực: trong bữa tối, trong bài giảng, tại buổi khám bệnh, ở sân bay, tại quầy lễ tân khách sạn hay trong một phòng sự kiện đông người.
      </p>
      <p className={`${s.p} mb-10`}>
        Mục tiêu rất đơn giản: giúp bạn tự chủ và tự tin trong cuộc sống hằng ngày.
      </p>

      <figure className="mb-12 overflow-hidden rounded-2xl bg-white border border-slate-200">
        <img
          src="/blog/bigreply.png"
          alt="iPhone hiển thị phụ đề trực tiếp cho một câu hỏi trong bữa tối và dòng chữ Type Reply trả lời “medium rare”"
          className="w-full max-h-[560px] object-contain"
        />
      </figure>

      <section className={`mb-12 ${s.card}`}>
        <h2 className={s.h2}>Phụ đề trực tiếp làm được gì</h2>
        <p className={`${s.p} mb-5`}>
          Phụ đề trực tiếp chuyển lời nói thành văn bản đọc được theo thời gian thực. Thay vì đoán xem ai đó vừa nói gì, bạn có thể đọc từng lời trong khi cuộc trò chuyện vẫn tiếp tục.
        </p>
        <p className={s.p}>
          Điều này hữu ích khi người ta nói nhanh, phòng ồn, người nói ở xa, hoặc khi bạn cần thêm một cách nữa để theo dõi cuộc trò chuyện.
        </p>
      </section>

      <section className="mb-12">
        <h2 className={s.h2}>Vì sao phụ đề từ khoảng cách xa lại quan trọng</h2>
        <p className={`${s.p} mb-5`}>
          Nhiều cuộc trò chuyện quan trọng không diễn ra mặt đối mặt bên một chiếc bàn yên tĩnh. Chúng diễn ra từ phía bên kia bàn ăn, từ bục giảng của giảng đường, sau quầy khách sạn, hay từ một bác sĩ đứng cách bạn vài bước.
        </p>
        <p className={s.p}>
          ekto có thể giúp thu lời nói từ phía bên kia bàn hoặc phòng khi điều kiện cho phép. Điều đó quan trọng vì khoảng cách là một trong những lý do thường ngày khiến người ta bỏ lỡ chi tiết, ngay cả khi đang rất chú ý.
        </p>
      </section>

      <section className="mb-12">
        <h2 className={s.h2}>Những nơi thường ngày mà phụ đề trực tiếp giúp ích</h2>
        <ul className={s.list}>
          {everydaySituations.map((situation) => (
            <li key={situation}>{situation}</li>
          ))}
        </ul>
      </section>

      <section className="mb-12">
        <h2 className={s.h2}>Tự chủ trong những cuộc trò chuyện hằng ngày</h2>
        <p className={`${s.p} mb-5`}>
          Bỏ lỡ lời nói có thể khiến người ta cảm thấy bị đứng ngoài, ngay cả trong những khoảnh khắc bình thường. Người phục vụ hỏi một câu. Một người bạn kể chuyện. Bác sĩ giải thích bước tiếp theo. Nhân viên sân bay thông báo thay đổi. Khi bỏ lỡ lời nói, bạn cũng có thể bỏ lỡ cơ hội đáp lại.
        </p>
        <p className={s.p}>
          Phụ đề trực tiếp nhanh giúp những khoảnh khắc ấy dễ xử lý hơn. Chúng cho bạn thêm ngữ cảnh và thêm thời gian để trả lời, để bạn tự đưa ra quyết định mà không phải chờ người khác giải thích lại điều vừa được nói.
        </p>
      </section>

      <section className="mb-12">
        <h2 className={s.h2}>Type Reply giúp bạn trả lời rõ ràng</h2>
        <p className={`${s.p} mb-5`}>
          Hiểu lời nói mới chỉ là một nửa của cuộc trò chuyện. Đôi khi bạn còn cần một cách đơn giản để trả lời. Type Reply cho phép bạn gõ câu trả lời bằng chữ lớn rồi lật màn hình để người đối diện đọc được.
        </p>
        <p className={s.p}>
          Tính năng này hữu ích ở nhà hàng, phòng khám, quầy khách sạn, quầy sân bay, phòng ồn và những tình huống khác mà một câu trả lời rõ ràng bằng chữ dễ hơn là phải nhắc đi nhắc lại.
        </p>
      </section>

      <section className="mb-12">
        <h2 className={s.h2}>Một công cụ hữu ích, không thay thế cho sự hỗ trợ bắt buộc</h2>
        <p className={s.p}>
          ekto có thể giúp ích trong nhiều tình huống thường ngày, nhưng không thay thế phiên dịch viên chuyên nghiệp, dịch vụ phụ đề CART, máy trợ thính, tư vấn y khoa hay các dịch vụ trợ năng mà pháp luật yêu cầu. Trong những bối cảnh y tế, pháp lý, giáo dục hoặc công việc quan trọng, hãy dùng hình thức hỗ trợ phù hợp với tình huống và quyền của bạn.
        </p>
      </section>
    </BlogArticleVi>
  );
}

export default DeafHardOfHearingCaptionsPageVi;
