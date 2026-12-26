import { locales } from "../i18n/locales.js"

const entries = {
  en: {
    category: "International students",
    title: "How to translate a university lecture in real time on iPhone",
    description: "Keep translated captions on screen while you take notes. See how to add terms from a slide to ekto and check a figure you heard in an economics lecture.",
  },
  ko: {
    category: "유학 생활",
    title: "영어 강의를 들을 때 아이폰에 한국어 자막 띄우는 법",
    description: "수업 전에 ekto에 전공 용어를 등록하고 강의 중에는 메모 앱에서 자막을 보며 필기해 보세요. 경제학 수업을 예로 들어 헷갈리기 쉬운 숫자를 어떻게 적고 확인하는지 살펴봅니다.",
  },
  "zh-hans": {
    category: "留学课堂",
    title: "用 iPhone 听英文课，边看中文字幕边记笔记",
    description: "上课前用 ekto 扫描课件里的专业术语，上课时让中文字幕浮在备忘录上方。以经济学课上的失业率为例，看看怎么记下关键数字，课后再核对原文。",
  },
  ja: {
    category: "留学先の授業",
    title: "英語の講義に日本語字幕を付けて、iPhoneでノートを取る方法",
    description: "講義スライドから専門用語をektoに登録し、メモアプリの上に日本語字幕を表示する手順を紹介します。経済学の授業を例に、数字の聞き違いを防ぐコツも解説します。",
  },
  vi: {
    category: "Góc du học sinh",
    title: "Cách dịch bài giảng tiếng Anh và ghi chép ngay trên iPhone",
    description: "Xem phụ đề tiếng Việt trong khi ghi bài trên iPhone. Làm thử với một đoạn bài giảng kinh tế, từ lúc thêm thuật ngữ vào ekto đến khi kiểm tra lại số liệu.",
  },
}

export const lectureGuide = Object.fromEntries(
  Object.entries(entries).map(([code, entry]) => {
    const locale = locales.find(item => item.code === code)
    return [code, { ...entry, locale, href: `${locale.path}blog/how-to-translate-lectures-on-iphone/` }]
  })
)
