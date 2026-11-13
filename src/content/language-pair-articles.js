import { APP_STORE_URL, getBlogPath, getLocale } from "../i18n/locales.js";

// Articles about one spoken-language pair (for example Korean speech read in Vietnamese).
// Each article is written per reader language; every version shares the same slug, layout
// (LanguagePairArticlePage.jsx) and HTML shell. To add another pair, add a slug here, an HTML
// shell per language, and the matching Rollup inputs in vite.config.js.

// Example sentences are the same in every version; only the situation labels are localized.
const koreanVietnamesePhrases = [
  {
    source: "오늘 작업 일정을 다시 설명해 드릴게요.",
    target: "Tôi sẽ giải thích lại lịch làm việc hôm nay.",
    en: "Let me explain today’s work schedule again.",
  },
  {
    source: "숙제는 다음 주 월요일까지 제출하세요.",
    target: "Hãy nộp bài tập trước thứ Hai tuần sau.",
    en: "Please hand in the homework by next Monday.",
  },
  {
    source: "어디가 아프세요? 언제부터 아팠어요?",
    target: "Bạn đau ở đâu? Bạn bị đau từ khi nào?",
    en: "Where does it hurt? When did the pain start?",
  },
  {
    source: "저녁은 드셨어요? 주말에 같이 식사해요.",
    target: "Bạn ăn tối chưa? Cuối tuần mình cùng đi ăn nhé.",
    en: "Have you had dinner? Let’s eat together this weekend.",
  },
];

const japaneseVietnamesePhrases = [
  {
    source: "今日の作業の手順をもう一度説明します。",
    target: "Tôi sẽ giải thích lại quy trình làm việc hôm nay.",
    en: "Let me explain today’s work procedure again.",
  },
  {
    source: "宿題は来週の月曜日までに提出してください。",
    target: "Hãy nộp bài tập trước thứ Hai tuần sau.",
    en: "Please hand in the homework by next Monday.",
  },
  {
    source: "どこが痛いですか。いつから痛みますか。",
    target: "Bạn đau ở đâu? Bạn bị đau từ khi nào?",
    en: "Where does it hurt? When did the pain start?",
  },
  {
    source: "この書類に住所と名前を書いてください。",
    target: "Vui lòng ghi địa chỉ và họ tên vào giấy tờ này.",
    en: "Please write your address and name on this form.",
  },
];

const articles = {
  "korean-to-vietnamese-live-translation": {
    date: "2026-11-13",
    source: "ko",
    target: "vi",
    phrases: koreanVietnamesePhrases,
    versions: {
      en: {
        title: "Korean to Vietnamese Live Translation for Classes, Work and Conversations",
        description: "Read Korean speech in Vietnamese as it is spoken. How to set up Korean-to-Vietnamese live translation on iPhone for classes, workplaces, appointments and family conversations.",
        category: "Korean → Vietnamese",
        copy: {
          languageLabel: "Article language",
          allArticles: "All articles",
          download: "Download",
          byline: "ekto team",
          dateLabel: "November 13, 2026",
          intro: [
            "A Korean teacher explains the homework, a team leader runs through the day’s schedule, a doctor asks when the pain started. If Vietnamese is the language you understand best, you need the meaning while the person is still speaking, not after the moment has passed.",
            "This guide explains how to set up Korean-to-Vietnamese live translation in ekto on iPhone, where it helps most, and what to check in a translation between two languages that handle politeness very differently.",
          ],
          summary: {
            title: "Korean speech in, Vietnamese text out",
            body: "Choose Korean as the source language and Vietnamese as the target. ekto listens through the iPhone microphone and shows continuous Vietnamese captions while the speaker keeps talking. For a conversation where both people speak, use Two-Way Mode so each side is translated for the other.",
          },
          situations: {
            title: "Where Korean-to-Vietnamese translation helps",
            intro: "The same setup works anywhere a Korean speaker and a Vietnamese reader are in the same room.",
            items: [
              ["Korean language classes and university lectures", "Vietnamese students in Korea can read the lecturer’s explanation in Vietnamese during class and save the transcript to review vocabulary afterward."],
              ["Workplaces and safety briefings", "Follow schedules, instructions and announcements given in Korean. Details such as times, quantities and safety steps are easier to confirm when you can read them."],
              ["Clinics, banks and public offices", "Read questions and instructions as they are asked, then answer with Two-Way Mode or by showing typed text."],
              ["Multicultural families", "Everyday talk with Korean in-laws, a child’s teacher or neighbours becomes easier to follow when each person can speak their own language."],
              ["Korean visitors and businesses in Vietnam", "A Korean speaker can talk normally while Vietnamese colleagues, partners or guides read along in Vietnamese."],
            ],
          },
          steps: {
            title: "How to set up Korean to Vietnamese in ekto",
            items: [
              ["Choose the direction", "Open ekto on iPhone and set Korean as the source language and Vietnamese as the target. The source is the language entering the microphone; the target is the language you want to read."],
              ["Place the iPhone where it can hear the speaker", "Put the phone on the desk or hold it toward the person speaking. ekto can pick up speech from across a room when conditions allow, but distance and background noise affect accuracy."],
              ["Tap once and read along", "Vietnamese captions keep updating while the Korean speaker continues, so there is no need to press a button for every sentence. A live session can run for up to two hours with a subscription."],
              ["Switch to Two-Way Mode for a conversation", "When both people need to speak, Two-Way Mode translates Korean into Vietnamese and Vietnamese into Korean in the same conversation."],
              ["Save the transcript", "Keep the text to check a word, a time or an instruction later. ekto does not store the audio."],
            ],
          },
          examples: {
            title: "Example Korean sentences and their Vietnamese translations",
            intro: "These pairs show the kind of sentence you might hear. Actual translations depend on what is said and on the context.",
            sourceLabel: "Spoken in Korean",
            targetLabel: "Read in Vietnamese",
            meaningLabel: "Meaning",
            situations: ["At work", "In class", "At a clinic", "With family"],
          },
          check: {
            title: "What to check in a Korean-to-Vietnamese translation",
            paragraphs: [
              "Korean marks politeness with verb endings and honorific forms. Vietnamese marks it with pronouns that depend on age and relationship, such as anh, chị, em, cô or chú. A translation often uses a neutral word like bạn or tôi where a Vietnamese speaker would choose something more specific, so read for meaning and do not take the pronoun as a sign of rudeness.",
              "Korean sentences often leave out the subject. If it is unclear who should do something, ask the speaker to say it again with the person’s name. Double-check names, numbers, dates, addresses and medicine doses, and add recurring names or technical terms as custom words.",
              "For medical, legal or contract matters, use a professional interpreter. Live translation helps you follow and respond in everyday situations; it does not replace an official interpreter where one is required.",
            ],
          },
          faqTitle: "Frequently asked questions",
          faqs: [
            ["Can I read Vietnamese while someone speaks Korean?", "Yes. Set Korean as the source language and Vietnamese as the target in ekto. Vietnamese captions appear while the person is speaking. An internet connection and microphone access are required."],
            ["Can ekto translate Vietnamese into Korean as well?", "Yes. Choose Vietnamese as the source and Korean as the target, or use Two-Way Mode to translate both sides of a conversation."],
            ["How long can a Korean class or meeting be?", "Translation runs continuously after one tap. With a subscription, each live session supports up to two hours, and you can start a new session afterward."],
            ["Does ekto keep a recording of the conversation?", "No audio is stored. You can save the text transcript to review later."],
          ],
          cta: {
            title: "Try Korean to Vietnamese in your next class or meeting",
            body: "Set Korean as the source and Vietnamese as the target, then tap once to start reading.",
            button: "Download ekto on the App Store",
            note: "Free to download · Unlimited use requires a subscription",
          },
          related: ["If you study in Korean, read our ", "guide to understanding lectures in a foreign language", "."],
        },
      },
      ko: {
        title: "한국어→베트남어 실시간 번역: 수업·업무·일상 대화에서 사용하는 방법",
        description: "한국어로 말하면 베트남어 자막으로 바로 읽을 수 있습니다. 수업, 직장, 병원, 가족 대화에서 아이폰으로 한국어→베트남어 실시간 번역을 설정하는 방법을 알아보세요.",
        category: "한국어 → 베트남어",
        copy: {
          languageLabel: "글 언어 선택",
          allArticles: "전체 글",
          download: "앱 다운로드",
          byline: "ekto 팀",
          dateLabel: "2026년 11월 13일",
          intro: [
            "한국어 수업에서 숙제를 안내할 때, 현장에서 오늘 작업 일정을 설명할 때, 진료실에서 증상을 물어볼 때. 듣는 사람이 베트남어를 가장 편하게 이해한다면, 말이 끝난 뒤가 아니라 말하는 동안 뜻이 전달되어야 합니다.",
            "이 글에서는 아이폰용 ekto에서 한국어→베트남어 실시간 번역을 설정하는 방법과 잘 맞는 상황, 그리고 높임 표현이 서로 다른 두 언어 사이의 번역에서 확인할 점을 소개합니다.",
          ],
          summary: {
            title: "한국어로 말하고, 베트남어로 읽습니다",
            body: "입력 언어를 한국어, 번역 언어를 베트남어로 선택하세요. ekto가 아이폰 마이크로 말을 듣고, 말이 이어지는 동안 베트남어 자막을 계속 보여 줍니다. 두 사람이 서로 말하는 대화라면 양방향 모드로 양쪽의 말을 모두 번역할 수 있습니다.",
          },
          situations: {
            title: "한국어→베트남어 번역이 도움이 되는 상황",
            intro: "한국어로 말하는 사람과 베트남어로 읽는 사람이 같은 공간에 있다면 같은 방법으로 사용할 수 있습니다.",
            items: [
              ["한국어 수업과 대학 강의", "베트남 유학생이 수업 중에 설명을 베트남어로 읽고, 저장한 기록으로 수업 뒤에 단어를 복습할 수 있습니다."],
              ["직장과 안전 교육", "한국어로 전달되는 일정, 작업 지시, 공지를 따라갈 수 있습니다. 시간, 수량, 안전 수칙은 글로 읽으면 확인하기 쉽습니다."],
              ["병원, 은행, 관공서", "질문과 안내를 듣는 즉시 읽고, 양방향 모드나 입력한 글을 보여 주는 방식으로 답할 수 있습니다."],
              ["다문화 가정", "가족, 아이의 선생님, 이웃과 나누는 일상 대화에서 각자 편한 언어로 말할 수 있습니다."],
              ["베트남 출장과 현지 업무", "한국어로 평소처럼 말하면 베트남 동료, 거래처, 가이드가 베트남어로 읽을 수 있습니다."],
            ],
          },
          steps: {
            title: "ekto에서 한국어→베트남어 설정하기",
            items: [
              ["번역 방향 선택", "아이폰에서 ekto를 열고 입력 언어를 한국어, 번역 언어를 베트남어로 선택합니다. 입력 언어는 마이크로 들어오는 말이고, 번역 언어는 화면에서 읽을 언어입니다."],
              ["말하는 사람의 목소리가 잘 들리는 곳에 아이폰 두기", "책상 위에 놓거나 말하는 사람 쪽으로 향하게 하세요. 조건이 맞으면 조금 떨어진 자리의 말도 인식하지만, 거리와 주변 소음이 정확도에 영향을 줍니다."],
              ["한 번 탭하고 읽기", "한국어로 말이 이어지는 동안 베트남어 자막이 계속 갱신되므로 문장마다 버튼을 누를 필요가 없습니다. 구독 시 한 세션은 최대 2시간까지 지원합니다."],
              ["대화할 때는 양방향 모드로 전환", "두 사람이 번갈아 말할 때는 양방향 모드가 한국어는 베트남어로, 베트남어는 한국어로 번역합니다."],
              ["텍스트 기록 저장", "단어, 시간, 안내 사항을 나중에 다시 확인할 수 있도록 기록을 저장하세요. ekto는 오디오를 보관하지 않습니다."],
            ],
          },
          examples: {
            title: "한국어 문장과 베트남어 번역 예시",
            intro: "실제로 자주 쓰는 문장의 예입니다. 실제 번역은 말한 내용과 문맥에 따라 달라질 수 있습니다.",
            sourceLabel: "한국어로 말하기",
            targetLabel: "베트남어로 읽기",
            situations: ["직장에서", "수업에서", "병원에서", "가족과 함께"],
          },
          check: {
            title: "한국어→베트남어 번역에서 확인할 점",
            paragraphs: [
              "한국어는 어미와 높임말로 예의를 표현하고, 베트남어는 나이와 관계에 따라 달라지는 호칭(anh, chị, em, cô, chú 등)으로 표현합니다. 번역에서는 bạn, tôi 같은 중립적인 표현이 자주 쓰이므로, 듣는 사람에게 다소 딱딱하게 보일 수 있습니다. 중요한 자리에서는 상대의 이름이나 호칭을 문장에 넣어 말해 보세요.",
              "한국어는 주어를 자주 생략합니다. “내일까지 보내 주세요”보다 “민 씨가 내일 오전까지 보고서를 보내 주세요”처럼 누가, 무엇을, 언제까지인지 분명하게 말하면 번역도 명확해집니다. 문장은 짧게 끊어 말하고, 이름·숫자·날짜·주소·약 복용량은 한 번 더 확인하세요. 자주 쓰는 이름이나 전문 용어는 사용자 지정 단어로 추가할 수 있습니다.",
              "진료, 법률, 계약처럼 중요한 사안에서는 전문 통역사를 이용하세요. 실시간 번역은 일상적인 상황에서 서로의 말을 이해하고 답하도록 돕는 도구이며, 공식 통역이 필요한 자리를 대신하지 않습니다.",
            ],
          },
          faqTitle: "자주 묻는 질문",
          faqs: [
            ["한국어로 말하는 동안 베트남어 번역을 볼 수 있나요?", "네. ekto에서 입력 언어를 한국어, 번역 언어를 베트남어로 선택하면 말하는 동안 베트남어 자막이 표시됩니다. 인터넷 연결과 마이크 접근 권한이 필요합니다."],
            ["베트남어를 한국어로도 번역할 수 있나요?", "네. 입력 언어를 베트남어, 번역 언어를 한국어로 선택하거나, 양방향 모드로 대화 양쪽의 말을 모두 번역할 수 있습니다."],
            ["수업이나 회의가 길어도 사용할 수 있나요?", "한 번 탭하면 번역이 계속 이어집니다. 구독 시 한 세션은 최대 2시간까지 지원하며, 이후 새 세션을 시작할 수 있습니다."],
            ["대화 내용이 녹음되어 저장되나요?", "오디오는 보관하지 않습니다. 텍스트 기록은 저장해 두고 나중에 다시 볼 수 있습니다."],
          ],
          cta: {
            title: "다음 수업이나 회의에서 한국어→베트남어 번역을 사용해 보세요",
            body: "입력 언어를 한국어, 번역 언어를 베트남어로 선택하고 한 번 탭하면 시작됩니다.",
            button: "App Store에서 ekto 다운로드",
            note: "무료 다운로드 · 무제한 이용은 구독이 필요합니다",
          },
          related: ["외국어 강의를 듣는 방법은 ", "외국어 강의를 이해하는 방법", " 글에서 더 알아보세요."],
        },
      },
      vi: {
        title: "Dịch trực tiếp tiếng Hàn sang tiếng Việt cho lớp học, công việc và trò chuyện",
        description: "Đọc lời nói tiếng Hàn bằng tiếng Việt ngay khi người ta đang nói. Cách thiết lập dịch trực tiếp tiếng Hàn sang tiếng Việt trên iPhone cho lớp học, nơi làm việc, buổi hẹn và chuyện gia đình.",
        category: "Tiếng Hàn → Tiếng Việt",
        copy: {
          languageLabel: "Ngôn ngữ bài viết",
          allArticles: "Tất cả bài viết",
          download: "Tải về",
          byline: "Nhóm ekto",
          dateLabel: "Ngày 13 tháng 11 năm 2026",
          intro: [
            "Giáo viên tiếng Hàn dặn bài tập về nhà, tổ trưởng phổ biến lịch làm việc trong ngày, bác sĩ hỏi bạn đau từ khi nào. Nếu tiếng Việt là ngôn ngữ bạn hiểu rõ nhất, bạn cần nắm được ý ngay khi người ta còn đang nói, chứ không phải sau khi câu chuyện đã trôi qua.",
            "Bài viết này hướng dẫn cách thiết lập dịch trực tiếp tiếng Hàn sang tiếng Việt bằng ekto trên iPhone, những tình huống hữu ích nhất và những điều cần kiểm tra khi dịch giữa hai ngôn ngữ có cách thể hiện sự lịch sự rất khác nhau.",
          ],
          summary: {
            title: "Nghe tiếng Hàn, đọc tiếng Việt",
            body: "Chọn tiếng Hàn làm ngôn ngữ nguồn và tiếng Việt làm ngôn ngữ đích. ekto nghe qua micrô của iPhone và hiển thị phụ đề tiếng Việt liên tục trong khi người nói vẫn tiếp tục. Với cuộc trò chuyện mà cả hai bên cùng nói, hãy dùng Two-Way Mode để lời của mỗi bên được dịch cho bên kia.",
          },
          situations: {
            title: "Dịch tiếng Hàn sang tiếng Việt hữu ích ở đâu",
            intro: "Cùng một cách thiết lập dùng được ở bất cứ nơi nào có người nói tiếng Hàn và người đọc tiếng Việt trong cùng một phòng.",
            items: [
              ["Lớp tiếng Hàn và bài giảng đại học", "Du học sinh Việt Nam tại Hàn Quốc có thể đọc lời giảng bằng tiếng Việt ngay trong giờ học và lưu bản ghi văn bản để ôn từ vựng sau đó."],
              ["Nơi làm việc và buổi hướng dẫn an toàn", "Theo kịp lịch làm việc, chỉ dẫn và thông báo bằng tiếng Hàn. Những chi tiết như giờ giấc, số lượng và quy tắc an toàn dễ xác nhận hơn khi bạn đọc được chúng."],
              ["Phòng khám, ngân hàng và cơ quan hành chính", "Đọc câu hỏi và hướng dẫn ngay khi được hỏi, rồi trả lời bằng Two-Way Mode hoặc đưa dòng chữ đã gõ cho người đối diện xem."],
              ["Gia đình đa văn hóa", "Những câu chuyện hằng ngày với gia đình bên chồng hoặc bên vợ người Hàn, giáo viên của con hay hàng xóm sẽ dễ theo dõi hơn khi mỗi người được nói bằng ngôn ngữ của mình."],
              ["Làm việc với người Hàn tại Việt Nam", "Sếp, đồng nghiệp hay khách người Hàn cứ nói bình thường, còn bạn đọc theo bằng tiếng Việt."],
            ],
          },
          steps: {
            title: "Cách thiết lập tiếng Hàn sang tiếng Việt trong ekto",
            items: [
              ["Chọn chiều dịch", "Mở ekto trên iPhone, chọn tiếng Hàn làm ngôn ngữ nguồn và tiếng Việt làm ngôn ngữ đích. Ngôn ngữ nguồn là tiếng đi vào micrô; ngôn ngữ đích là tiếng bạn muốn đọc."],
              ["Đặt iPhone ở nơi nghe rõ người nói", "Đặt điện thoại trên bàn hoặc hướng về phía người đang nói. ekto có thể thu lời nói từ phía bên kia phòng khi điều kiện cho phép, nhưng khoảng cách và tiếng ồn ảnh hưởng đến độ chính xác."],
              ["Chạm một lần rồi đọc theo", "Phụ đề tiếng Việt tiếp tục cập nhật trong khi người nói tiếng Hàn vẫn nói, nên bạn không cần bấm nút cho từng câu. Với gói đăng ký, mỗi phiên trực tiếp kéo dài tối đa hai giờ."],
              ["Chuyển sang Two-Way Mode khi trò chuyện", "Khi cả hai người cần nói, Two-Way Mode dịch tiếng Hàn sang tiếng Việt và tiếng Việt sang tiếng Hàn trong cùng một cuộc trò chuyện."],
              ["Lưu bản ghi văn bản", "Giữ lại phần chữ để sau này kiểm tra một từ, một mốc giờ hay một lời dặn. ekto không lưu âm thanh."],
            ],
          },
          examples: {
            title: "Ví dụ câu tiếng Hàn và bản dịch tiếng Việt",
            intro: "Những cặp câu dưới đây cho thấy kiểu câu bạn có thể nghe. Bản dịch thực tế tùy thuộc vào lời được nói và ngữ cảnh.",
            sourceLabel: "Nói bằng tiếng Hàn",
            targetLabel: "Đọc bằng tiếng Việt",
            situations: ["Ở nơi làm việc", "Trong lớp học", "Ở phòng khám", "Với gia đình"],
          },
          check: {
            title: "Cần kiểm tra gì trong bản dịch tiếng Hàn sang tiếng Việt",
            paragraphs: [
              "Tiếng Hàn thể hiện sự lịch sự bằng đuôi câu và kính ngữ. Tiếng Việt thể hiện bằng cách xưng hô theo tuổi tác và quan hệ như anh, chị, em, cô, chú. Bản dịch thường dùng những từ trung tính như “bạn” hoặc “tôi” ở chỗ người Việt sẽ chọn cách xưng hô cụ thể hơn, vì vậy hãy đọc để nắm ý và đừng coi cách xưng hô đó là thiếu lễ phép.",
              "Câu tiếng Hàn thường lược bỏ chủ ngữ. Nếu chưa rõ ai phải làm việc gì, hãy nhờ người nói nhắc lại kèm tên người. Hãy kiểm tra lại tên riêng, con số, ngày tháng, địa chỉ và liều thuốc, và thêm những tên riêng hay thuật ngữ thường gặp vào danh sách từ tùy chỉnh.",
              "Với những việc liên quan đến y tế, pháp lý hoặc hợp đồng, hãy dùng phiên dịch viên chuyên nghiệp. Dịch trực tiếp giúp bạn theo dõi và đáp lại trong các tình huống thường ngày; nó không thay thế phiên dịch chính thức ở những nơi bắt buộc phải có.",
            ],
          },
          faqTitle: "Câu hỏi thường gặp",
          faqs: [
            ["Tôi có thể đọc tiếng Việt trong khi người khác nói tiếng Hàn không?", "Có. Trong ekto, hãy chọn tiếng Hàn làm ngôn ngữ nguồn và tiếng Việt làm ngôn ngữ đích. Phụ đề tiếng Việt xuất hiện ngay khi người đó đang nói. Cần có kết nối internet và quyền truy cập micrô."],
            ["ekto có dịch được tiếng Việt sang tiếng Hàn không?", "Có. Chọn tiếng Việt làm ngôn ngữ nguồn và tiếng Hàn làm ngôn ngữ đích, hoặc dùng Two-Way Mode để dịch lời của cả hai bên trong cuộc trò chuyện."],
            ["Một buổi học hay cuộc họp tiếng Hàn có thể dài bao lâu?", "Bản dịch chạy liên tục sau một lần chạm. Với gói đăng ký, mỗi phiên trực tiếp kéo dài tối đa hai giờ và bạn có thể bắt đầu phiên mới sau đó."],
            ["ekto có lưu bản ghi âm cuộc trò chuyện không?", "Âm thanh không được lưu trữ. Bạn có thể lưu bản ghi văn bản để xem lại sau."],
          ],
          cta: {
            title: "Thử dịch tiếng Hàn sang tiếng Việt trong buổi học hoặc cuộc họp sắp tới",
            body: "Chọn tiếng Hàn làm ngôn ngữ nguồn, tiếng Việt làm ngôn ngữ đích, rồi chạm một lần để bắt đầu đọc.",
            button: "Tải ekto trên App Store",
            note: "Tải về miễn phí · Dùng không giới hạn cần gói đăng ký",
          },
          related: ["Nếu bạn học bằng tiếng Hàn, hãy đọc ", "hướng dẫn cách hiểu bài giảng bằng ngoại ngữ", " của chúng tôi."],
        },
      },
    },
  },
  "japanese-to-vietnamese-live-translation": {
    date: "2026-11-13",
    source: "ja",
    target: "vi",
    phrases: japaneseVietnamesePhrases,
    versions: {
      en: {
        title: "Japanese to Vietnamese Live Translation for Classes, Work and Daily Life",
        description: "Read Japanese speech in Vietnamese as it is spoken. How to set up Japanese-to-Vietnamese live translation on iPhone for language school, workplaces, clinics and city offices.",
        category: "Japanese → Vietnamese",
        copy: {
          languageLabel: "Article language",
          allArticles: "All articles",
          download: "Download",
          byline: "ekto team",
          dateLabel: "November 13, 2026",
          intro: [
            "A Japanese teacher explains the homework, a supervisor walks through the day’s procedure, a clerk at the city office asks you to fill in a form. If Vietnamese is the language you understand best, you need the meaning while the person is still speaking, not after the moment has passed.",
            "This guide explains how to set up Japanese-to-Vietnamese live translation in ekto on iPhone, where it helps most, and what to check in a translation from a language that often leaves the important part unsaid.",
          ],
          summary: {
            title: "Japanese speech in, Vietnamese text out",
            body: "Choose Japanese as the source language and Vietnamese as the target. ekto listens through the iPhone microphone and shows continuous Vietnamese captions while the speaker keeps talking. For a conversation where both people speak, use Two-Way Mode so each side is translated for the other.",
          },
          situations: {
            title: "Where Japanese-to-Vietnamese translation helps",
            intro: "The same setup works anywhere a Japanese speaker and a Vietnamese reader are in the same room.",
            items: [
              ["Japanese language schools and university lectures", "Vietnamese students in Japan can read the teacher’s explanation in Vietnamese during class and save the transcript to review vocabulary afterward."],
              ["Workplaces, training and safety briefings", "Follow procedures, schedules and morning announcements given in Japanese. Times, quantities and safety steps are easier to confirm when you can read them."],
              ["Clinics, city offices and banks", "Read questions and instructions as they are asked, then answer with Two-Way Mode or by showing typed text."],
              ["Daily life in Japan", "Talking with a landlord, a neighbour or your child’s teacher is easier to follow when each person can speak their own language."],
              ["Japanese visitors and businesses in Vietnam", "A Japanese speaker can talk normally while Vietnamese colleagues, partners or guides read along in Vietnamese."],
            ],
          },
          steps: {
            title: "How to set up Japanese to Vietnamese in ekto",
            items: [
              ["Choose the direction", "Open ekto on iPhone and set Japanese as the source language and Vietnamese as the target. The source is the language entering the microphone; the target is the language you want to read."],
              ["Place the iPhone where it can hear the speaker", "Put the phone on the desk or hold it toward the person speaking. ekto can pick up speech from across a room when conditions allow, but distance and background noise affect accuracy."],
              ["Tap once and read along", "Vietnamese captions keep updating while the Japanese speaker continues, so there is no need to press a button for every sentence. A live session can run for up to two hours with a subscription."],
              ["Switch to Two-Way Mode for a conversation", "When both people need to speak, Two-Way Mode translates Japanese into Vietnamese and Vietnamese into Japanese in the same conversation."],
              ["Save the transcript", "Keep the text to check a word, a time or an instruction later. ekto does not store the audio."],
            ],
          },
          examples: {
            title: "Example Japanese sentences and their Vietnamese translations",
            intro: "These pairs show the kind of sentence you might hear. Actual translations depend on what is said and on the context.",
            sourceLabel: "Spoken in Japanese",
            targetLabel: "Read in Vietnamese",
            meaningLabel: "Meaning",
            situations: ["At work", "In class", "At a clinic", "At the city office"],
          },
          check: {
            title: "What to check in a Japanese-to-Vietnamese translation",
            paragraphs: [
              "Japanese is often indirect. “Chotto muzukashii desu” literally means “it is a little difficult”, but it usually means no. “Daijōbu desu” can mean either “yes, that is fine” or “no, thank you”. A translation gives you the words, so when an answer matters, ask a follow-up question that can only be answered with yes or no.",
              "Japanese marks politeness with verb forms and often leaves out the subject. Vietnamese marks it with pronouns that depend on age and relationship, such as anh, chị, em, cô or chú. Expect neutral words like bạn or tôi in the translation, and ask who should do something if the sentence does not say.",
              "Double-check names, numbers, dates, addresses and medicine doses, and add recurring names or technical terms as custom words. For medical, legal, immigration or contract matters, use a professional interpreter; live translation does not replace an official interpreter where one is required.",
            ],
          },
          faqTitle: "Frequently asked questions",
          faqs: [
            ["Can I read Vietnamese while someone speaks Japanese?", "Yes. Set Japanese as the source language and Vietnamese as the target in ekto. Vietnamese captions appear while the person is speaking. An internet connection and microphone access are required."],
            ["Can ekto translate Vietnamese into Japanese as well?", "Yes. Choose Vietnamese as the source and Japanese as the target, or use Two-Way Mode to translate both sides of a conversation."],
            ["How long can a Japanese class or meeting be?", "Translation runs continuously after one tap. With a subscription, each live session supports up to two hours, and you can start a new session afterward."],
            ["Does ekto keep a recording of the conversation?", "No audio is stored. You can save the text transcript to review later."],
          ],
          cta: {
            title: "Try Japanese to Vietnamese in your next class or shift",
            body: "Set Japanese as the source and Vietnamese as the target, then tap once to start reading.",
            button: "Download ekto on the App Store",
            note: "Free to download · Unlimited use requires a subscription",
          },
          related: ["If you study in Japanese, read our ", "guide to understanding lectures in a foreign language", "."],
        },
      },
      ja: {
        title: "日本語→ベトナム語のリアルタイム翻訳：授業・職場・日常会話での使い方",
        description: "日本語で話すと、ベトナム語の字幕ですぐに読めます。日本語学校、職場、病院、役所の窓口で、iPhoneを使って日本語→ベトナム語のリアルタイム翻訳を設定する方法を紹介します。",
        category: "日本語 → ベトナム語",
        copy: {
          languageLabel: "記事の言語",
          allArticles: "記事一覧",
          download: "ダウンロード",
          byline: "ektoチーム",
          dateLabel: "2026年11月13日",
          intro: [
            "日本語学校で宿題を伝えるとき。職場で今日の作業手順を説明するとき。役所の窓口で書類の書き方を案内するとき。相手がいちばん理解しやすい言語がベトナム語なら、話が終わってからではなく、話している間に内容が伝わることが大切です。",
            "この記事では、iPhone版ektoで日本語→ベトナム語のリアルタイム翻訳を設定する方法、役立つ場面、そして遠回しな表現が多い日本語を翻訳するときに確認したい点を紹介します。",
          ],
          summary: {
            title: "日本語で話し、ベトナム語で読む",
            body: "話す言語を日本語、翻訳先をベトナム語に設定します。ektoがiPhoneのマイクで声を聞き取り、話が続いている間もベトナム語の字幕を表示し続けます。お互いに話す会話では、双方向モードで両方の発言を翻訳できます。",
          },
          situations: {
            title: "日本語→ベトナム語の翻訳が役立つ場面",
            intro: "日本語で話す人とベトナム語で読む人が同じ場所にいれば、同じ設定で使えます。",
            items: [
              ["日本語学校や大学の授業", "ベトナム人留学生が授業中に説明をベトナム語で読み、保存した文字起こしで授業後に語彙を復習できます。"],
              ["職場、研修、安全教育", "日本語で伝えられる作業手順、予定、朝礼の連絡を追えます。時間、数量、安全上の注意は、文字で読むと確認しやすくなります。"],
              ["病院、役所、銀行の窓口", "質問や案内をその場で読み、双方向モードや入力した文字を見せる方法で答えられます。"],
              ["日本での暮らし", "大家さん、近所の人、子どもの先生との会話で、それぞれが自分の言語で話せます。"],
              ["ベトナム出張や現地での仕事", "日本語でいつも通りに話せば、ベトナムの同僚、取引先、ガイドがベトナム語で読めます。"],
            ],
          },
          steps: {
            title: "ektoで日本語→ベトナム語を設定する",
            items: [
              ["翻訳の方向を選ぶ", "iPhoneでektoを開き、話す言語を日本語、翻訳先をベトナム語に設定します。話す言語はマイクに入る言葉、翻訳先は画面で読みたい言語です。"],
              ["話す人の声が届く場所にiPhoneを置く", "机の上に置くか、話す人のほうへ向けてください。条件がよければ少し離れた席の声も拾えますが、距離や周囲の音は精度に影響します。"],
              ["一度タップして読む", "日本語で話が続く間、ベトナム語の字幕が更新され続けるので、一文ごとにボタンを押す必要はありません。サブスクリプションでは1回のセッションが最長2時間です。"],
              ["会話では双方向モードに切り替える", "二人が交互に話すときは、双方向モードが日本語をベトナム語に、ベトナム語を日本語に翻訳します。"],
              ["文字起こしを保存する", "言葉、時間、指示をあとで確認できるように記録を保存しましょう。ektoは音声を保存しません。"],
            ],
          },
          examples: {
            title: "日本語の文とベトナム語訳の例",
            intro: "実際によく使う文の例です。実際の翻訳は、話した内容や文脈によって変わります。",
            sourceLabel: "日本語で話す",
            targetLabel: "ベトナム語で読む",
            situations: ["職場で", "授業で", "病院で", "役所の窓口で"],
          },
          check: {
            title: "日本語→ベトナム語の翻訳で確認したいこと",
            paragraphs: [
              "日本語には遠回しな表現が多くあります。「ちょっと難しいです」は断りの意味で使われますが、訳では「少し難しい」とだけ伝わることがあります。「大丈夫です」も、承諾と辞退のどちらにも取れます。大事な場面では「できません」「必要ありません」のように、はっきり言い切りましょう。",
              "日本語は主語をよく省きます。「明日までに出してください」よりも「グエンさんは、明日の午前中までに報告書を出してください」のように、誰が、何を、いつまでにするのかを入れると、訳も明確になります。ベトナム語は年齢や関係によって呼び方（anh、chị、em、cô、chúなど）が変わるため、訳ではbạnやtôiのような中立的な言葉が使われることがあります。",
              "文は短く区切って話し、名前、数字、日付、住所、薬の量はもう一度確認してください。よく使う名前や専門用語はカスタム単語として追加できます。医療、法律、在留手続き、契約などの重要な場面では専門の通訳者に依頼してください。リアルタイム翻訳は、公式な通訳が必要な場面の代わりにはなりません。",
            ],
          },
          faqTitle: "よくある質問",
          faqs: [
            ["日本語で話している間に、ベトナム語の翻訳を表示できますか？", "はい。ektoで話す言語を日本語、翻訳先をベトナム語に設定すると、話している間にベトナム語の字幕が表示されます。インターネット接続とマイクへのアクセス許可が必要です。"],
            ["ベトナム語から日本語にも翻訳できますか？", "はい。話す言語をベトナム語、翻訳先を日本語に設定するか、双方向モードで会話の両方の発言を翻訳できます。"],
            ["授業や会議が長くても使えますか？", "一度タップすると翻訳が続きます。サブスクリプションでは1回のセッションが最長2時間で、終了後に新しいセッションを始められます。"],
            ["会話は録音されて保存されますか？", "音声は保存されません。文字起こしは保存して、あとで見返せます。"],
          ],
          cta: {
            title: "次の授業や仕事で、日本語→ベトナム語の翻訳を試してみましょう",
            body: "話す言語を日本語、翻訳先をベトナム語に設定し、一度タップすれば始まります。",
            button: "App Storeでektoをダウンロード",
            note: "ダウンロード無料 · 無制限の利用にはサブスクリプションが必要です",
          },
          related: ["外国語で授業を受ける方は、", "外国語の講義を理解する方法", "もご覧ください。"],
        },
      },
      vi: {
        title: "Dịch trực tiếp tiếng Nhật sang tiếng Việt cho lớp học, công việc và đời sống",
        description: "Đọc lời nói tiếng Nhật bằng tiếng Việt ngay khi người ta đang nói. Cách thiết lập dịch trực tiếp tiếng Nhật sang tiếng Việt trên iPhone cho trường tiếng, nơi làm việc, phòng khám và cơ quan hành chính.",
        category: "Tiếng Nhật → Tiếng Việt",
        copy: {
          languageLabel: "Ngôn ngữ bài viết",
          allArticles: "Tất cả bài viết",
          download: "Tải về",
          byline: "Nhóm ekto",
          dateLabel: "Ngày 13 tháng 11 năm 2026",
          intro: [
            "Giáo viên tiếng Nhật dặn bài tập về nhà, người quản lý hướng dẫn quy trình làm việc trong ngày, nhân viên ở tòa thị chính nhờ bạn điền một tờ giấy. Nếu tiếng Việt là ngôn ngữ bạn hiểu rõ nhất, bạn cần nắm được ý ngay khi người ta còn đang nói, chứ không phải sau khi câu chuyện đã trôi qua.",
            "Bài viết này hướng dẫn cách thiết lập dịch trực tiếp tiếng Nhật sang tiếng Việt bằng ekto trên iPhone, những tình huống hữu ích nhất và những điều cần kiểm tra khi dịch từ một ngôn ngữ thường không nói thẳng điều quan trọng.",
          ],
          summary: {
            title: "Nghe tiếng Nhật, đọc tiếng Việt",
            body: "Chọn tiếng Nhật làm ngôn ngữ nguồn và tiếng Việt làm ngôn ngữ đích. ekto nghe qua micrô của iPhone và hiển thị phụ đề tiếng Việt liên tục trong khi người nói vẫn tiếp tục. Với cuộc trò chuyện mà cả hai bên cùng nói, hãy dùng Two-Way Mode để lời của mỗi bên được dịch cho bên kia.",
          },
          situations: {
            title: "Dịch tiếng Nhật sang tiếng Việt hữu ích ở đâu",
            intro: "Cùng một cách thiết lập dùng được ở bất cứ nơi nào có người nói tiếng Nhật và người đọc tiếng Việt trong cùng một phòng.",
            items: [
              ["Trường tiếng Nhật và bài giảng đại học", "Du học sinh Việt Nam tại Nhật có thể đọc lời giảng bằng tiếng Việt ngay trong giờ học và lưu bản ghi văn bản để ôn từ vựng sau đó."],
              ["Nơi làm việc, buổi đào tạo và hướng dẫn an toàn", "Theo kịp quy trình, lịch làm việc và thông báo đầu giờ bằng tiếng Nhật. Giờ giấc, số lượng và quy tắc an toàn dễ xác nhận hơn khi bạn đọc được chúng."],
              ["Phòng khám, tòa thị chính và ngân hàng", "Đọc câu hỏi và hướng dẫn ngay khi được hỏi, rồi trả lời bằng Two-Way Mode hoặc đưa dòng chữ đã gõ cho người đối diện xem."],
              ["Đời sống hằng ngày ở Nhật", "Nói chuyện với chủ nhà, hàng xóm hay giáo viên của con sẽ dễ theo dõi hơn khi mỗi người được nói bằng ngôn ngữ của mình."],
              ["Làm việc với người Nhật tại Việt Nam", "Sếp, đồng nghiệp hay khách người Nhật cứ nói bình thường, còn bạn đọc theo bằng tiếng Việt."],
            ],
          },
          steps: {
            title: "Cách thiết lập tiếng Nhật sang tiếng Việt trong ekto",
            items: [
              ["Chọn chiều dịch", "Mở ekto trên iPhone, chọn tiếng Nhật làm ngôn ngữ nguồn và tiếng Việt làm ngôn ngữ đích. Ngôn ngữ nguồn là tiếng đi vào micrô; ngôn ngữ đích là tiếng bạn muốn đọc."],
              ["Đặt iPhone ở nơi nghe rõ người nói", "Đặt điện thoại trên bàn hoặc hướng về phía người đang nói. ekto có thể thu lời nói từ phía bên kia phòng khi điều kiện cho phép, nhưng khoảng cách và tiếng ồn ảnh hưởng đến độ chính xác."],
              ["Chạm một lần rồi đọc theo", "Phụ đề tiếng Việt tiếp tục cập nhật trong khi người nói tiếng Nhật vẫn nói, nên bạn không cần bấm nút cho từng câu. Với gói đăng ký, mỗi phiên trực tiếp kéo dài tối đa hai giờ."],
              ["Chuyển sang Two-Way Mode khi trò chuyện", "Khi cả hai người cần nói, Two-Way Mode dịch tiếng Nhật sang tiếng Việt và tiếng Việt sang tiếng Nhật trong cùng một cuộc trò chuyện."],
              ["Lưu bản ghi văn bản", "Giữ lại phần chữ để sau này kiểm tra một từ, một mốc giờ hay một lời dặn. ekto không lưu âm thanh."],
            ],
          },
          examples: {
            title: "Ví dụ câu tiếng Nhật và bản dịch tiếng Việt",
            intro: "Những cặp câu dưới đây cho thấy kiểu câu bạn có thể nghe. Bản dịch thực tế tùy thuộc vào lời được nói và ngữ cảnh.",
            sourceLabel: "Nói bằng tiếng Nhật",
            targetLabel: "Đọc bằng tiếng Việt",
            situations: ["Ở nơi làm việc", "Trong lớp học", "Ở phòng khám", "Ở tòa thị chính"],
          },
          check: {
            title: "Cần kiểm tra gì trong bản dịch tiếng Nhật sang tiếng Việt",
            paragraphs: [
              "Người Nhật thường nói vòng. “ちょっと難しいです” (chotto muzukashii desu) dịch sát là “hơi khó”, nhưng thường có nghĩa là từ chối. “大丈夫です” (daijōbu desu) có thể là “được, không sao” mà cũng có thể là “không cần, cảm ơn”. Bản dịch cho bạn câu chữ, nên khi câu trả lời quan trọng, hãy hỏi lại bằng một câu chỉ có thể trả lời có hoặc không.",
              "Tiếng Nhật thể hiện sự lịch sự bằng dạng động từ và thường lược bỏ chủ ngữ. Tiếng Việt thể hiện bằng cách xưng hô theo tuổi tác và quan hệ như anh, chị, em, cô, chú. Bản dịch thường dùng những từ trung tính như “bạn” hoặc “tôi”, vì vậy hãy đọc để nắm ý, và nếu câu không nói rõ ai phải làm việc gì thì hãy hỏi lại.",
              "Hãy kiểm tra lại tên riêng, con số, ngày tháng, địa chỉ và liều thuốc, và thêm những tên riêng hay thuật ngữ thường gặp vào danh sách từ tùy chỉnh. Với những việc liên quan đến y tế, pháp lý, thủ tục cư trú hoặc hợp đồng, hãy dùng phiên dịch viên chuyên nghiệp; dịch trực tiếp không thay thế phiên dịch chính thức ở những nơi bắt buộc phải có.",
            ],
          },
          faqTitle: "Câu hỏi thường gặp",
          faqs: [
            ["Tôi có thể đọc tiếng Việt trong khi người khác nói tiếng Nhật không?", "Có. Trong ekto, hãy chọn tiếng Nhật làm ngôn ngữ nguồn và tiếng Việt làm ngôn ngữ đích. Phụ đề tiếng Việt xuất hiện ngay khi người đó đang nói. Cần có kết nối internet và quyền truy cập micrô."],
            ["ekto có dịch được tiếng Việt sang tiếng Nhật không?", "Có. Chọn tiếng Việt làm ngôn ngữ nguồn và tiếng Nhật làm ngôn ngữ đích, hoặc dùng Two-Way Mode để dịch lời của cả hai bên trong cuộc trò chuyện."],
            ["Một buổi học hay cuộc họp tiếng Nhật có thể dài bao lâu?", "Bản dịch chạy liên tục sau một lần chạm. Với gói đăng ký, mỗi phiên trực tiếp kéo dài tối đa hai giờ và bạn có thể bắt đầu phiên mới sau đó."],
            ["ekto có lưu bản ghi âm cuộc trò chuyện không?", "Âm thanh không được lưu trữ. Bạn có thể lưu bản ghi văn bản để xem lại sau."],
          ],
          cta: {
            title: "Thử dịch tiếng Nhật sang tiếng Việt trong buổi học hoặc ca làm sắp tới",
            body: "Chọn tiếng Nhật làm ngôn ngữ nguồn, tiếng Việt làm ngôn ngữ đích, rồi chạm một lần để bắt đầu đọc.",
            button: "Tải ekto trên App Store",
            note: "Tải về miễn phí · Dùng không giới hạn cần gói đăng ký",
          },
          related: ["Nếu bạn học bằng tiếng Nhật, hãy đọc ", "hướng dẫn cách hiểu bài giảng bằng ngoại ngữ", " của chúng tôi."],
        },
      },
    },
  },
};

const stores ={ ko: "kr", vi: "vn", ja: "jp" };
const relatedSlug = "how-to-understand-lectures-in-a-foreign-language";

export const languagePairArticles = Object.entries(articles).flatMap(([slug, { versions, ...shared }]) => {
  const list = Object.entries(versions).map(([code, version]) => {
    const blogPath = getBlogPath(code);
    return {
      ...shared,
      ...version,
      slug,
      locale: getLocale(code),
      blogPath,
      href: `${blogPath}${slug}/`,
      relatedPath: `${blogPath}${relatedSlug}/`,
      faqs: version.copy.faqs,
      appStoreUrl: stores[code] ? `https://apps.apple.com/${stores[code]}/app/id6740196773` : APP_STORE_URL,
    };
  });
  // Every version links to the others (language switcher and hreflang).
  return list.map((article) => ({ ...article, versions: list.map(({ locale, href }) => ({ locale, href })) }));
});

export const languagePairArticlesFor = (code) => languagePairArticles.filter(({ locale }) => locale.code === code);

export const findLanguagePairArticle = (pathname, lang) =>
  languagePairArticles.find(({ slug, locale }) => locale.lang === lang && pathname.includes(`/${slug}`));
