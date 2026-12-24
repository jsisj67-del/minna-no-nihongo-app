
// Dữ liệu Minna no Nihongo I - Bài 13.
window.MinnaData = window.MinnaData || {};

window.MinnaData.lesson13 = {
  id: 13,
  title: "Bài 13",

  vocabulary: [
    { number: 1, hiragana: "あそびます", kanji: "遊びます", meaning: "chơi" },
    { number: 2, hiragana: "およぎます", kanji: "泳ぎます", meaning: "bơi" },
    { number: 3, hiragana: "むかえます", kanji: "迎えます", meaning: "đón" },
    { number: 4, hiragana: "つかれます", kanji: "疲れます", meaning: "mệt" },
    { number: 5, hiragana: "だします[てがみを～]", kanji: "出します[手紙を～]", meaning: "gửi [thư]" },
    { number: 6, hiragana: "はいります[きっさてんに～]", kanji: "入ります[喫茶店に～]", meaning: "vào [quán giải khát]" },
    { number: 7, hiragana: "でます[きっさてんを～]", kanji: "出ます[喫茶店を～]", meaning: "ra, ra khỏi [quán giải khát]" },
    { number: 8, hiragana: "けっこんします", kanji: "結婚します", meaning: "kết hôn, lập gia đình, cưới" },
    { number: 9, hiragana: "かいものします", kanji: "買い物します", meaning: "mua hàng, mua sắm" },
    { number: 10, hiragana: "しょくじします", kanji: "食事します", meaning: "ăn cơm" },
    { number: 11, hiragana: "さんぽします[こうえんを～]", kanji: "散歩します[公園を～]", meaning: "đi dạo [ở công viên]" },
    { number: 12, hiragana: "たいへん[な]", kanji: "大変[な]", meaning: "vất vả, khó khăn, khổ" },
    { number: 13, hiragana: "ほしい", kanji: "欲しい", meaning: "muốn có" },
    { number: 14, hiragana: "さびしい", kanji: "寂しい", meaning: "buồn, cô đơn" },
    { number: 15, hiragana: "ひろい", kanji: "広い", meaning: "rộng" },
    { number: 16, hiragana: "せまい", kanji: "狭い", meaning: "chật, hẹp" },
    { number: 17, hiragana: "しやくしょ", kanji: "市役所", meaning: "văn phòng hành chính thành phố" },
    { number: 18, hiragana: "プール", kanji: "", meaning: "bể bơi" },
    { number: 19, hiragana: "かわ", kanji: "川", meaning: "sông" },
    { number: 20, hiragana: "けいざい", kanji: "経済", meaning: "kinh tế" },
    { number: 21, hiragana: "びじゅつ", kanji: "美術", meaning: "mỹ thuật" },
    { number: 22, hiragana: "つり", kanji: "釣り", meaning: "việc câu cá; 釣りをします: câu cá" },
    { number: 23, hiragana: "スキー", kanji: "", meaning: "việc trượt tuyết; スキーをします: trượt tuyết" },
    { number: 24, hiragana: "かいぎ", kanji: "会議", meaning: "cuộc họp; 会議をします: họp" },
    { number: 25, hiragana: "とうろく", kanji: "登録", meaning: "việc đăng ký; 登録します: đăng ký" },
    { number: 26, hiragana: "しゅうまつ", kanji: "週末", meaning: "cuối tuần" },
    { number: 27, hiragana: "～ごろ", kanji: "", meaning: "khoảng ～ (dùng cho thời gian)" },
    { number: 28, hiragana: "なにか", kanji: "何か", meaning: "cái gì đó" },
    { number: 29, hiragana: "どこか", kanji: "", meaning: "đâu đó, chỗ nào đó" },
    { number: 30, hiragana: "おなかがすきました。", kanji: "", meaning: "Tôi đói rồi." },
    { number: 31, hiragana: "おなかがいっぱいです。", kanji: "", meaning: "Tôi no rồi." },
    { number: 32, hiragana: "のどがかわきました。", kanji: "", meaning: "Tôi khát rồi." },
    { number: 33, hiragana: "そうですね。", kanji: "", meaning: "Đúng thế; câu thể hiện sự đồng tình" },
    { number: 34, hiragana: "ロシア", kanji: "", meaning: "Nga" },
    { number: 35, hiragana: "そうしましょう。", kanji: "", meaning: "Nhất trí; chúng ta thống nhất như thế." },
    { number: 36, hiragana: "ていしょく", kanji: "定食", meaning: "cơm suất, cơm phần" },
    { number: 37, hiragana: "ごちゅうもんは", kanji: "ご注文は", meaning: "Mời anh/chị gọi món." },
    { number: 38, hiragana: "ぎゅうどん", kanji: "牛丼", meaning: "món cơm thịt bò" },
    { number: 39, hiragana: "しょうしょうおまちください", kanji: "少々お待ちください", meaning: "Xin vui lòng đợi một chút." },
    { number: 40, hiragana: "べつべつに", kanji: "別々に", meaning: "để riêng ra" }
  ],

  grammar: [
    {
      number: 1,
      pattern: "Danh từ が ほしい です",
      alternatives: [
        "N が ほしいです。",
        "N が ほしくないです。",
        "何が ほしいですか。"
      ],
      usage:
        "Dùng để diễn tả mong muốn có một đồ vật hoặc người/vật nào đó. ほしい là tính từ đuôi い, dạng phủ định là ほしくないです. Theo bài học này, không dùng ほしい để diễn tả mong muốn của người thứ ba.",
      examples: [
        {
          japanese: "お金がほしいです。",
          reading: "おかねがほしいです。",
          vietnamese: "Tôi muốn có tiền."
        },
        {
          japanese: "自転車がほしくないです。",
          reading: "じてんしゃがほしくないです。",
          vietnamese: "Tôi không muốn có xe đạp."
        },
        {
          japanese: "何がほしいですか。",
          reading: "なにがほしいですか。",
          vietnamese: "Bạn muốn có gì?"
        }
      ]
    },
    {
      number: 2,
      pattern: "Động từ thể ます + たい です",
      alternatives: [
        "Vます → bỏ ます + たいです。",
        "Vます → bỏ ます + たくないです。",
        "何をしたいですか。"
      ],
      usage:
        "Diễn tả mong muốn thực hiện một hành động. Lấy động từ thể ます, bỏ ます rồi thêm たいです. Dạng phủ định là たくないです. Không dùng Vたい để diễn tả mong muốn của người thứ ba theo mẫu bài học này.",
      examples: [
        {
          japanese: "日本へ行きたいです。",
          reading: "にほんへいきたいです。",
          vietnamese: "Tôi muốn đi Nhật."
        },
        {
          japanese: "友達の家で遊びたいです。",
          reading: "ともだちのいえであそびたいです。",
          vietnamese: "Tôi muốn chơi ở nhà bạn."
        },
        {
          japanese: "英語を勉強したくないです。",
          reading: "えいごをべんきょうしたくないです。",
          vietnamese: "Tôi không muốn học tiếng Anh."
        },
        {
          japanese: "何をしたいですか。",
          reading: "なにをしたいですか。",
          vietnamese: "Bạn muốn làm gì?"
        }
      ]
    },
    {
      number: 3,
      pattern: "Địa điểm へ + mục đích に + 行きます / 来ます / 帰ります",
      alternatives: [
        "Địa điểm へ + N hành động に + 行きます。",
        "Địa điểm へ + Vます bỏ ます + に + 来ます。",
        "Địa điểm へ + N hành động に + 帰ります。"
      ],
      usage:
        "Diễn tả đi, đến hoặc về một địa điểm để thực hiện mục đích nào đó. Danh từ đứng trước に cần là danh từ chỉ hành động, ví dụ 勉強、買い物、結婚. Với động từ, dùng dạng bỏ ます rồi thêm に.",
      examples: [
        {
          japanese: "日本へ日本語の勉強に来ました。",
          reading: "にほんへにほんごのべんきょうにきました。",
          vietnamese: "Tôi đã đến Nhật để học tiếng Nhật."
        },
        {
          japanese: "京都へ友達に会いに行きます。",
          reading: "きょうとへともだちにあいにいきます。",
          vietnamese: "Tôi đi Kyoto để gặp bạn."
        },
        {
          japanese: "デパートへ買い物に行きます。",
          reading: "デパートへかいものにいきます。",
          vietnamese: "Tôi đi trung tâm thương mại để mua sắm."
        }
      ]
    },
    {
      number: 4,
      pattern: "Cách dùng なにか và どこか",
      alternatives: [
        "なにか + động từ",
        "どこか + động từ",
        "どこかへ / どこかに + động từ"
      ],
      usage:
        "なにか có nghĩa là cái gì đó; どこか có nghĩa là đâu đó. Sau なにか hoặc どこか có thể lược bỏ trợ từ trong nhiều cách diễn đạt. Phân biệt どこへ行きましたか (hỏi địa điểm cụ thể) với どこかへ行きましたか (hỏi có đi đâu không).",
      examples: [
        {
          japanese: "何か食べたいです。",
          reading: "なにかたべたいです。",
          vietnamese: "Tôi muốn ăn gì đó."
        },
        {
          japanese: "どこかへ行きたいです。",
          reading: "どこかへいきたいです。",
          vietnamese: "Tôi muốn đi đâu đó."
        },
        {
          japanese: "何かしましたか。",
          reading: "なにかしましたか。",
          vietnamese: "Bạn đã làm gì đó chưa?"
        },
        {
          japanese: "どこかへ行きましたか。",
          reading: "どこかへいきましたか。",
          vietnamese: "Bạn có đi đâu không?"
        }
      ]
    }
  ],

  exercises: [
    {
      id: "l13-e01",
      prompt: "Tôi muốn có một chiếc máy tính.",
      answers: ["パソコンがほしいです。"],
      hiraganaAnswers: ["パソコンがほしいです。"],
      grammar: "N が ほしいです",
      explanation: "Danh từ chỉ vật mong muốn đi với trợ từ が và ほしいです."
    },
    {
      id: "l13-e02",
      prompt: "Tôi không muốn có xe đạp.",
      answers: ["自転車がほしくないです。"],
      hiraganaAnswers: ["じてんしゃがほしくないです。"],
      grammar: "N が ほしくないです",
      explanation: "ほしい là tính từ đuôi い, dạng phủ định là ほしくないです."
    },
    {
      id: "l13-e03",
      prompt: "Bạn muốn có gì?",
      answers: ["何がほしいですか。"],
      hiraganaAnswers: ["なにがほしいですか。"],
      grammar: "何がほしいですか",
      explanation: "何がほしいですか dùng để hỏi người nghe muốn có thứ gì."
    },
    {
      id: "l13-e04",
      prompt: "Tôi muốn đi Nhật.",
      answers: ["日本へ行きたいです。"],
      hiraganaAnswers: ["にほんへいきたいです。"],
      grammar: "Vたいです",
      explanation: "行きます bỏ ます, thêm たい thành 行きたいです."
    },
    {
      id: "l13-e05",
      prompt: "Tôi muốn chơi ở nhà bạn.",
      answers: ["友達の家で遊びたいです。"],
      hiraganaAnswers: ["ともだちのいえであそびたいです。"],
      grammar: "Vたいです",
      explanation: "遊びます chuyển thành 遊びたいです để diễn tả mong muốn chơi."
    },
    {
      id: "l13-e06",
      prompt: "Tôi không muốn học tiếng Anh.",
      answers: ["英語を勉強したくないです。"],
      hiraganaAnswers: ["えいごをべんきょうしたくないです。"],
      grammar: "Vたくないです",
      explanation: "勉強します bỏ ます, thêm たくない thành 勉強したくないです."
    },
    {
      id: "l13-e07",
      prompt: "Bạn muốn làm gì?",
      answers: ["何をしたいですか。"],
      hiraganaAnswers: ["なにをしたいですか。"],
      grammar: "何を Vたいですか",
      explanation: "何をしたいですか dùng để hỏi người nghe muốn làm hành động gì."
    },
    {
      id: "l13-e08",
      prompt: "Tôi muốn đi bơi ở bể bơi.",
      answers: ["プールへ泳ぎに行きたいです。"],
      hiraganaAnswers: ["プールへおよぎにいきたいです。"],
      grammar: "Địa điểm へ + Vます bỏ ます + に + 行きます",
      explanation: "泳ぎます bỏ ます thành 泳ぎ, thêm に để chỉ mục đích đi."
    },
    {
      id: "l13-e09",
      prompt: "Tôi đi trung tâm thương mại để mua sắm.",
      answers: ["デパートへ買い物に行きます。"],
      hiraganaAnswers: ["デパートへかいものにいきます。"],
      grammar: "Địa điểm へ + N hành động に + 行きます",
      explanation: "買い物 là danh từ chỉ hành động, kết hợp với に để chỉ mục đích."
    },
    {
      id: "l13-e10",
      prompt: "Tôi đến Nhật để học tiếng Nhật.",
      answers: ["日本へ日本語の勉強に来ました。"],
      hiraganaAnswers: ["にほんへにほんごのべんきょうにきました。"],
      grammar: "Địa điểm へ + N hành động に + 来ます",
      explanation: "日本語の勉強 là mục đích đến Nhật, đi với trợ từ に."
    },
    {
      id: "l13-e11",
      prompt: "Tôi đi Kyoto để gặp bạn.",
      answers: ["京都へ友達に会いに行きます。"],
      hiraganaAnswers: ["きょうとへともだちにあいにいきます。"],
      grammar: "Địa điểm へ + Vます bỏ ます + に + 行きます",
      explanation: "会います bỏ ます thành 会い, thêm に để chỉ mục đích."
    },
    {
      id: "l13-e12",
      prompt: "Tôi muốn ăn gì đó.",
      answers: ["何か食べたいです。"],
      hiraganaAnswers: ["なにかたべたいです。"],
      grammar: "なにか",
      explanation: "なにか có nghĩa là cái gì đó; trong câu này bổ nghĩa cho hành động ăn."
    },
    {
      id: "l13-e13",
      prompt: "Tôi muốn đi đâu đó.",
      answers: ["どこかへ行きたいです。", "どこか行きたいです。"],
      hiraganaAnswers: ["どこかへいきたいです。", "どこかいきたいです。"],
      grammar: "どこか",
      explanation: "どこか diễn tả một địa điểm không xác định; có thể dùng へ hoặc lược bỏ."
    },
    {
      id: "l13-e14",
      prompt: "Bạn có đi đâu không? Có, tôi có đi.",
      answers: ["どこかへ行きましたか。はい、行きました。"],
      hiraganaAnswers: ["どこかへいきましたか。はい、いきました。"],
      grammar: "どこかへ",
      explanation: "どこかへ行きましたか hỏi người nghe có đi đâu không."
    },
    {
      id: "l13-e15",
      prompt: "Cuối tuần tôi muốn đi câu cá ở sông.",
      answers: ["週末、川へ釣りに行きたいです。"],
      hiraganaAnswers: ["しゅうまつ、かわへつりにいきたいです。"],
      grammar: "Địa điểm へ + N hành động に + 行きたいです",
      explanation: "釣り là danh từ chỉ hành động câu cá, đi với に để chỉ mục đích."
    }
  ]
};
