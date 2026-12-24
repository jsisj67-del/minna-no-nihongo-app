// Minna no Nihongo I - Bài 3
// Nguồn: nội dung Bài 3 do người học cung cấp.
// Đã chuẩn hóa nghĩa của じゃ thành "vậy thì/thế thì".

window.MinnaData = window.MinnaData || {};

window.MinnaData.lesson03 = {
  id: 3,
  title: "Bài 3",

  vocabulary: [
    { number: 1, hiragana: "ここ", kanji: "", meaning: "Chỗ này, đây" },
    { number: 2, hiragana: "そこ", kanji: "", meaning: "Chỗ đó, đó" },
    { number: 3, hiragana: "あそこ", kanji: "", meaning: "Chỗ kia, kia" },
    { number: 4, hiragana: "どこ", kanji: "", meaning: "Chỗ nào, đâu" },
    { number: 5, hiragana: "こちら", kanji: "", meaning: "Phía này, đằng này, chỗ này, đây (cách nói lịch sự của ここ)" },
    { number: 6, hiragana: "そちら", kanji: "", meaning: "Phía đó, đằng đó, chỗ đó, đó (cách nói lịch sự của そこ)" },
    { number: 7, hiragana: "あちら", kanji: "", meaning: "Phía kia, đằng kia, chỗ kia, kia (cách nói lịch sự của あそこ)" },
    { number: 8, hiragana: "どちら", kanji: "", meaning: "Phía nào, đằng nào, chỗ nào, đâu (cách nói lịch sự của どこ)" },
    { number: 9, hiragana: "きょうしつ", kanji: "教室", meaning: "Lớp học, phòng học" },
    { number: 10, hiragana: "しょくどう", kanji: "食堂", meaning: "Nhà ăn" },
    { number: 11, hiragana: "じむしょ", kanji: "事務所", meaning: "Văn phòng" },
    { number: 12, hiragana: "かいぎしつ", kanji: "会議室", meaning: "Phòng họp" },
    { number: 13, hiragana: "うけつけ", kanji: "受付", meaning: "Bộ phận tiếp tân, phòng thường trực, lễ tân" },
    { number: 14, hiragana: "ロビー", kanji: "", meaning: "Hành lang, đại sảnh" },
    { number: 15, hiragana: "へや", kanji: "部屋", meaning: "Căn phòng" },
    { number: 16, hiragana: "トイレ（おてあらい）", kanji: "（お手洗い）", meaning: "Nhà vệ sinh, phòng vệ sinh, toa-lét" },
    { number: 17, hiragana: "かいだん", kanji: "階段", meaning: "Cầu thang" },
    { number: 18, hiragana: "エレベーター", kanji: "", meaning: "Thang máy" },
    { number: 19, hiragana: "エスカレーター", kanji: "", meaning: "Thang cuốn" },
    { number: 20, hiragana: "おくに", kanji: "お国", meaning: "Đất nước" },
    { number: 21, hiragana: "かいしゃ", kanji: "会社", meaning: "Công ty" },
    { number: 22, hiragana: "うち", kanji: "", meaning: "Nhà" },
    { number: 23, hiragana: "でんわ", kanji: "電話", meaning: "Máy điện thoại, điện thoại" },
    { number: 24, hiragana: "くつ", kanji: "靴", meaning: "Giày" },
    { number: 25, hiragana: "ネクタイ", kanji: "", meaning: "Cà vạt" },
    { number: 26, hiragana: "ワイン", kanji: "", meaning: "Rượu vang" },
    { number: 27, hiragana: "たばこ", kanji: "", meaning: "Thuốc lá" },
    { number: 28, hiragana: "うりば", kanji: "売り場", meaning: "Quầy bán hàng (trong cửa hàng bách hóa)" },
    { number: 29, hiragana: "ちか", kanji: "地下", meaning: "Tầng hầm, dưới mặt đất" },
    { number: 30, hiragana: "～かい（～がい）", kanji: "～階", meaning: "Tầng thứ ～" },
    { number: 31, hiragana: "なんがい", kanji: "何階", meaning: "Tầng mấy" },
    { number: 32, hiragana: "～えん", kanji: "～円", meaning: "Yên (đơn vị tiền Nhật)" },
    { number: 33, hiragana: "いくら", kanji: "", meaning: "Bao nhiêu tiền" },
    { number: 34, hiragana: "ひゃく", kanji: "百", meaning: "Trăm" },
    { number: 35, hiragana: "せん", kanji: "千", meaning: "Nghìn" },
    { number: 36, hiragana: "まん", kanji: "万", meaning: "Mười nghìn, vạn" },
    { number: 37, hiragana: "すみません", kanji: "", meaning: "Xin lỗi, làm phiền" },
    { number: 38, hiragana: "～でございます", kanji: "", meaning: "Cách nói lịch sự của です" },
    { number: 39, hiragana: "～をみせてください", kanji: "～を見せてください", meaning: "Cho tôi xem ～" },
    { number: 40, hiragana: "じゃ", kanji: "", meaning: "Vậy thì, thế thì" },
    { number: 41, hiragana: "～をください", kanji: "", meaning: "Cho tôi ～" },
    { number: 42, hiragana: "しんおおさか", kanji: "新大阪", meaning: "Tên một nhà ga ở Osaka" },
    { number: 43, hiragana: "イタリア", kanji: "", meaning: "Ý" },
    { number: 44, hiragana: "スイス", kanji: "", meaning: "Thụy Sĩ" },
    { number: 45, hiragana: "ＭＴ／ヨーネン／アキックス", kanji: "", meaning: "Tên các công ty giả tưởng" }
  ],

  grammar: [
    {
      number: 1,
      pattern: "ここ・そこ・あそこ・どこ ／ こちら・そちら・あちら・どちら",
      usage: "Đây là các đại từ chỉ địa điểm. ここ chỉ nơi gần người nói; そこ chỉ nơi gần người nghe; あそこ chỉ nơi xa cả hai người; どこ dùng để hỏi địa điểm. こちら・そちら・あちら・どちら là các cách nói lịch sự tương ứng.",
      examples: [
        { japanese: "ここは教室です。", vietnamese: "Đây là phòng học." },
        { japanese: "食堂はそこです。", vietnamese: "Nhà ăn ở chỗ đó." },
        { japanese: "トイレはあそこです。", vietnamese: "Nhà vệ sinh ở đằng kia." },
        { japanese: "受付はどこですか。", vietnamese: "Quầy lễ tân ở đâu?" },
        { japanese: "銀行はどちらですか。", vietnamese: "Ngân hàng ở đâu ạ?" }
      ],
      notes: "どちら lịch sự hơn どこ. Các từ chỉ địa điểm này có thể được dùng như danh từ."
    },
    {
      number: 2,
      pattern: "N1 は N2（địa điểm）です",
      usage: "Dùng để nói người hoặc vật ở địa điểm nào. N1 là người hoặc vật cần xác định vị trí; N2 là địa điểm.",
      examples: [
        { japanese: "学校はあそこです。", vietnamese: "Trường học ở đằng kia." },
        { japanese: "ミラーさんは２階です。", vietnamese: "Anh Miller ở tầng 2." },
        { japanese: "トイレは３階です。", vietnamese: "Nhà vệ sinh ở tầng 3." },
        { japanese: "ここはどこですか。", vietnamese: "Đây là đâu?" }
      ],
      notes: "Khi hỏi địa điểm, có thể dùng どこですか hoặc cách nói lịch sự どちらですか."
    },
    {
      number: 3,
      pattern: "N1 の N2",
      usage: "の nối hai danh từ để biểu thị quan hệ sở hữu, xuất xứ hoặc nguồn gốc. Trong bài này, cấu trúc được dùng để nói sản phẩm có nguồn gốc từ quốc gia hoặc công ty nào.",
      examples: [
        { japanese: "フランスのワイン", vietnamese: "Rượu vang của Pháp." },
        { japanese: "ブラジルのコーヒー", vietnamese: "Cà phê của Brazil." },
        { japanese: "ベトナムのフォー", vietnamese: "Phở của Việt Nam." }
      ]
    },
    {
      number: 4,
      pattern: "いくらですか",
      usage: "Dùng để hỏi giá tiền của một món đồ. Có thể nêu tên món đồ trước câu hỏi いくらですか.",
      examples: [
        { japanese: "このワインはいくらですか。", vietnamese: "Chai rượu vang này bao nhiêu tiền?" },
        { japanese: "２３００円です。", vietnamese: "Giá là 2.300 yên." },
        { japanese: "これはいくらですか。", vietnamese: "Cái này bao nhiêu tiền?" }
      ],
      notes: "円（えん） là đơn vị tiền tệ của Nhật Bản."
    }
  ],


exercises: [
  {
    id: 1,
    prompt: "Đây là phòng học.",
    answers: ["ここは教室です。", "ここはきょうしつです。"],
    hiraganaAnswers: ["ここはきょうしつです。"],
    grammar: "ここ",
    explanation: "ここ chỉ địa điểm gần người nói; 教室（きょうしつ） là phòng học."
  },
  {
    id: 2,
    prompt: "Nhà ăn ở chỗ đó.",
    answers: ["食堂はそこです。", "しょくどうはそこです。"],
    hiraganaAnswers: ["しょくどうはそこです。"],
    grammar: "そこ・N は địa điểm です",
    explanation: "そこ chỉ địa điểm gần người nghe."
  },
  {
    id: 3,
    prompt: "Nhà vệ sinh ở đằng kia.",
    answers: ["トイレはあそこです。"],
    hiraganaAnswers: ["といれはあそこです。"],
    grammar: "あそこ",
    explanation: "あそこ chỉ địa điểm xa cả người nói và người nghe."
  },
  {
    id: 4,
    prompt: "Quầy lễ tân ở đâu?",
    answers: ["受付はどこですか。", "うけつけはどこですか。"],
    hiraganaAnswers: ["うけつけはどこですか。"],
    grammar: "どこ",
    explanation: "どこ là từ nghi vấn dùng để hỏi địa điểm."
  },
  {
    id: 5,
    prompt: "Ngân hàng ở đâu ạ?",
    answers: ["銀行はどちらですか。", "ぎんこうはどちらですか。"],
    hiraganaAnswers: ["ぎんこうはどちらですか。"],
    grammar: "どちら",
    explanation: "どちら là cách hỏi địa điểm lịch sự hơn どこ."
  },
  {
    id: 6,
    prompt: "Trường học ở đằng kia.",
    answers: ["学校はあそこです。", "がっこうはあそこです。"],
    hiraganaAnswers: ["がっこうはあそこです。"],
    grammar: "N は địa điểm です",
    explanation: "Mẫu N1 は N2 です dùng để xác định vị trí của người hoặc vật."
  },
  {
    id: 7,
    prompt: "Rượu vang của Pháp.",
    answers: ["フランスのワイン"],
    hiraganaAnswers: ["ふらんすのわいん"],
    grammar: "N1 の N2",
    explanation: "の nối hai danh từ, biểu thị nguồn gốc hoặc xuất xứ."
  },
  {
    id: 8,
    prompt: "Cà phê của Brazil.",
    answers: ["ブラジルのコーヒー"],
    hiraganaAnswers: ["ぶらじるのこーひー"],
    grammar: "N1 の N2",
    explanation: "ブラジル là Brazil; の biểu thị nguồn gốc của cà phê."
  },
  {
    id: 9,
    prompt: "Chai rượu vang này bao nhiêu tiền?",
    answers: ["このワインはいくらですか。"],
    hiraganaAnswers: ["このわいんはいくらですか。"],
    grammar: "いくらですか",
    explanation: "いくらですか dùng để hỏi giá tiền."
  },
  {
    id: 10,
    prompt: "Giá là 2.300 yên.",
    answers: ["２３００円です。", "2300円です。", "二千三百円です。"],
    hiraganaAnswers: ["にせんさんびゃくえんです。"],
    grammar: "～円",
    explanation: "円（えん） là đơn vị tiền Nhật; ２３００円 là 2.300 yên."
  },
  {
    id: 11,
    prompt: "Vậy thì, cho tôi xem đôi giày này.",
    answers: ["じゃ、このくつを見せてください。", "じゃ、この靴を見せてください。"],
    hiraganaAnswers: ["じゃ、このくつをみせてください。"],
    grammar: "じゃ・～を見せてください",
    explanation: "じゃ có nghĩa là vậy thì; ～を見せてください dùng để yêu cầu cho xem một món đồ."
  },
  {
    id: 12,
    prompt: "Cho tôi rượu vang.",
    answers: ["ワインをください。"],
    hiraganaAnswers: ["わいんをください。"],
    grammar: "～をください",
    explanation: "～をください dùng để yêu cầu hoặc gọi món đồ muốn nhận."
  }
]

};
