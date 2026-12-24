// Minna no Nihongo I - Bài 2
// Nguồn: tài liệu Bài 2 do người học cung cấp.
// Đã chuẩn hóa 名刺 (danh thiếp) và テープ (băng).

window.MinnaData = window.MinnaData || {};

window.MinnaData.lesson02 = {
  id: 2,
  title: "Bài 2",

  vocabulary: [
    { number: 1, hiragana: "これ", kanji: "", meaning: "Cái này, đây (vật ở gần người nói)" },
    { number: 2, hiragana: "それ", kanji: "", meaning: "Cái đó, đó (vật ở gần người nghe)" },
    { number: 3, hiragana: "あれ", kanji: "", meaning: "Cái kia, kia (vật ở xa cả người nói và người nghe)" },
    { number: 4, hiragana: "この～", kanji: "", meaning: "～ này" },
    { number: 5, hiragana: "その～", kanji: "", meaning: "～ đó" },
    { number: 6, hiragana: "あの～", kanji: "", meaning: "～ kia" },
    { number: 7, hiragana: "ほん", kanji: "本", meaning: "Sách" },
    { number: 8, hiragana: "じしょ", kanji: "辞書", meaning: "Từ điển" },
    { number: 9, hiragana: "ざっし", kanji: "雑誌", meaning: "Tạp chí" },
    { number: 10, hiragana: "しんぶん", kanji: "新聞", meaning: "Báo" },
    { number: 11, hiragana: "ノート", kanji: "", meaning: "Vở" },
    { number: 12, hiragana: "てちょう", kanji: "手帳", meaning: "Sổ tay" },
    { number: 13, hiragana: "めいし", kanji: "名刺", meaning: "Danh thiếp" },
    { number: 14, hiragana: "カード", kanji: "", meaning: "Thẻ, cạc" },
    { number: 15, hiragana: "テレホンカード", kanji: "", meaning: "Thẻ điện thoại" },
    { number: 16, hiragana: "えんぴつ", kanji: "鉛筆", meaning: "Bút chì" },
    { number: 17, hiragana: "ボールペン", kanji: "", meaning: "Bút bi" },
    { number: 18, hiragana: "シャープペンシル", kanji: "", meaning: "Bút chì kim, bút chì bấm" },
    { number: 19, hiragana: "かぎ", kanji: "", meaning: "Chìa khóa" },
    { number: 20, hiragana: "とけい", kanji: "時計", meaning: "Đồng hồ" },
    { number: 21, hiragana: "かさ", kanji: "傘", meaning: "Ô, dù" },
    { number: 22, hiragana: "かばん", kanji: "", meaning: "Cặp sách, túi sách" },
    { number: 23, hiragana: "[カセット] テープ", kanji: "", meaning: "Băng [cát-xét]" },
    { number: 24, hiragana: "テープレコーダー", kanji: "", meaning: "Máy ghi âm" },
    { number: 25, hiragana: "テレビ", kanji: "", meaning: "Tivi" },
    { number: 26, hiragana: "ラジオ", kanji: "", meaning: "Radio" },
    { number: 27, hiragana: "カメラ", kanji: "", meaning: "Máy ảnh" },
    { number: 28, hiragana: "コンピュータ", kanji: "", meaning: "Máy vi tính" },
    { number: 29, hiragana: "じどうしゃ", kanji: "自動車", meaning: "Ô tô, xe hơi" },
    { number: 30, hiragana: "つくえ", kanji: "机", meaning: "Cái bàn" },
    { number: 31, hiragana: "いす", kanji: "", meaning: "Ghế" },
    { number: 32, hiragana: "チョコレート", kanji: "", meaning: "Chocolate" },
    { number: 33, hiragana: "コーヒー", kanji: "", meaning: "Cà phê" },
    { number: 34, hiragana: "えいご", kanji: "英語", meaning: "Tiếng Anh" },
    { number: 35, hiragana: "にほんご", kanji: "日本語", meaning: "Tiếng Nhật" },
    { number: 36, hiragana: "～ご", kanji: "～語", meaning: "Tiếng ～" },
    { number: 37, hiragana: "なん", kanji: "何", meaning: "Cái gì" },
    { number: 38, hiragana: "そう", kanji: "", meaning: "Đúng vậy" },
    { number: 39, hiragana: "ちがいます。", kanji: "違います。", meaning: "Không đúng; nhầm rồi" },
    { number: 40, hiragana: "そうですか。", kanji: "", meaning: "Thế à?" },
    { number: 41, hiragana: "あのう", kanji: "", meaning: "À… (do dự, ngập ngừng)" },
    { number: 42, hiragana: "ほんのきもちです", kanji: "ほんの気持ちです", meaning: "Đây là chút quà nhỏ của tôi" },
    { number: 43, hiragana: "どうぞ", kanji: "", meaning: "Xin mời" },
    { number: 44, hiragana: "どうも", kanji: "", meaning: "Cảm ơn" },
    { number: 45, hiragana: "[どうも] ありがとう[ございます]", kanji: "", meaning: "Cảm ơn nhiều" },
    { number: 46, hiragana: "これから おせわになります", kanji: "これから お世話になります", meaning: "Từ nay mong được anh/chị giúp đỡ" },
    { number: 47, hiragana: "こちらこそ よろしく", kanji: "", meaning: "Chính tôi mới mong được anh/chị giúp đỡ" }
  ],

  grammar: [
    {
      number: 1,
      pattern: "これ・それ・あれ",
      usage: "Đây là các đại từ chỉ định dùng để chỉ đồ vật. これ chỉ vật ở gần người nói; それ chỉ vật ở gần người nghe; あれ chỉ vật ở xa cả hai người.",
      examples: [
        { japanese: "これはパソコンです。", vietnamese: "Cái này là máy tính." },
        { japanese: "それは本（ほん）です。", vietnamese: "Cái đó là quyển sách." },
        { japanese: "あれは辞書（じしょ）です。", vietnamese: "Cái kia là từ điển." }
      ]
    },
    {
      number: 2,
      pattern: "この～・その～・あの～",
      usage: "Các từ này đứng trước danh từ để bổ nghĩa cho danh từ. この chỉ vật gần người nói, その chỉ vật gần người nghe, あの chỉ vật ở xa cả hai.",
      examples: [
        { japanese: "この本は私のほんです。", vietnamese: "Cuốn sách này là sách của tôi." },
        { japanese: "そのかさはサントスさんのかさです。", vietnamese: "Cái ô đó là của anh Santos." },
        { japanese: "あの靴は先生のくつです。", vietnamese: "Chiếc giày kia là của thầy giáo." }
      ],
      notes: "この・その・あの phải đi kèm một danh từ, không đứng độc lập như これ・それ・あれ."
    },
    {
      number: 3,
      pattern: "なんですか",
      usage: "Dùng để hỏi một đồ vật là gì. なん là cách đọc của 何 trong mẫu câu này.",
      examples: [
        { japanese: "これはなんですか。", vietnamese: "Đây là cái gì?" },
        { japanese: "それは本です。", vietnamese: "Đó là quyển sách." }
      ]
    },
    {
      number: 4,
      pattern: "そうです・そうじゃありません",
      usage: "Dùng để trả lời câu hỏi xác nhận một danh tính hoặc sự vật. はい、そうです nghĩa là đúng; いいえ、そうじゃありません nghĩa là không đúng.",
      examples: [
        { japanese: "はい、そうです。", vietnamese: "Vâng, đúng vậy." },
        { japanese: "いいえ、そうじゃありません。", vietnamese: "Không, không phải vậy." }
      ]
    },
    {
      number: 5,
      pattern: "Câu 1 か、Câu 2 か",
      usage: "Dùng để hỏi lựa chọn giữa hai khả năng. Khi trả lời, nêu trực tiếp lựa chọn đúng, không dùng はい hoặc いいえ.",
      examples: [
        { japanese: "これは本ですか、ノートですか。", vietnamese: "Đây là sách hay vở?" },
        { japanese: "ノートです。", vietnamese: "Là vở." }
      ]
    },
    {
      number: 6,
      pattern: "N1 の N2",
      usage: "の nối hai danh từ. Có thể biểu thị quan hệ bổ nghĩa, chẳng hạn sách về máy tính, hoặc quan hệ sở hữu, chẳng hạn ô của tôi.",
      examples: [
        { japanese: "パソコンの本", vietnamese: "Sách về máy tính." },
        { japanese: "私のかさ", vietnamese: "Ô của tôi." },
        { japanese: "ミラーさんのくつ", vietnamese: "Giày của anh Miller." }
      ]
    },
    {
      number: 7,
      pattern: "そうですか",
      usage: "Dùng để thể hiện rằng người nói đã tiếp nhận thông tin vừa nghe, tương đương với 'Vậy à?'. Khi nói, ngữ điệu ở cuối câu thường hạ xuống.",
      examples: [
        { japanese: "そうですか。", vietnamese: "Vậy à?" }
      ]
    }
  ],


exercises: [
  {
    id: 1,
    prompt: "Cái này là máy tính.",
    answers: [
      "これはパソコンです。"
    ],
    hiraganaAnswers: [
      "これはぱそこんです。"
    ],
    grammar: "これ",
    explanation: "これ chỉ đồ vật ở gần người nói."
  },
  {
    id: 2,
    prompt: "Cái đó là quyển sách.",
    answers: [
      "それは本です。",
      "それはほんです。"
    ],
    hiraganaAnswers: [
      "それはほんです。"
    ],
    grammar: "それ",
    explanation: "それ chỉ đồ vật ở gần người nghe."
  },
  {
    id: 3,
    prompt: "Cái kia là từ điển.",
    answers: [
      "あれは辞書です。",
      "あれはじしょです。"
    ],
    hiraganaAnswers: [
      "あれはじしょです。"
    ],
    grammar: "あれ",
    explanation: "あれ chỉ đồ vật ở xa cả người nói và người nghe."
  },
  {
    id: 4,
    prompt: "Cuốn sách này là sách của tôi.",
    answers: [
      "この本は私のほんです。",
      "この本は私の本です。"
    ],
    hiraganaAnswers: [
      "このほんはわたしのほんです。"
    ],
    grammar: "この～・N1 の N2",
    explanation: "この đứng trước danh từ; の biểu thị quan hệ sở hữu."
  },
  {
    id: 5,
    prompt: "Đây là cái gì?",
    answers: [
      "これはなんですか。",
      "これは何ですか。"
    ],
    hiraganaAnswers: [
      "これはなんですか。"
    ],
    grammar: "なんですか",
    explanation: "なんですか dùng để hỏi tên hoặc loại đồ vật."
  },
  {
    id: 6,
    prompt: "Vâng, đúng vậy.",
    answers: [
      "はい、そうです。"
    ],
    hiraganaAnswers: [
      "はい、そうです。"
    ],
    grammar: "そうです",
    explanation: "はい、そうです dùng để xác nhận điều vừa được hỏi."
  },
  {
    id: 7,
    prompt: "Đây là sách hay vở?",
    answers: [
      "これは本ですか、ノートですか。",
      "これはほんですか、ノートですか。"
    ],
    hiraganaAnswers: [
      "これはほんですか、のーとですか。"
    ],
    grammar: "Câu 1 か、Câu 2 か",
    explanation: "Câu hỏi lựa chọn nối hai phương án bằng か."
  },
  {
    id: 8,
    prompt: "Ô của tôi.",
    answers: [
      "私のかさ",
      "私の傘"
    ],
    hiraganaAnswers: [
      "わたしのかさ"
    ],
    grammar: "N1 の N2",
    explanation: "の biểu thị quan hệ sở hữu giữa hai danh từ."
  }
]

};
