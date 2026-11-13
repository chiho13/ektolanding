import { BlogArticleVi } from "./BlogLayoutVi.jsx";
import { viStyles as s } from "./blog-styles-vi.js";

const slug = "how-to-understand-lectures-in-a-foreign-language";

const tips = [
  {
    title: "Xem trước chủ đề bài giảng trước giờ học",
    body:
      "Trước giờ học, hãy lướt qua tên bài giảng, slide, danh sách tài liệu đọc hoặc ghi chú trong đề cương. Bạn chưa cần hiểu hết mọi thứ. Mục tiêu là nhận ra chủ đề, những từ vựng có khả năng xuất hiện và các tên riêng hay công thức có thể được nhắc đến sau đó.",
  },
  {
    title: "Nghe để nắm cấu trúc, đừng cố nghe từng từ",
    body:
      "Trong một bài giảng nhanh, cố dịch từng câu có thể khiến bạn bị tụt lại. Thay vào đó, hãy lắng nghe những cụm từ dẫn đường như “hôm nay chúng ta sẽ học”, “ý chính là”, “ví dụ” và “phần này sẽ có trong bài thi”. Cấu trúc giúp bạn không bị lạc ngay cả khi một vài chi tiết chưa rõ.",
  },
  {
    title: "Dùng phụ đề theo thời gian thực khi giảng viên đang nói",
    body:
      "Phụ đề theo thời gian thực cho sinh viên mang đến cách thứ hai để tiếp nhận lời nói. Nếu bạn lỡ một từ vì tốc độ, giọng nói hay tiếng ồn xung quanh, dòng phụ đề có thể giúp bạn bắt nhịp lại trước khi bài giảng chuyển sang ý tiếp theo.",
  },
  {
    title: "Dịch bài giảng ngay khi nó đang diễn ra",
    body:
      "Dịch trực tiếp cho bài giảng khác với việc dịch một cụm từ sau giờ học. Giá trị nằm ở tính tức thời: bạn theo được lời giải thích của giảng viên ngay khi nó còn đang diễn ra, điều đặc biệt hữu ích trong các lớp chuyên ngành, bài giảng của khách mời và hội thảo.",
  },
  {
    title: "Dùng công cụ dành cho cả bài giảng, không phải cho cụm từ ngắn",
    body:
      "Google Dịch hữu ích với từ đơn lẻ hoặc câu ngắn, nhưng bài giảng thì dài, liên tục và đầy ngữ cảnh. ekto được tạo ra cho những phiên dài tới 2 giờ, nên phù hợp hơn khi bạn cần phụ đề và bản dịch ổn định suốt cả buổi học.",
  },
  {
    title: "Chọn chỗ ngồi nghe rõ nhất, nhưng hãy chuẩn bị cho phòng học không lý tưởng",
    body:
      "Hãy ngồi gần hơn khi có thể, nhưng không phải lúc nào bạn cũng chọn được chỗ. Giảng đường lớn, giảng viên nói nhỏ, tiếng trò chuyện bên cạnh và khoảng cách tới người nói đều khiến việc nghe khó hơn. ekto được thiết kế cho phòng học thực tế và có thể dịch lời nói ngay cả khi bạn ngồi gần cuối lớp.",
  },
  {
    title: "Ghi lại ý chính, đừng chép từng câu",
    body:
      "Ghi chú nên giúp bạn học về sau, chứ không nên biến thành một bản chép lời mà bạn phải chật vật theo kịp. Hãy tập trung vào định nghĩa, ví dụ, công thức, hạn nộp bài, những cụm từ được lặp lại và bất cứ điều gì giảng viên nhấn mạnh.",
  },
  {
    title: "Lưu bản ghi văn bản để xem lại sau giờ học",
    body:
      "Phần căng thẳng nhất của bài giảng bằng ngoại ngữ thường đến sau đó: bạn nhớ chủ đề nhưng không nhớ chính xác lời giải thích. ekto lưu bản ghi văn bản vào lịch sử, để bạn xem lại buổi học, tra những từ chưa quen và bổ sung chỗ trống trong ghi chú trước kỳ thi hay bài tập.",
  },
  {
    title: "Biến mỗi bản ghi thành một danh sách từ vựng",
    body:
      "Sau giờ học, hãy gom những từ xuất hiện lặp đi lặp lại. Thêm định nghĩa ngắn bằng ngôn ngữ của bạn và một ví dụ lấy từ bài giảng. Theo thời gian, những thuật ngữ học thuật ấy sẽ không còn là rào cản mà trở nên quen thuộc.",
  },
];

// Keep in sync with the FAQPage JSON-LD in vi/blog/how-to-understand-lectures-in-a-foreign-language/index.html.
const faqs = [
  {
    question: "Google Dịch có giúp được khi nghe giảng không?",
    answer:
      "Google Dịch có thể giúp với từ đơn lẻ và cụm từ ngắn, nhưng không lý tưởng để làm công cụ chính cho cả một bài giảng. Du học sinh thường cần nghe liên tục, phụ đề theo thời gian thực, dịch trực tiếp và một bản ghi văn bản đã lưu để xem lại sau đó.",
  },
  {
    question: "Cách tốt nhất để theo kịp một bài giảng bằng ngôn ngữ khác là gì?",
    answer:
      "Cách tốt nhất là chuẩn bị từ vựng quan trọng trước giờ học, dùng phụ đề theo thời gian thực hoặc dịch trực tiếp trong giờ học, ghi lại các ý chính và xem lại bản ghi văn bản sau giờ học.",
  },
  {
    question: "Vì sao bài giảng khó hơn trò chuyện thông thường?",
    answer:
      "Bài giảng khó hơn vì dài hơn, nhanh hơn, trang trọng hơn và thường đầy từ vựng chuyên ngành. Bạn cũng ít có cơ hội ngắt lời để nhờ người nói nhắc lại.",
  },
];

function ForeignLanguageLecturesPageVi() {
  return (
    <BlogArticleVi
      languages={[["en", "English", `/blog/${slug}/`], ["ja", "日本語", `/ja/blog/${slug}/`], ["ko", "한국어", `/ko/blog/${slug}/`]]}
      ctaTitle="Theo dõi bài giảng sắp tới cùng ekto"
      ctaText="Dùng phụ đề trực tiếp cho phiên dài, dịch theo thời gian thực và lịch sử bản ghi văn bản đã lưu cho bài giảng, hội thảo và việc du học."
    >
      <figure className="mb-10 overflow-hidden rounded-2xl bg-white border border-slate-200">
        <img
          src="/blog/foreign-language-lecture-illustration.png"
          alt="Hình minh họa một giáo viên đang giải thích biểu đồ bài giảng trước bảng trong lớp học"
          className="w-full max-h-[520px] object-contain p-4 sm:p-8"
        />
      </figure>

      <h1 className={s.h1}>Cách hiểu bài giảng bằng ngoại ngữ: 9 mẹo cho du học sinh</h1>
      <p className={`${s.p} mb-8`}>
        Bạn đang ngồi trong một giảng đường ở nước ngoài. Giảng viên nói nhanh, slide đầy những thuật ngữ lạ, và khi bạn vừa dịch xong một câu trong đầu thì cả lớp đã chuyển sang ý tiếp theo. Đó mới là vấn đề thật sự của bài giảng bằng ngoại ngữ: bạn không chỉ nghe, mà cùng lúc phải nghe, dịch, ghi chú và cố không bị tụt lại.
      </p>
      <p className={`${s.p} mb-10`}>
        Nếu bạn đang băn khoăn làm sao để hiểu bài giảng bằng ngoại ngữ, những mẹo nghe giảng khi du học dưới đây sẽ giúp bạn theo kịp lớp theo thời gian thực và ôn lại sau đó ít căng thẳng hơn.
      </p>

      <section className={`mb-12 ${s.card}`}>
        <h2 className={s.h2}>Vì sao bài giảng bằng ngoại ngữ lại khó đến vậy</h2>
        <p className={`${s.p} mb-5`}>
          Trong trò chuyện hằng ngày, bạn thường có khoảng trống để dừng lại, hỏi lại hoặc đoán theo ngữ cảnh. Bài giảng thì khác. Giảng viên có thể giới thiệu một lý thuyết, định nghĩa một thuật ngữ chuyên môn, chỉ vào biểu đồ, trả lời một sinh viên rồi tiếp tục mà không chờ bạn bắt kịp từng từ.
        </p>
        <p className={`${s.p} mb-5`}>
          Điều này đặc biệt khó trong sinh học, luật, kinh doanh, kỹ thuật, y khoa và những môn mà bỏ lỡ một từ có thể làm đổi nghĩa cả năm phút tiếp theo. Từ điển thông thường hay ứng dụng dịch nhanh có thể giúp sau đó, nhưng không giải quyết được vấn đề ngay trong lớp học.
        </p>
        <p className={s.p}>
          Ứng dụng nghe giảng tốt nhất cho du học sinh nên giúp bạn theo kịp lớp khi bài giảng còn đang diễn ra, rồi để lại cho bạn thứ gì đó hữu ích để ôn tập về sau.
        </p>
      </section>

      <section className="mb-12">
        <h2 className={`${s.h2} mb-6`}>9 mẹo thực tế để hiểu bài giảng bằng ngoại ngữ</h2>
        <ol className="list-decimal pl-6 space-y-7 text-lg leading-8 text-slate-700">
          {tips.map((tip) => (
            <li key={tip.title}>
              <strong className="text-slate-900">{tip.title}</strong>
              <p className="mt-2">{tip.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mb-12">
        <h2 className={s.h2}>Vì sao ekto hữu ích trong những bài giảng thực tế</h2>
        <p className={`${s.p} mb-5`}>
          ekto được tạo ra cho phụ đề và dịch trực tiếp khi gặp mặt, nên hợp với cách bài giảng thật sự diễn ra. Bạn mở ứng dụng, theo dõi giảng viên qua văn bản trực tiếp hoặc phụ đề dịch, và tiếp tục nghe suốt một buổi học dài thay vì phải khởi động lại hết lần này đến lần khác một công cụ dịch cụm từ ngắn.
        </p>
        <p className={`${s.p} mb-5`}>
          Khác biệt này rõ nhất trong lớp học thực tế: một buổi hội thảo 90 phút, một bài giảng hai giờ, hay buổi nói chuyện của khách mời khi bạn ngồi gần cuối phòng. ekto được thiết kế cho phiên dài tới 2 giờ, thu lời nói từ xa và lưu lịch sử bản ghi văn bản, để bài giảng không biến mất khi tan lớp.
        </p>
        <p className={s.p}>
          Nếu bạn đang so sánh các công cụ, hãy đọc thêm hướng dẫn của chúng tôi về{" "}
          <a href="/vi/blog/top-5-best-live-caption-apps-for-lectures/" className={s.link}>
            các ứng dụng phụ đề trực tiếp tốt nhất cho bài giảng
          </a>
          .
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
        <p className={s.p}>
          Hiểu bài giảng bằng ngoại ngữ không phải là chuyện trở nên thông thạo chỉ sau một đêm. Đó là việc giảm bớt số thứ bạn phải xử lý cùng một lúc. Hãy chuẩn bị chủ đề, nghe để nắm cấu trúc, dùng phụ đề theo thời gian thực hoặc dịch trực tiếp trong giờ học và xem lại bản ghi văn bản đã lưu sau đó. Với cách làm phù hợp, mỗi bài giảng sẽ dễ theo dõi hơn và dễ ôn tập hơn.
        </p>
      </section>
    </BlogArticleVi>
  );
}

export default ForeignLanguageLecturesPageVi;
