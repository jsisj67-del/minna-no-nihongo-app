
// Dữ liệu Minna no Nihongo I - Bài 7.
window.MinnaData = window.MinnaData || {};
window.MinnaData.lesson07 = {
  id: 7,
  title: "Bài 7",

  vocabulary: [
    { number: 1, hiragana: "きります", kanji: "切ります", meaning: "cắt" },
    { number: 2, hiragana: "おくります", kanji: "送ります", meaning: "gửi" },
    { number: 3, hiragana: "あげます", kanji: "", meaning: "tặng, cho" },
    { number: 4, hiragana: "もらいます", kanji: "", meaning: "nhận" },
    { number: 5, hiragana: "かします", kanji: "貸します", meaning: "cho mượn" },
    { number: 6, hiragana: "かります", kanji: "借ります", meaning: "mượn" },
    { number: 7, hiragana: "かけます [でんわを～]", kanji: "", meaning: "gọi [điện thoại]" },
    { number: 8, hiragana: "て", kanji: "手", meaning: "tay" },
    { number: 9, hiragana: "はし", kanji: "箸", meaning: "đũa" },
    { number: 10, hiragana: "スプーン", kanji: "", meaning: "muỗng, thìa" },
    { number: 11, hiragana: "ナイフ", kanji: "", meaning: "con dao" },
    { number: 12, hiragana: "フォーク", kanji: "", meaning: "cái nĩa" },
    { number: 13, hiragana: "はさみ", kanji: "", meaning: "cái kéo" },
    { number: 14, hiragana: "ファクス", kanji: "", meaning: "máy fax" },
    { number: 15, hiragana: "ワープロ", kanji: "", meaning: "máy xử lý văn bản" },
    { number: 16, hiragana: "パソコン", kanji: "", meaning: "máy tính cá nhân" },
    { number: 17, hiragana: "パンチ", kanji: "", meaning: "dụng cụ đục lỗ giấy" },
    { number: 18, hiragana: "ホッチキス", kanji: "", meaning: "kim bấm, dập ghim" },
    { number: 19, hiragana: "セロテープ", kanji: "", meaning: "băng keo trong" },
    { number: 20, hiragana: "けしゴム", kanji: "消しゴム", meaning: "cục tẩy" },
    { number: 21, hiragana: "かみ", kanji: "紙", meaning: "giấy" },
    { number: 22, hiragana: "はな", kanji: "花", meaning: "hoa" },
    { number: 23, hiragana: "シャツ", kanji: "", meaning: "áo sơ mi" },
    { number: 24, hiragana: "プレゼント", kanji: "", meaning: "quà tặng" },
    { number: 25, hiragana: "にもつ", kanji: "荷物", meaning: "hành lý, đồ đạc" },
    { number: 26, hiragana: "おかね", kanji: "お金", meaning: "tiền" },
    { number: 27, hiragana: "きっぷ", kanji: "切符", meaning: "vé tàu, xe" },
    { number: 28, hiragana: "クリスマス", kanji: "", meaning: "Lễ Giáng sinh" },
    { number: 29, hiragana: "ちち", kanji: "父", meaning: "bố mình" },
    { number: 30, hiragana: "はは", kanji: "母", meaning: "mẹ mình" },
    { number: 31, hiragana: "これから", kanji: "", meaning: "từ bây giờ, từ nay" },
    { number: 32, hiragana: "おとうさん", kanji: "お父さん", meaning: "bố của người khác" },
    { number: 33, hiragana: "おかあさん", kanji: "お母さん", meaning: "mẹ của người khác" },
    { number: 34, hiragana: "もう", kanji: "", meaning: "đã, rồi" },
    { number: 35, hiragana: "まだ", kanji: "", meaning: "vẫn, vẫn chưa" },
    { number: 36, hiragana: "ごめんなさい", kanji: "", meaning: "xin lỗi" },
    { number: 37, hiragana: "いらっしゃい", kanji: "", meaning: "xin mời vào, chào mừng" },
    { number: 38, hiragana: "いってきます", kanji: "", meaning: "tôi đi đây (và sẽ quay về)" },
    { number: 39, hiragana: "しつれいします", kanji: "失礼します", meaning: "xin thất lễ, xin phép" },
    { number: 40, hiragana: "りょこう", kanji: "旅行", meaning: "du lịch, chuyến du lịch" },
    { number: 41, hiragana: "おみやげ", kanji: "お土産", meaning: "quà lưu niệm, quà biếu" },
    { number: 42, hiragana: "ヨーロッパ", kanji: "", meaning: "châu Âu" }
  ],

  grammar: [
    {
      number: 1,
      pattern: "Danh từ (công cụ, phương tiện) + で + Động từ",
      usage: "Trợ từ で đứng sau danh từ chỉ công cụ hoặc phương tiện được sử dụng để thực hiện hành động. Có thể hiểu là bằng, bằng cách sử dụng.",
      examples: [
        { japanese: "箸でごはんを食べます。", vietnamese: "Ăn cơm bằng đũa." },
        { japanese: "ナイフでパンを切ります。", vietnamese: "Cắt bánh mì bằng dao." },
        { japanese: "はさみで紙を切ります。", vietnamese: "Cắt giấy bằng kéo." },
        { japanese: "パソコンでレポートを書きます。", vietnamese: "Viết báo cáo bằng máy tính." }
      ],
      notes: "Phân biệt với Bài 5: で ở Bài 5 chỉ phương tiện di chuyển, thường đi với 行きます、来ます、帰ります. Ở Bài 7, で chỉ công cụ hoặc phương tiện dùng để thực hiện hành động. Ngoài ra, で còn có nghĩa chỉ địa điểm diễn ra hành động ở Bài 6."
    },
    {
      number: 2,
      pattern: "「Từ / câu」+ は + ～語で + 何ですか",
      usage: "Dùng để hỏi một từ hoặc câu được nói như thế nào trong một ngôn ngữ khác. ～語 có nghĩa là ngôn ngữ, ví dụ 日本語 là tiếng Nhật.",
      examples: [
        { japanese: "「Cảm ơn」は日本語で何ですか。", vietnamese: "Từ 'Cảm ơn' trong tiếng Nhật là gì?" },
        { japanese: "「ありがとう」はベトナム語で何ですか。", vietnamese: "ありがとう trong tiếng Việt có nghĩa là gì?" }
      ],
      notes: "何 trong cụm 何ですか được đọc là なん. Tên ngôn ngữ thường được đặt trước trợ từ で."
    },
    {
      number: 3,
      pattern: "N1 は N2 に N3 を あげます",
      usage: "Diễn tả người N1 cho hoặc tặng vật N3 cho người N2. N1 là người cho, N2 là người nhận. Trợ từ に đánh dấu người nhận.",
      examples: [
        { japanese: "友達にお金をあげます。", vietnamese: "Tôi cho bạn tiền." },
        { japanese: "山田さんはサントスさんに花をあげます。", vietnamese: "Anh Yamada tặng hoa cho anh Santos." },
        { japanese: "母は父にプレゼントをあげます。", vietnamese: "Mẹ tặng quà cho bố." }
      ],
      notes: "Khi lược bỏ chủ ngữ trong câu, người nói thường là người thực hiện hành động cho/tặng. あげます còn có thể thay bằng かします (cho mượn), おしえます (dạy, chỉ cho) khi phù hợp với ý nghĩa."
    },
    {
      number: 4,
      pattern: "N1 は N2 に N3 を もらいます",
      usage: "Diễn tả N1 nhận vật N3 từ N2. N1 là người nhận, N2 là người cho. Trợ từ に đánh dấu người cho.",
      examples: [
        { japanese: "木村さんは佐藤さんに花をもらいました。", vietnamese: "Chị Kimura nhận được hoa từ anh Sato." },
        { japanese: "山田さんにお菓子をもらいました。", vietnamese: "Tôi nhận được bánh kẹo từ anh Yamada." },
        { japanese: "先生に日本語を習います。", vietnamese: "Tôi học tiếng Nhật từ giáo viên." },
        { japanese: "さくらさんにCDを借りました。", vietnamese: "Tôi đã mượn đĩa CD từ Sakura." }
      ],
      notes: "Mẫu này nhìn từ phía người nhận, ngược với あげます. Có thể dùng もらいます với các động từ như かります (mượn), ならいます (học) để diễn tả việc nhận sự giúp đỡ hoặc kiến thức từ người khác."
    },
    {
      number: 5,
      pattern: "もう + Động từ thể ました",
      usage: "もう có nghĩa là đã, rồi. Đặt trước động từ thể quá khứ ました để hỏi hoặc diễn tả một hành động đã hoàn thành.",
      examples: [
        { japanese: "もう宿題をしましたか。", vietnamese: "Bạn đã làm bài tập chưa?" },
        { japanese: "はい、もうしました。", vietnamese: "Vâng, tôi làm rồi." },
        { japanese: "いいえ、まだです。", vietnamese: "Không, vẫn chưa." },
        { japanese: "もう昼ごはんを食べました。", vietnamese: "Tôi đã ăn cơm trưa rồi." }
      ],
      notes: "Khi trả lời rằng chưa thực hiện hành động, dùng いいえ、まだです。Không dùng しませんでした trong trường hợp này vì しませんでした diễn tả hành động đã không xảy ra trong quá khứ, không mang nghĩa vẫn chưa làm."
    }
  ],


exercises: [
  {
    id: "l7-e01",
    prompt: "Tôi cắt giấy bằng kéo.",
    answers: ["はさみで紙を切ります", "はさみで紙を切ります。"],
    hiraganaAnswers: ["はさみでかみをきります", "はさみでかみをきります。"],
    grammar: "Danh từ (công cụ) + で + Động từ",
    explanation: "はさみ là cái kéo, 紙 là giấy, 切ります là cắt. Trợ từ で chỉ công cụ dùng để cắt."
  },
  {
    id: "l7-e02",
    prompt: "Tôi ăn cơm bằng đũa.",
    answers: ["箸でごはんを食べます", "箸でごはんを食べます。", "はしでごはんを食べます", "はしでごはんを食べます。"],
    hiraganaAnswers: ["はしでごはんをたべます", "はしでごはんをたべます。"],
    grammar: "Danh từ (công cụ) + で + Động từ",
    explanation: "箸（はし）là đũa. で đứng sau danh từ chỉ công cụ, còn を đánh dấu đối tượng của hành động ăn."
  },
  {
    id: "l7-e03",
    prompt: "Tôi viết báo cáo bằng máy tính.",
    answers: ["パソコンでレポートを書きます", "パソコンでレポートを書きます。"],
    hiraganaAnswers: ["ぱそこんでれぽーとをかきます", "ぱそこんでれぽーとをかきます。"],
    grammar: "Danh từ (công cụ) + で + Động từ",
    explanation: "パソコン là máy tính cá nhân, レポート là báo cáo, 書きます là viết."
  },
  {
    id: "l7-e04",
    prompt: "Từ 'Cảm ơn' trong tiếng Nhật là gì?",
    answers: ["「ありがとう」は日本語で何ですか", "「ありがとう」は日本語で何ですか。", "ありがとうは日本語で何ですか", "ありがとうは日本語で何ですか。"],
    hiraganaAnswers: ["「ありがとう」はにほんごでなんですか", "「ありがとう」はにほんごでなんですか。", "ありがとうはにほんごでなんですか", "ありがとうはにほんごでなんですか。"],
    grammar: "「Từ / câu」+ は + ～語で + 何ですか",
    explanation: "日本語 là tiếng Nhật. で chỉ ngôn ngữ dùng để diễn đạt từ hoặc câu được hỏi."
  },
  {
    id: "l7-e05",
    prompt: "Tôi tặng hoa cho bạn.",
    answers: ["友達に花をあげます", "友達に花をあげます。", "ともだちにはなをあげます", "ともだちにはなをあげます。"],
    hiraganaAnswers: ["ともだちにはなをあげます", "ともだちにはなをあげます。"],
    grammar: "N1 は N2 に N3 を あげます",
    explanation: "あげます là cho/tặng. 友達に chỉ người nhận, 花を là vật được tặng."
  },
  {
    id: "l7-e06",
    prompt: "Anh Yamada tặng hoa cho anh Santos.",
    answers: ["山田さんはサントスさんに花をあげます", "山田さんはサントスさんに花をあげます。"],
    hiraganaAnswers: ["やまださんはさんとすさんにはなをあげます", "やまださんはさんとすさんにはなをあげます。"],
    grammar: "N1 は N2 に N3 を あげます",
    explanation: "山田さん là người tặng, サントスさん là người nhận, 花 là vật được tặng."
  },
  {
    id: "l7-e07",
    prompt: "Tôi cho bạn mượn tiền.",
    answers: ["友達にお金を貸します", "友達にお金を貸します。", "ともだちにおかねをかします", "ともだちにおかねをかします。"],
    hiraganaAnswers: ["ともだちにおかねをかします", "ともだちにおかねをかします。"],
    grammar: "Động từ かします",
    explanation: "貸します（かします）là cho mượn. Người cho mượn đứng trước trợ từ に."
  },
  {
    id: "l7-e08",
    prompt: "Tôi dạy tiếng Nhật cho bạn.",
    answers: ["友達に日本語を教えます", "友達に日本語を教えます。", "ともだちににほんごをおしえます", "ともだちににほんごをおしえます。"],
    hiraganaAnswers: ["ともだちににほんごをおしえます", "ともだちににほんごをおしえます。"],
    grammar: "Động từ おしえます",
    explanation: "教えます（おしえます）là dạy hoặc chỉ cho. 友達に là người được dạy."
  },
  {
    id: "l7-e09",
    prompt: "Tôi nhận được hoa từ chị Sakura.",
    answers: ["さくらさんに花をもらいます", "さくらさんに花をもらいます。", "さくらさんにはなをもらいます", "さくらさんにはなをもらいます。"],
    hiraganaAnswers: ["さくらさんにはなをもらいます", "さくらさんにはなをもらいます。"],
    grammar: "N1 は N2 に N3 を もらいます",
    explanation: "もらいます là nhận. Người cho đứng trước に, vật nhận được đứng trước を."
  },
  {
    id: "l7-e10",
    prompt: "Tôi đã mượn đĩa CD từ Sakura.",
    answers: ["さくらさんにCDを借りました", "さくらさんにCDを借りました。", "さくらさんにＣＤを借りました", "さくらさんにＣＤを借りました。"],
    hiraganaAnswers: ["さくらさんにしーでぃーをかりました", "さくらさんにしーでぃーをかりました。"],
    grammar: "Động từ かります",
    explanation: "借りました là dạng quá khứ của 借ります (mượn). さくらさんに chỉ người cho mượn."
  },
  {
    id: "l7-e11",
    prompt: "Tôi học tiếng Nhật từ giáo viên.",
    answers: ["先生に日本語を習います", "先生に日本語を習います。", "せんせいににほんごをならいます", "せんせいににほんごをならいます。"],
    hiraganaAnswers: ["せんせいににほんごをならいます", "せんせいににほんごをならいます。"],
    grammar: "Động từ ならいます",
    explanation: "習います（ならいます）là học từ một người hướng dẫn. 先生に là người dạy."
  },
  {
    id: "l7-e12",
    prompt: "Bạn đã làm bài tập chưa?",
    answers: ["もう宿題をしましたか", "もう宿題をしましたか。", "もうしゅくだいをしましたか", "もうしゅくだいをしましたか。"],
    hiraganaAnswers: ["もうしゅくだいをしましたか", "もうしゅくだいをしましたか。"],
    grammar: "もう + Động từ thể ました",
    explanation: "もう宿題をしましたか hỏi người nghe đã làm bài tập hay chưa. しました là dạng quá khứ của します."
  },
  {
    id: "l7-e13",
    prompt: "Vâng, tôi làm rồi.",
    answers: ["はい、もうしました", "はい、もうしました。", "はいもうしました", "はいもうしました。"],
    hiraganaAnswers: ["はい、もうしました", "はい、もうしました。", "はいもうしました", "はいもうしました。"],
    grammar: "もう + Động từ thể ました",
    explanation: "もうしました diễn tả hành động đã hoàn thành."
  },
  {
    id: "l7-e14",
    prompt: "Không, tôi vẫn chưa.",
    answers: ["いいえ、まだです", "いいえ、まだです。", "いいえまだです", "いいえまだです。"],
    hiraganaAnswers: ["いいえ、まだです", "いいえ、まだです。", "いいえまだです", "いいえまだです。"],
    grammar: "もう + Động từ thể ました",
    explanation: "Khi chưa thực hiện hành động, câu trả lời tự nhiên là いいえ、まだです。"
  },
  {
    id: "l7-e15",
    prompt: "Tôi đã tặng quà cho mẹ.",
    answers: ["母にプレゼントをあげました", "母にプレゼントをあげました。", "ははにプレゼントをあげました", "ははにプレゼントをあげました。"],
    hiraganaAnswers: ["ははにぷれぜんとをあげました", "ははにぷれぜんとをあげました。"],
    grammar: "N1 は N2 に N3 を あげます",
    explanation: "母（はは）là mẹ mình. あげました là dạng quá khứ của あげます, diễn tả đã tặng."
  }
]

};
