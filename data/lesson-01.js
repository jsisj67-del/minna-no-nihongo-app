// Minna no Nihongo I - Bài 1
// Nguồn: tài liệu Bài 1 do người học cung cấp.

window.MinnaData = window.MinnaData || {};

window.MinnaData.lesson01 = {
  id: 1,
  title: "Bài 1",

  vocabulary: [
    { number: 1, hiragana: "わたし", kanji: "私", meaning: "Tôi" },
    { number: 2, hiragana: "わたしたち", kanji: "私たち", meaning: "Chúng tôi" },
    { number: 3, hiragana: "あなた", kanji: "", meaning: "Bạn" },
    { number: 4, hiragana: "あのひと", kanji: "あの人", meaning: "Người này" },
    { number: 5, hiragana: "あのかた", kanji: "あの方", meaning: "Vị này; cách nói lịch sự của あのひと" },
    { number: 6, hiragana: "みなさん", kanji: "", meaning: "Các bạn, các anh, các chị, mọi người" },
    { number: 7, hiragana: "～さん", kanji: "", meaning: "Anh ～, chị ～" },
    { number: 8, hiragana: "～ちゃん", kanji: "", meaning: "Bé (dùng cho nữ) hoặc cách gọi thân mật trẻ em" },
    { number: 9, hiragana: "～くん", kanji: "", meaning: "Bé (dùng cho nam) hoặc cách gọi thân mật" },
    { number: 10, hiragana: "～じん", kanji: "～人", meaning: "Người nước ～" },
    { number: 11, hiragana: "せんせい", kanji: "先生", meaning: "Giáo viên" },
    { number: 12, hiragana: "きょうし", kanji: "教師", meaning: "Giáo viên (dùng để nói về nghề nghiệp)" },
    { number: 13, hiragana: "がくせい", kanji: "学生", meaning: "Học sinh, sinh viên" },
    { number: 14, hiragana: "かいしゃいん", kanji: "会社員", meaning: "Nhân viên công ty" },
    { number: 15, hiragana: "～しゃいん", kanji: "社員", meaning: "Nhân viên công ty ～" },
    { number: 16, hiragana: "ぎんこういん", kanji: "銀行員", meaning: "Nhân viên ngân hàng" },
    { number: 17, hiragana: "いしゃ", kanji: "医者", meaning: "Bác sĩ" },
    { number: 18, hiragana: "けんきゅうしゃ", kanji: "研究者", meaning: "Nghiên cứu sinh" },
    { number: 19, hiragana: "エンジニア", kanji: "", meaning: "Kỹ sư" },
    { number: 20, hiragana: "だいがく", kanji: "大学", meaning: "Trường đại học" },
    { number: 21, hiragana: "びょういん", kanji: "病院", meaning: "Bệnh viện" },
    { number: 22, hiragana: "でんき", kanji: "電気", meaning: "Điện, đèn điện" },
    { number: 23, hiragana: "だれ（どなた）", kanji: "誰", meaning: "Ai; ngài nào, vị nào (lịch sự)" },
    { number: 24, hiragana: "―さい", kanji: "～歳", meaning: "Tuổi" },
    { number: 25, hiragana: "なんさい", kanji: "何歳", meaning: "Mấy tuổi" },
    { number: 26, hiragana: "はい", kanji: "", meaning: "Vâng" },
    { number: 27, hiragana: "いいえ", kanji: "", meaning: "Không" },
    { number: 28, hiragana: "しつれいですが", kanji: "失礼ですが", meaning: "Xin lỗi (khi muốn nhờ ai việc gì đó)" },
    { number: 29, hiragana: "おなまえは？", kanji: "お名前は", meaning: "Bạn tên gì?" },
    { number: 30, hiragana: "はじめまして。", kanji: "初めて", meaning: "chào lần đầu gặp nhau" },
    { number: 31, hiragana: "どうぞよろしく[おねがいします]。", kanji: "どうぞよろしく「お願いします」。", meaning: "Rất hân hạnh được làm quen" },
    { number: 32, hiragana: "こちらは～さんです。", kanji: "", meaning: "Đây là ngài" },
    { number: 33, hiragana: "～からきました。", kanji: "～から来ました", meaning: "Đến từ ～" },
    { number: 34, hiragana: "アメリカ", kanji: "", meaning: "Mỹ" },
    { number: 35, hiragana: "イギリス", kanji: "", meaning: "Anh" },
    { number: 36, hiragana: "インド", kanji: "", meaning: "Ấn Độ" },
    { number: 37, hiragana: "インドネシア", kanji: "", meaning: "Indonesia" },
    { number: 38, hiragana: "かんこく", kanji: "韓国", meaning: "Hàn Quốc" },
    { number: 39, hiragana: "タイ", kanji: "", meaning: "Thái Lan" },
    { number: 40, hiragana: "ちゅうごく", kanji: "中国", meaning: "Trung Quốc" },
    { number: 41, hiragana: "ドイツ", kanji: "", meaning: "Đức" },
    { number: 42, hiragana: "にほん", kanji: "日本", meaning: "Nhật" },
    { number: 43, hiragana: "フランス", kanji: "", meaning: "Pháp" },
    { number: 44, hiragana: "ブラジル", kanji: "", meaning: "Brazil" },
    { number: 45, hiragana: "さくらだいがく", kanji: "", meaning: "Trường Đại học Sakura (Hoa Anh Đào)" }
  ],

  grammar: [
    {
      number: 1,
      pattern: "N1 は N2 です。",
      usage: "は được phát âm là wa, dùng để đánh dấu chủ đề. Mẫu câu dùng để giới thiệu tên, nghề nghiệp hoặc quốc tịch ở dạng khẳng định.",
      examples: [
        { japanese: "わたしはマイク ミラーです。", vietnamese: "Tôi là Michael Miller." }
      ]
    },
    {
      number: 2,
      pattern: "N1 は N2 じゃありません。",
      alternatives: ["N1 は N2 ではありません。"],
      usage: "Đây là dạng phủ định của です. じゃ thường dùng trong giao tiếp; では thường dùng trong văn viết hoặc cách nói trang trọng hơn.",
      examples: [
        { japanese: "サントスさんはがくせいじゃありません。", vietnamese: "Anh Santos không phải là học sinh/sinh viên." }
      ]
    },
    {
      number: 3,
      pattern: "N1 は N2 ですか。",
      usage: "Dùng để đặt câu hỏi. Trợ từ は đánh dấu chủ đề và か được đặt ở cuối câu.",
      examples: [
        { japanese: "ミラーさんはかいしゃいんですか。", vietnamese: "Anh Miller có phải là nhân viên công ty không?" }
      ]
    },
    {
      number: 4,
      pattern: "N1 も N2 です（か）。",
      usage: "も có nghĩa là cũng. Khi dùng も để diễn đạt ý cũng, nó thay thế cho は. Khi trả lời phủ định, dùng は thay vì も.",
      examples: [
        { japanese: "わたしはベトナムじんです。あなたもベトナムじんですか。", vietnamese: "Tôi là người Việt Nam. Bạn cũng là người Việt Nam phải không?" },
        { japanese: "はい、わたしもベトナムじんです。", vietnamese: "Vâng, tôi cũng là người Việt Nam." },
        { japanese: "いいえ、わたしはだいがくせいじゃありません。", vietnamese: "Không, tôi không phải là sinh viên đại học." }
      ],
      notes: "Có thể lược bỏ những từ đã xuất hiện trước đó, chẳng hạn わたしは, nếu ngữ cảnh đã rõ."
    },
    {
      number: 5,
      pattern: "N1 は N2 の N3 です。",
      usage: "の biểu thị quan hệ sở hữu hoặc quan hệ giữa hai danh từ. Tùy ngữ cảnh, の có thể được hiểu là của hoặc được lược khi dịch sang tiếng Việt.",
      examples: [
        { japanese: "IMC の しゃいん", vietnamese: "Nhân viên của IMC." },
        { japanese: "日本語のほん", vietnamese: "Sách tiếng Nhật." }
      ]
    },
    {
      number: 6,
      pattern: "N は なんさい（おいくつ）ですか。",
      usage: "Dùng để hỏi tuổi. なんさい dùng để hỏi tuổi; おいくつ là cách hỏi lịch sự hơn. Theo tài liệu, なんさい được dùng khi hỏi trẻ em dưới 10 tuổi.",
      examples: [
        { japanese: "たろうくんはなんさいですか。", vietnamese: "Taro bao nhiêu tuổi?" },
        { japanese: "やまださんはおいくつですか。", vietnamese: "Ông/bà Yamada bao nhiêu tuổi?" }
      ]
    },
    {
      number: 7,
      pattern: "N は ～さん（さま）ですか。／N は だれ（どなた）ですか。",
      usage: "Mẫu thứ nhất dùng để xác nhận tên hoặc danh tính một người. Mẫu thứ hai dùng để hỏi người đó là ai. だれ là cách nói thông thường, どなた lịch sự hơn.",
      examples: [
        { japanese: "あのひと（かた）はきむらさんです。", vietnamese: "Người kia là anh/chị Kimura." },
        { japanese: "あのひとはだれですか。", vietnamese: "Người kia là ai?" },
        { japanese: "あのかたはどなたですか。", vietnamese: "Vị kia là ai ạ?" }
      ],
      notes: "Khi tự giới thiệu, không thêm さん hoặc さま sau tên mình. Khi gọi tên người khác, thường dùng さん hoặc さま."
    },
    {
      number: 8,
      pattern: "A は なにじんですか。／A は ～じんです。",
      usage: "Dùng để hỏi và trả lời về quốc tịch.",
      examples: [
        { japanese: "Aさんはなにじんですか。", vietnamese: "Anh/chị A là người nước nào?" },
        { japanese: "Aさんはベトナムじんです。", vietnamese: "Anh/chị A là người Việt Nam." }
      ]
    }
  ],

  numbers: [
    { hiragana: "いち", value: 1 },
    { hiragana: "に", value: 2 },
    { hiragana: "さん", value: 3 },
    { hiragana: "よん（し）", value: 4 },
    { hiragana: "ご", value: 5 },
    { hiragana: "ろく", value: 6 },
    { hiragana: "なな（しち）", value: 7 },
    { hiragana: "はち", value: 8 },
    { hiragana: "きゅう", value: 9 },
    { hiragana: "じゅう", value: 10 },
    { hiragana: "じゅういち", value: 11 },
    { hiragana: "じゅうに", value: 12 },
    { hiragana: "にじゅう", value: 20 },
    { hiragana: "にじゅういち", value: 21 },
    { hiragana: "にじゅうに", value: 22 }
  ],

  ages: [
    { hiragana: "いっさい", value: 1, meaning: "1 tuổi" },
    { hiragana: "にじゅういっさい", value: 21, meaning: "21 tuổi" },
    { hiragana: "はたち", value: 20, meaning: "20 tuổi" }
  ],


exercises: [
  {
    id: 1,
    prompt: "Tôi là Michael Miller.",
    answers: [
      "わたしはマイク ミラーです。",
      "わたしはマイクミラーです。",
      "私はマイク・ミラーです。",
      "私はマイクミラーです。"
    ],
    hiraganaAnswers: [
      "わたしはまいくみらーです。"
    ],
    grammar: "N1 は N2 です。",
    explanation: "Dùng は để đánh dấu chủ đề và です để khẳng định."
  },
  {
    id: 2,
    prompt: "Anh Santos không phải là học sinh/sinh viên.",
    answers: [
      "サントスさんはがくせいじゃありません。",
      "サントスさんは学生じゃありません。",
      "サントスさんは学生ではありません。"
    ],
    hiraganaAnswers: [
      "さんとすさんはがくせいじゃありません。",
      "さんとすさんはがくせいではありません。"
    ],
    grammar: "N1 は N2 じゃありません。",
    explanation: "じゃありません là dạng phủ định của です."
  },
  {
    id: 3,
    prompt: "Anh Miller có phải là nhân viên công ty không?",
    answers: [
      "ミラーさんはかいしゃいんですか。",
      "ミラーさんは会社員ですか。"
    ],
    hiraganaAnswers: [
      "みらーさんはかいしゃいんですか。"
    ],
    grammar: "N1 は N2 ですか。",
    explanation: "Đặt か ở cuối câu để tạo câu hỏi."
  },
  {
    id: 4,
    prompt: "Tôi là người Việt Nam. Bạn cũng là người Việt Nam phải không?",
    answers: [
      "わたしはベトナムじんです。あなたもベトナムじんですか。",
      "私はベトナム人です。あなたもベトナム人ですか。"
    ],
    hiraganaAnswers: [
      "わたしはべとなむじんです。あなたもべとなむじんですか。"
    ],
    grammar: "N1 は N2 ですか。／N1 も N2 です。",
    explanation: "も có nghĩa là cũng và thay thế は trong cách dùng này."
  },
  {
    id: 5,
    prompt: "Nhân viên của IMC.",
    answers: [
      "IMCのしゃいん",
      "IMCの社員"
    ],
    hiraganaAnswers: [
      "あいえむしーのしゃいん"
    ],
    grammar: "N1 の N2",
    explanation: "の biểu thị quan hệ giữa hai danh từ."
  },
  {
    id: 6,
    prompt: "Taro bao nhiêu tuổi?",
    answers: [
      "たろうくんはなんさいですか。",
      "たろうくんは何歳ですか。",
      "太郎くんは何歳ですか。"
    ],
    hiraganaAnswers: [
      "たろうくんはなんさいですか。"
    ],
    grammar: "N は なんさいですか。",
    explanation: "なんさい dùng để hỏi tuổi."
  },
  {
    id: 7,
    prompt: "Người kia là ai?",
    answers: [
      "あのひとはだれですか。",
      "あの人はだれですか。",
      "あの人は誰ですか。"
    ],
    hiraganaAnswers: [
      "あのひとはだれですか。"
    ],
    grammar: "N は だれですか。",
    explanation: "だれ dùng để hỏi danh tính một người."
  },
  {
    id: 8,
    prompt: "Anh/chị A là người Việt Nam.",
    answers: [
      "Aさんはベトナムじんです。",
      "Aさんはベトナム人です。"
    ],
    hiraganaAnswers: [
      "Aさんはべとなむじんです。"
    ],
    grammar: "A は ～じんです。",
    explanation: "じん được đặt sau tên quốc gia để chỉ quốc tịch."
  }
]


};
