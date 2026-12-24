// Dữ liệu Minna no Nihongo I - Bài 21.
window.MinnaData = window.MinnaData || {};

window.MinnaData.lesson21 = {
  id: 21,
  title: "Bài 21",

  vocabulary: [
    { number: 1, hiragana: "おもいます", kanji: "思います", meaning: "nghĩ" },
    { number: 2, hiragana: "いいます", kanji: "言います", meaning: "nói" },
    { number: 3, hiragana: "たります", kanji: "足ります", meaning: "đủ" },
    { number: 4, hiragana: "かちます", kanji: "勝ちます", meaning: "thắng" },
    { number: 5, hiragana: "まけます", kanji: "負けます", meaning: "thua" },
    { number: 6, hiragana: "あります", kanji: "", meaning: "được tổ chức" },
    { number: 7, hiragana: "やくにたちます", kanji: "役に立ちます", meaning: "giúp ích" },
    { number: 8, hiragana: "むだ", kanji: "", meaning: "vô ích" },
    { number: 9, hiragana: "ふべん", kanji: "不便", meaning: "bất tiện" },
    { number: 10, hiragana: "おなじ", kanji: "同じ", meaning: "giống" },
    { number: 11, hiragana: "すごい", kanji: "", meaning: "giỏi, tuyệt vời" },
    { number: 12, hiragana: "しゅしょう", kanji: "首相", meaning: "thủ tướng" },
    { number: 13, hiragana: "だいとうりょう", kanji: "大統領", meaning: "tổng thống" },
    { number: 14, hiragana: "せいじ", kanji: "政治", meaning: "chính trị" },
    { number: 15, hiragana: "ニュース", kanji: "", meaning: "tin tức" },
    { number: 16, hiragana: "スピーチ", kanji: "", meaning: "bài phát biểu" },
    { number: 17, hiragana: "しあい", kanji: "試合", meaning: "trận đấu" },
    { number: 18, hiragana: "アルバイト", kanji: "", meaning: "việc làm thêm" },
    { number: 19, hiragana: "いけん", kanji: "意見", meaning: "ý kiến" },
    { number: 20, hiragana: "はなし", kanji: "話", meaning: "câu chuyện" },
    { number: 21, hiragana: "ユーモア", kanji: "", meaning: "hài hước" },
    { number: 22, hiragana: "デザイン", kanji: "", meaning: "thiết kế" },
    { number: 23, hiragana: "こうつう", kanji: "交通", meaning: "giao thông" },
    { number: 24, hiragana: "ラッシュ", kanji: "", meaning: "giờ cao điểm" },
    { number: 25, hiragana: "さいきん", kanji: "最近", meaning: "gần đây" },
    { number: 26, hiragana: "たぶん", kanji: "", meaning: "chắc, có thể" },
    { number: 27, hiragana: "きっと", kanji: "", meaning: "chắc chắn, nhất định" },
    { number: 28, hiragana: "ほんとうに", kanji: "本当に", meaning: "thật sự" },
    { number: 29, hiragana: "そんなに", kanji: "", meaning: "(không) ~ lắm" },
    { number: 30, hiragana: "～について", kanji: "", meaning: "về ~" },
    { number: 31, hiragana: "しかたがありません", kanji: "", meaning: "không còn cách nào khác" },
    { number: 32, hiragana: "しばらくですね", kanji: "", meaning: "lâu rồi không gặp" },
    { number: 33, hiragana: "～でものみませんか", kanji: "～でも飲みませんか", meaning: "uống (cà phê, rượu...) nhé" },
    { number: 34, hiragana: "みないと…", kanji: "見ないと…", meaning: "phải xem…" },
    { number: 35, hiragana: "もちろん", kanji: "", meaning: "tất nhiên" },
    { number: 36, hiragana: "カンガルー", kanji: "", meaning: "căn-gu-ru" }
  ],

  grammar: [
    {
      number: 1,
      pattern: "Thể thông thường + と思います",
      usage:
        "Dùng để nêu cảm nghĩ, cảm tưởng, ý kiến hoặc sự phỏng đoán của người nói về một vấn đề nào đó. Động từ, tính từ đuôi い, tính từ đuôi な và danh từ đều chia về thể thông thường trước と思います.",
      alternatives: [
        "V (thể thông thường) + と思います.",
        "Aい (thể thông thường) + と思います.",
        "Aな (thể thông thường: bỏ だ ở hiện tại khẳng định, dùng だった / じゃなかった ở quá khứ) + と思います.",
        "N (thể thông thường: bỏ だ ở hiện tại khẳng định, dùng だった / じゃなかった ở quá khứ) + と思います."
      ],
      examples: [
        {
          japanese: "来週のテストは難しいと思います。",
          vietnamese: "Tôi nghĩ rằng bài kiểm tra tuần sau sẽ khó."
        },
        {
          japanese: "そのデザインは便利だと思います。",
          vietnamese: "Tôi nghĩ thiết kế đó tiện lợi."
        },
        {
          japanese: "明日の試合はきっと勝つと思います。",
          vietnamese: "Tôi nghĩ trận đấu ngày mai chắc chắn sẽ thắng."
        }
      ],
      notes:
        "Với tính từ đuôi な và danh từ ở hiện tại khẳng định, không dùng だ trước と思います (nói 暇だと思います, không nói 暇だと思います)."
    },
    {
      number: 2,
      pattern: "N についてどう思いますか",
      usage:
        "Dùng để hỏi ý kiến, đánh giá hoặc cảm nhận của người nghe về danh từ N.",
      alternatives: [
        "N についてどう思いますか。",
        "N についてどう思いましたか（quá khứ）。"
      ],
      examples: [
        {
          japanese: "日本語についてどう思いますか。",
          vietnamese: "Bạn nghĩ thế nào về tiếng Nhật?"
        },
        {
          japanese: "最近の交通についてどう思いますか。",
          vietnamese: "Bạn nghĩ gì về tình hình giao thông gần đây?"
        }
      ]
    },
    {
      number: 3,
      pattern: "～と言います / ～と言いました",
      usage:
        "Dùng để truyền đạt lời nói trực tiếp hoặc gián tiếp. Lời dẫn trực tiếp đặt trong ngoặc 「」; lời dẫn gián tiếp dùng thể thông thường trước と言います / と言いました.",
      alternatives: [
        "「Lời dẫn trực tiếp」と言います。",
        "Thể thông thường + と言います / と言いました（lời dẫn gián tiếp）。"
      ],
      examples: [
        {
          japanese: "食事の前に「いただきます」と言います。",
          vietnamese: "Trước bữa ăn thì nói là 「いただきます」."
        },
        {
          japanese: "先生は明日友達を迎えに行くと言いました。",
          vietnamese: "Thầy giáo nói rằng ngày mai sẽ đi đón bạn."
        },
        {
          japanese: "ミラーさんはニュースを見たと言いました。",
          vietnamese: "Anh Miller nói rằng đã xem tin tức."
        }
      ]
    },
    {
      number: 4,
      pattern: "Thể thông thường + でしょう",
      usage:
        "Dùng để xác nhận lại suy đoán hoặc tìm kiếm sự đồng tình của người nghe (thường lên giọng ở cuối câu).",
      alternatives: [
        "V / Aい / Aな / N (thể thông thường) + でしょう？"
      ],
      examples: [
        {
          japanese: "今日は暑いでしょう？",
          vietnamese: "Hôm nay trời nóng nhỉ?"
        },
        {
          japanese: "ラッシュの時間は不便でしょう？",
          vietnamese: "Giờ cao điểm chắc bất tiện nhỉ?"
        }
      ],
      notes:
        "Khi đi với phó từ たぶん hoặc きっと trong câu khẳng định/phỏng đoán, でしょう mang sắc thái phỏng đoán nhiều hơn là hỏi đồng tình."
    }
  ],

  exercises: [
    {
      id: "l21-e01",
      prompt: "Tôi nghĩ rằng bài kiểm tra tuần sau sẽ khó.",
      answers: ["来週のテストは難しいと思います。"],
      hiraganaAnswers: ["らいしゅうのテストはむずかしいとおもいます。"],
      grammar: "Thể thông thường + と思います",
      explanation: "難しい là tính từ đuôi い nên giữ nguyên dạng thể thông thường trước と思います."
    },
    {
      id: "l21-e02",
      prompt: "Tôi nghĩ trận đấu ngày mai chắc chắn sẽ thắng.",
      answers: ["明日の試合はきっと勝つと思います。"],
      hiraganaAnswers: ["あしたのしあいはきっとかつとおもいます。"],
      grammar: "Thể thông thường + と思います",
      explanation: "勝ちます → 勝つ (thể từ điển/thông thường). きっと thường đi với thể khẳng định."
    },
    {
      id: "l21-e03",
      prompt: "Tôi nghĩ ý kiến đó không ích gì (vô ích).",
      answers: ["その意見はむだだと思います。"],
      hiraganaAnswers: ["そのいけんはむだだとおもいます。"],
      grammar: "Thể thông thường + と思います",
      explanation: "むだ là tính từ đuôi な nên ở hiện tại khẳng định giữ だと思う trước 思います."
    },
    {
      id: "l21-e04",
      prompt: "Tôi nghĩ gần đây giao thông không bất tiện lắm.",
      answers: ["最近の交通はそんなに不便じゃないと思います。"],
      hiraganaAnswers: ["さいきんのこうつうはそんなにふべんじゃないとおもいます。"],
      grammar: "Thể thông thường + と思います",
      explanation: "Phủ định của ふべん là ふべんじゃない / ふべんではない."
    },
    {
      id: "l21-e05",
      prompt: "Bạn nghĩ thế nào về tiếng Nhật?",
      answers: ["日本語についてどう思いますか。"],
      hiraganaAnswers: ["にほんごについてどうおもいますか。"],
      grammar: "N についてどう思いますか",
      explanation: "Dùng について để nêu chủ đề, どう思いますか để hỏi ý kiến."
    },
    {
      id: "l21-e06",
      prompt: "Bạn nghĩ gì về bài phát biểu hôm nay?",
      answers: ["今日のスピーチについてどう思いますか。"],
      hiraganaAnswers: ["きょうのスピーチについてどうおもいますか。"],
      grammar: "N についてどう思いますか",
      explanation: "Áp dụng trực tiếp mẫu N についてどう思いますか."
    },
    {
      id: "l21-e07",
      prompt: "Trước bữa ăn thì nói gì?",
      answers: ["食事の前に何と言いますか。"],
      hiraganaAnswers: ["しょくじのまえになんといいますか。"],
      grammar: "～と言います",
      explanation: "Hỏi nội dung lời nói dùng 何と言いますか."
    },
    {
      id: "l21-e08",
      prompt: "Trước bữa ăn thì nói là 「いただきます」.",
      answers: ["食事の前に「いただきます」と言います。"],
      hiraganaAnswers: ["しょくじのまえに「いただきます」といいます。"],
      grammar: "～と言います",
      explanation: "Lời dẫn trực tiếp đặt trong 「」 trước と言います."
    },
    {
      id: "l21-e09",
      prompt: "Thầy giáo nói rằng ngày mai sẽ đi đón bạn.",
      answers: ["先生は明日友達を迎えに行くと言いました。"],
      hiraganaAnswers: ["せんせいはあしたともだちをむかえにいくといいました。"],
      grammar: "～と言います / ～と言いました",
      explanation: "Lời dẫn gián tiếp dùng thể thông thường (行く) trước と言いました."
    },
    {
      id: "l21-e10",
      prompt: "Anh ấy nói rằng trận đấu đã thua.",
      answers: ["彼は試合に負けたと言いました。"],
      hiraganaAnswers: ["かれはしあいにまけたといいました。"],
      grammar: "～と言います / ～と言いました",
      explanation: "負けました → 負けた (quá khứ thông thường) trước と言いました."
    },
    {
      id: "l21-e11",
      prompt: "Hôm nay trời nóng nhỉ?",
      answers: ["今日は暑いでしょう？"],
      hiraganaAnswers: ["きょうはあついでしょう？"],
      grammar: "Thể thông thường + でしょう",
      explanation: "Dùng でしょう với ngữ điệu lên giọng để mong đợi sự đồng tình."
    },
    {
      id: "l21-e12",
      prompt: "Tin tức đó thật sự rất giỏi/tuyệt vời nhỉ?",
      answers: ["そのニュースは本当にすごいでしょう？"],
      hiraganaAnswers: ["そのニュースはほんとうにすごいでしょう？"],
      grammar: "Thể thông thường + でしょう",
      explanation: "すごい + でしょう hỏi xác nhận cảm nhận."
    },
    {
      id: "l21-e13",
      prompt: "Chắc chắn cuộc họp sẽ được tổ chức.",
      answers: ["会議はきっとあると思います。"],
      hiraganaAnswers: ["かいぎはきっとあるとおもいます。"],
      grammar: "Thể thông thường + と思います",
      explanation: "あります ở thể thông thường là ある."
    },
    {
      id: "l21-e14",
      prompt: "Giờ cao điểm chắc không còn cách nào khác nhỉ.",
      answers: ["ラッシュの時間はしかたがないでしょう。"],
      hiraganaAnswers: ["ラッシュのじかんはしかたがないでしょう。"],
      grammar: "Thể thông thường + でしょう",
      explanation: "しかたがありません → しかたがない (thể thông thường)."
    },
    {
      id: "l21-e15",
      prompt: "Thủ tướng nói rằng chính trị gần đây có ích.",
      answers: ["首相は最近の政治は役に立つと言いました。"],
      hiraganaAnswers: ["しゅしょうはさいきんのせいじはやくにたつといいました。"],
      grammar: "～と言います / ～と言いました",
      explanation: "役に立ちます → 役に立つ trước と言いました."
    },
    {
      id: "l21-e16",
      prompt: "Lâu rồi không gặp, đi uống gì đó nhé.",
      answers: ["しばらくですね。何かでも飲みませんか。"],
      hiraganaAnswers: ["しばらくですね。なにかでものみませんか。"],
      grammar: "～でも飲みませんか",
      explanation: "Mẫu lời mời nhẹ nhàng kết hợp với lời chào đầu bài."
    }
  ]
};
