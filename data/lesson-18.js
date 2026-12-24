// Dữ liệu Minna no Nihongo I - Bài 18.
window.MinnaData = window.MinnaData || {};

window.MinnaData.lesson18 = {
  id: 18,
  title: "Bài 18",

  vocabulary: [
    // Từ vựng gốc
    { number: 1, hiragana: "できます", kanji: "", meaning: "có thể" },
    { number: 2, hiragana: "あらいます", kanji: "洗います", meaning: "rửa" },
    { number: 3, hiragana: "ひきます", kanji: "弾きます", meaning: "chơi (nhạc cụ)" },
    { number: 4, hiragana: "うたいます", kanji: "歌います", meaning: "hát" },
    { number: 5, hiragana: "あつめます", kanji: "集めます", meaning: "sưu tầm, thu thập" },
    { number: 6, hiragana: "すてます", kanji: "捨てます", meaning: "vứt bỏ" },
    { number: 7, hiragana: "かえます", kanji: "換えます", meaning: "đổi (tiền, đồ vật)" },
    { number: 8, hiragana: "うんてんします", kanji: "運転します", meaning: "lái (xe)" },
    { number: 9, hiragana: "よやくします", kanji: "予約します", meaning: "đặt chỗ, đặt trước" },
    { number: 10, hiragana: "けんがくします", kanji: "見学します", meaning: "tham quan với mục đích học tập" },
    { number: 11, hiragana: "ピアノ", kanji: "", meaning: "đàn piano" },
    { number: 12, hiragana: "メートル", kanji: "", meaning: "mét" },
    { number: 13, hiragana: "こくさい", kanji: "国際", meaning: "quốc tế" },
    { number: 14, hiragana: "げんきん", kanji: "現金", meaning: "tiền mặt" },
    { number: 15, hiragana: "しゅみ", kanji: "趣味", meaning: "sở thích" },
    { number: 16, hiragana: "にっき", kanji: "日記", meaning: "nhật ký" },
    { number: 17, hiragana: "いのり", kanji: "祈り", meaning: "cầu nguyện" },
    { number: 18, hiragana: "かちょう", kanji: "課長", meaning: "tổ trưởng" },
    { number: 19, hiragana: "ぶちょう", kanji: "部長", meaning: "trưởng phòng" },
    { number: 20, hiragana: "しゃちょう", kanji: "社長", meaning: "giám đốc" },

    // Từ vựng liên quan mở rộng
    { number: 21, hiragana: "ギター", kanji: "", meaning: "đàn guitar" },
    { number: 22, hiragana: "バイオリン", kanji: "", meaning: "đàn violin" },
    { number: 23, hiragana: "うた", kanji: "歌", meaning: "bài hát" },
    { number: 24, hiragana: "およぎます", kanji: "泳ぎます", meaning: "bơi" },
    { number: 25, hiragana: "はしります", kanji: "走ります", meaning: "chạy" },
    { number: 26, hiragana: "のぼります", kanji: "登ります", meaning: "leo (núi)" },
    { number: 27, hiragana: "とまります", kanji: "泊まります", meaning: "trọ lại, nghỉ qua đêm" },
    { number: 28, hiragana: "そうじします", kanji: "掃除します", meaning: "dọn dẹp" },
    { number: 29, hiragana: "せんたくします", kanji: "洗濯します", meaning: "giặt giũ" },
    { number: 30, hiragana: "れんしゅうします", kanji: "練習します", meaning: "luyện tập" },
    { number: 31, hiragana: "ふくしゅうします", kanji: "復習します", meaning: "ôn tập" },
    { number: 32, hiragana: "りょうり", kanji: "料理", meaning: "nấu ăn, món ăn" },
    { number: 33, hiragana: "どくしょ", kanji: "読書", meaning: "việc đọc sách" },
    { number: 34, hiragana: "まんが", kanji: "漫画", meaning: "truyện tranh" },
    { number: 35, hiragana: "しょうせつ", kanji: "小説", meaning: "tiểu thuyết" },
    { number: 36, hiragana: "きって", kanji: "切手", meaning: "tem thư" },
    { number: 37, hiragana: "コイン", kanji: "", meaning: "tiền xu" },
    { number: 38, hiragana: "くるま", kanji: "車", meaning: "ô tô, xe hơi" },
    { number: 39, hiragana: "じてんしゃ", kanji: "自転車", meaning: "xe đạp" },
    { number: 40, hiragana: "うま", kanji: "馬", meaning: "ngựa" },
    { number: 41, hiragana: "どうぶつ", kanji: "動物", meaning: "động vật" },
    { number: 42, hiragana: "カード", kanji: "", meaning: "thẻ (ngân hàng, tín dụng)" },
    { number: 43, hiragana: "ホテル", kanji: "", meaning: "khách sạn" },
    { number: 44, hiragana: "レストラン", kanji: "", meaning: "nhà hàng" },
    { number: 45, hiragana: "こうじょう", kanji: "工場", meaning: "nhà máy" },
    { number: 46, hiragana: "かいぎ", kanji: "会議", meaning: "cuộc họp" },
    { number: 47, hiragana: "しけん", kanji: "試験", meaning: "kỳ thi" },
    { number: 48, hiragana: "よる", kanji: "夜", meaning: "ban đêm, buổi tối" },
    { number: 49, hiragana: "ねる", kanji: "寝る", meaning: "ngủ (thể từ điển)" },
    { number: 50, hiragana: "おきる", kanji: "起きる", meaning: "thức dậy (thể từ điển)" }
  ],

  grammar: [
    {
      number: 1,
      pattern: "Thể từ điển (辞書形 / Thể nguyên mẫu)",
      usage:
        "Là dạng gốc của động từ dùng để tra từ điển. Nắm vững thể từ điển giúp việc chia sang các thể khác (khả năng, bị động, mệnh lệnh, hoặc kết hợp với các cấu trúc ngữ pháp) trở nên đơn giản hơn.",
      alternatives: [
        "Nhóm I: Bỏ ます, chuyển âm cuối từ cột い sang cột う (i → u, ki → ku, gi → gu, shi → su, chi → tsu, bi → bu, mi → mu, ri → ru).",
        "Nhóm II: Bỏ ます, thêm る (áp dụng cho cả động từ nhóm II đặc biệt như あびます → あびる, できます → できる).",
        "Nhóm III: します → する, きます → くる."
      ],
      examples: [
        {
          japanese: "書きます → 書く / 買います → 買う / 飲みます → 飲む",
          vietnamese: "Nhóm I: viết / mua / uống."
        },
        {
          japanese: "食べます → 食べる / 覚えます → 覚える",
          vietnamese: "Nhóm II: ăn / nhớ."
        },
        {
          japanese: "勉強します → 勉強する / 来ます → 来る",
          vietnamese: "Nhóm III: học / đến."
        }
      ],
      notes:
        "Lưu ý các động từ nhóm I kết thúc bằng います (như 買います、洗います、歌います) phải chuyển thành う (買う、洗う、歌う) chứ không phải ゆ."
    },
    {
      number: 2,
      pattern: "N / V(từ điển) + こと + が + できます (Diễn tả khả năng)",
      usage:
        "Dùng để diễn tả ai đó có thể làm được việc gì (năng lực, kỹ năng) hoặc trong một tình huống cụ thể có được phép/có điều kiện làm việc gì đó hay không. Khi dùng động từ, phải thêm こと (koto) ngay sau thể từ điển để 'danh từ hóa' cụm động từ đó rồi mới đi với が できます.",
      alternatives: [
        "N + が + できます (N thường là danh từ chỉ kỹ năng, môn thể thao, hành động như 日本語、運転、料理).",
        "V(từ điển) + こと + が + できます.",
        "Hỏi về khả năng: ～ことができますか。"
      ],
      examples: [
        {
          japanese: "私は 200メートル 泳ぐことができます。",
          vietnamese: "Tôi có thể bơi 200 mét."
        },
        {
          japanese: "私は車を運転することができます。",
          vietnamese: "Tôi có thể lái ô tô."
        },
        {
          japanese: "ミラーさんは日本語ができます。",
          vietnamese: "Anh Miller biết (có thể sử dụng) tiếng Nhật."
        },
        {
          japanese: "カードで払うことができますか。",
          vietnamese: "Tôi có thể trả bằng thẻ được không?"
        }
      ],
      notes:
        "Không dùng trợ từ を trực tiếp với できます. Nếu muốn nói 'có thể làm N', luôn dùng N が できます."
    },
    {
      number: 3,
      pattern: "V(từ điển) / Nの / Khoảng thời gian + 前に (Trước khi / Trước / Cách đây)",
      usage:
        "Diễn tả thời điểm xảy ra của hành động ở mệnh đề sau luôn sớm hơn hành động/sự kiện ở mệnh đề trước. Tùy vào từ đi kèm mà cách kết hợp và ý nghĩa thay đổi nhẹ.",
      alternatives: [
        "V(từ điển) + 前に: Trước khi làm gì (dù hành động chính ở quá khứ hay tương lai, động từ trước 前に luôn chia ở thể từ điển).",
        "N + の + 前に: Trước một danh từ chỉ sự kiện, bữa ăn, thời điểm.",
        "Khoảng thời gian + 前に: Cách đây (một khoảng thời gian)."
      ],
      examples: [
        {
          japanese: "私は毎日寝る前に、漫画を読んでいます。",
          vietnamese: "Mỗi ngày trước khi ngủ, tôi đều đọc truyện tranh."
        },
        {
          japanese: "試験の前に、勉強した文法を復習しなければなりません。",
          vietnamese: "Trước kỳ thi, phải ôn lại những ngữ pháp đã học."
        },
        {
          japanese: "3年前に、ダムセン公園へ来ました。",
          vietnamese: "Cách đây 3 năm tôi đã đến công viên Đầm Sen."
        },
        {
          japanese: "食事の前に、手を洗います。",
          vietnamese: "Trước bữa ăn, tôi rửa tay."
        }
      ],
      notes:
        "Không thêm の vào giữa khoảng thời gian và 前に (nói 3年前に, không nói 3年の前に)."
    },
    {
      number: 4,
      pattern: "趣味は N / V(từ điển) + こと + です (Nói về sở thích)",
      usage:
        "Dùng để giới thiệu sở thích của bản thân hoặc người khác. Tương tự mẫu ことができます, nếu sở thích là một hành động, ta đặt động từ ở thể từ điển và thêm こと để biến thành một cụm danh từ làm vị ngữ.",
      alternatives: [
        "趣味は N です (ví dụ: 読書、音楽、スポーツ).",
        "趣味は V(từ điển) こと です.",
        "Hỏi về sở thích: ご趣味は何ですか。"
      ],
      examples: [
        {
          japanese: "Aさん、ご趣味は何ですか。",
          vietnamese: "Anh/chị A ơi, sở thích của anh/chị là gì vậy?"
        },
        {
          japanese: "私の趣味は漫画を読むことです。",
          vietnamese: "Sở thích của tôi là đọc truyện tranh."
        },
        {
          japanese: "私の趣味は古い切手を集めることです。",
          vietnamese: "Sở thích của tôi là sưu tầm tem cũ."
        },
        {
          japanese: "趣味は料理です。",
          vietnamese: "Sở thích của tôi là nấu ăn."
        }
      ],
      notes:
        "Khi hỏi sở thích của người khác, thường thêm tiền tố kính ngữ ご vào trước 趣味 (ご趣味)."
    }
  ],

  exercises: [
    {
      id: "l18-e01",
      prompt: "Tôi có thể bơi 200 mét.",
      answers: ["私は200メートル泳ぐことができます。"],
      hiraganaAnswers: ["わたしは200メートルおよぐことができます。"],
      grammar: "V(từ điển) + ことができます",
      explanation: "泳ぎます → 泳ぐ (thể từ điển). Thêm ことができます để diễn tả khả năng."
    },
    {
      id: "l18-e02",
      prompt: "Tôi có thể chơi đàn piano.",
      answers: ["私はピアノを弾くことができます。"],
      hiraganaAnswers: ["わたしはピアノをひくことができます。"],
      grammar: "V(từ điển) + ことができます",
      explanation: "弾きます → 弾く. Kết hợp với ことができます."
    },
    {
      id: "l18-e03",
      prompt: "Tôi có thể lái ô tô.",
      answers: ["私は車を運転することができます。"],
      hiraganaAnswers: ["わたしはくるまをうんてんすることができます。"],
      grammar: "V(từ điển) + ことができます",
      explanation: "運転します (nhóm III) → 運転する."
    },
    {
      id: "l18-e04",
      prompt: "Bạn có thể hát bài hát tiếng Nhật không?",
      answers: ["日本語の歌を歌うことができますか。"],
      hiraganaAnswers: ["にほんごのうたをうたうことができますか。"],
      grammar: "V(từ điển) + ことができますか",
      explanation: "歌います → 歌う. Thêm か ở cuối câu để hỏi về khả năng."
    },
    {
      id: "l18-e05",
      prompt: "Có thể thanh toán bằng tiền mặt không?",
      answers: ["現金で払うことができますか。"],
      hiraganaAnswers: ["げんきんではらうことができますか。"],
      grammar: "V(từ điển) + ことができますか",
      explanation: "払います → 払う. で chỉ phương thức thanh toán."
    },
    {
      id: "l18-e06",
      prompt: "Tôi không thể đặt trước khách sạn.",
      answers: ["私はホテルを予約することができません。"],
      hiraganaAnswers: ["わたしはホテルをよやくすることができません。"],
      grammar: "V(từ điển) + ことができません",
      explanation: "予約します → 予約する. Phủ định của できます là できません."
    },
    {
      id: "l18-e07",
      prompt: "Mỗi ngày trước khi ngủ, tôi đều viết nhật ký.",
      answers: ["毎日寝る前に、日記を書きます。"],
      hiraganaAnswers: ["まいにちねるまえに、にっきをかきます。"],
      grammar: "V(từ điển) + 前に",
      explanation: "寝ます → 寝る. Đặt thể từ điển trước 前に."
    },
    {
      id: "l18-e08",
      prompt: "Trước khi ăn, hãy rửa tay.",
      answers: ["食べる前に、手を洗ってください。"],
      hiraganaAnswers: ["たべるまえに、てをあらってください。"],
      grammar: "V(từ điển) + 前に",
      explanation: "食べます → 食べる. Kết hợp với mẫu yêu cầu てください."
    },
    {
      id: "l18-e09",
      prompt: "Trước kỳ thi, tôi phải ôn tập.",
      answers: ["試験の前に、復習しなければなりません。"],
      hiraganaAnswers: ["しけんのまえに、ふくしゅうしなければなりません。"],
      grammar: "N + の + 前に",
      explanation: "試験 là danh từ nên thêm の trước 前に."
    },
    {
      id: "l18-e10",
      prompt: "Trước cuộc họp, trưởng phòng đã đổi tài liệu.",
      answers: ["会議の前に、部長は資料を換えました。"],
      hiraganaAnswers: ["かいぎのまえに、ぶちょうはしりょうをかえました。"],
      grammar: "N + の + 前に",
      explanation: "会議 là danh từ nên dùng 会議の前に."
    },
    {
      id: "l18-e11",
      prompt: "Cách đây 2 năm, tôi đã đến Nhật Bản.",
      answers: ["2年前に、日本へ来ました。"],
      hiraganaAnswers: ["2ねんまえに、にほんへきました。"],
      grammar: "Khoảng thời gian + 前に",
      explanation: "Khoảng thời gian đi trực tiếp với 前に, không cần trợ từ の."
    },
    {
      id: "l18-e12",
      prompt: "Sở thích của bạn là gì vậy?",
      answers: ["ご趣味は何ですか。"],
      hiraganaAnswers: ["ごしゅみはなんですか。"],
      grammar: "ご趣味は何ですか",
      explanation: "Thêm tiền tố kính ngữ ご vào trước 趣味 khi hỏi người khác."
    },
    {
      id: "l18-e13",
      prompt: "Sở thích của tôi là đọc truyện tranh.",
      answers: ["私の趣味は漫画を読むことです。"],
      hiraganaAnswers: ["わたしのしゅみはまんがをよむことです。"],
      grammar: "趣味は V(từ điển) + こと + です",
      explanation: "読みます → 読む. Thêm こと để danh từ hóa động từ."
    },
    {
      id: "l18-e14",
      prompt: "Sở thích của tôi là sưu tầm tem.",
      answers: ["私の趣味は切手を集めることです。"],
      hiraganaAnswers: ["わたしのしゅみはきってをあつめることです。"],
      grammar: "趣味は V(từ điển) + こと + です",
      explanation: "集めます → 集める. Thêm こと です."
    },
    {
      id: "l18-e15",
      prompt: "Sở thích của giám đốc là leo núi.",
      answers: ["社長の趣味は山に登ることです。"],
      hiraganaAnswers: ["しゃちょうのしゅみはやまにのぼることです。"],
      grammar: "趣味は V(từ điển) + こと + です",
      explanation: "登ります → 登る. Trợ từ に đi với 登ります chỉ địa điểm/mục tiêu leo lên."
    },
    {
      id: "l18-e16",
      prompt: "Tôi có thể tham quan nhà máy này không?",
      answers: ["この工場を見学することができますか。"],
      hiraganaAnswers: ["このこうじょうをけんがくすることができますか。"],
      grammar: "V(từ điển) + ことができますか",
      explanation: "見学します → 見学する. Dùng để hỏi xin phép/khả năng thực hiện hành động."
    }
  ]
};
