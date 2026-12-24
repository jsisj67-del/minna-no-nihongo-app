// Minna no Nihongo I - Bài 4
// Dữ liệu được xây dựng từ nội dung Bài 4 do người học cung cấp.

window.MinnaData = window.MinnaData || {};

window.MinnaData.lesson04 = {
  id: 4,
  title: "Bài 4",

  vocabulary: [
    { number: 1, hiragana: "おきます", kanji: "", meaning: "Thức dậy" },
    { number: 2, hiragana: "ねます", kanji: "寝ます", meaning: "Ngủ" },
    { number: 3, hiragana: "はたらきます", kanji: "働きます", meaning: "Làm việc" },
    { number: 4, hiragana: "やすみます", kanji: "休みます", meaning: "Nghỉ ngơi" },
    { number: 5, hiragana: "べんきょうします", kanji: "勉強します", meaning: "Học tập" },
    { number: 6, hiragana: "おわります", kanji: "終わります", meaning: "Kết thúc" },
    { number: 7, hiragana: "デパート", kanji: "", meaning: "Cửa hàng bách hóa" },
    { number: 8, hiragana: "ぎんこう", kanji: "銀行", meaning: "Ngân hàng" },
    { number: 9, hiragana: "ゆうびんきょく", kanji: "郵便局", meaning: "Bưu điện" },
    { number: 10, hiragana: "としょかん", kanji: "図書館", meaning: "Thư viện" },
    { number: 11, hiragana: "びじゅつかん", kanji: "美術館", meaning: "Viện bảo tàng mỹ thuật" },
    { number: 12, hiragana: "でんわばんごう", kanji: "電話番号", meaning: "Số điện thoại" },
    { number: 13, hiragana: "なんばん", kanji: "何番", meaning: "Số mấy" },
    { number: 14, hiragana: "いま", kanji: "今", meaning: "Bây giờ" },
    { number: 15, hiragana: "～じ", kanji: "～時", meaning: "～ giờ" },
    { number: 16, hiragana: "～ふん／～ぷん", kanji: "～分", meaning: "～ phút" },
    { number: 17, hiragana: "はん", kanji: "半", meaning: "Phân nửa, rưỡi" },
    { number: 18, hiragana: "なんじ", kanji: "何時", meaning: "Mấy giờ" },
    { number: 19, hiragana: "なんぷん", kanji: "何分", meaning: "Mấy phút" },
    { number: 20, hiragana: "ごぜん", kanji: "午前", meaning: "Buổi sáng, AM (trước 12 giờ trưa)" },
    { number: 21, hiragana: "ごご", kanji: "午後", meaning: "Buổi chiều/tối, PM (sau 12 giờ trưa)" },
    { number: 22, hiragana: "あさ", kanji: "朝", meaning: "Buổi sáng" },
    { number: 23, hiragana: "ひる", kanji: "昼", meaning: "Buổi trưa, ban ngày" },
    { number: 24, hiragana: "ばん", kanji: "晩", meaning: "Buổi tối" },
    { number: 25, hiragana: "よる", kanji: "夜", meaning: "Buổi tối, ban đêm" },
    { number: 26, hiragana: "おととい", kanji: "", meaning: "Ngày hôm kia" },
    { number: 27, hiragana: "きのう", kanji: "", meaning: "Ngày hôm qua" },
    { number: 28, hiragana: "きょう", kanji: "今日", meaning: "Hôm nay" },
    { number: 29, hiragana: "あした", kanji: "明日", meaning: "Ngày mai" },
    { number: 30, hiragana: "あさって", kanji: "", meaning: "Ngày mốt" },
    { number: 31, hiragana: "けさ", kanji: "今朝", meaning: "Sáng nay" },
    { number: 32, hiragana: "こんばん", kanji: "", meaning: "Tối nay" },
    { number: 33, hiragana: "ゆうべ", kanji: "", meaning: "Tối hôm qua" },
    { number: 34, hiragana: "やすみ", kanji: "休み", meaning: "Nghỉ ngơi, ngày nghỉ" },
    { number: 35, hiragana: "ひるやすみ", kanji: "昼休み", meaning: "Nghỉ trưa" },
    { number: 36, hiragana: "まいあさ", kanji: "毎朝", meaning: "Mỗi sáng" },
    { number: 37, hiragana: "まいばん", kanji: "毎晩", meaning: "Mỗi tối" },
    { number: 38, hiragana: "まいにち", kanji: "毎日", meaning: "Mỗi ngày" },
    { number: 39, hiragana: "ペキン", kanji: "", meaning: "Bắc Kinh" },
    { number: 40, hiragana: "バンコク", kanji: "", meaning: "Bangkok" },
    { number: 41, hiragana: "ロンドン", kanji: "", meaning: "Luân Đôn" },
    { number: 42, hiragana: "ロサンゼルス", kanji: "", meaning: "Los Angeles" },
    { number: 43, hiragana: "たいへんですね", kanji: "大変ですね", meaning: "Vất vả nhỉ" },
    { number: 44, hiragana: "ばんごうあんない", kanji: "", meaning: "Dịch vụ tra cứu số điện thoại (116)" },
    { number: 45, hiragana: "おといあわせ", kanji: "", meaning: "Thông tin muốn hỏi, yêu cầu tra cứu" },
    { number: 46, hiragana: "～をおねがいします", kanji: "", meaning: "Làm ơn ～, xin vui lòng ～" },
    { number: 47, hiragana: "かしこまりました", kanji: "", meaning: "Tôi đã hiểu, xin tuân theo yêu cầu" }
  ],

  grammar: [
    {
      number: 1,
      pattern: "今 ～時 ～分です",
      usage: "Dùng để nói giờ và phút hiện tại. Có thể chỉ nói giờ mà không cần nói phút. Câu hỏi dùng 何時（なんじ）ですか.",
      examples: [
        { japanese: "今、何時ですか。", vietnamese: "Bây giờ là mấy giờ?" },
        { japanese: "７時１５分です。", vietnamese: "Bây giờ là 7 giờ 15 phút." },
        { japanese: "午後８時です。", vietnamese: "Bây giờ là 8 giờ tối." },
        { japanese: "ベトナムは今何時ですか。", vietnamese: "Bây giờ ở Việt Nam là mấy giờ?" }
      ],
      notes: "Cách đọc giờ có trường hợp đặc biệt: ４時（よじ）, ７時（しちじ）, ９時（くじ）. Cách đọc phút cũng có biến âm như １分（いっぷん）, ３分（さんぷん）, ６分（ろっぷん）, ８分（はっぷん）, １０分（じゅっぷん）."
    },
    {
      number: 2,
      pattern: "Vます・Vません",
      usage: "Vます là thể lịch sự dùng để nói thói quen, sự thật hoặc hành động trong hiện tại và tương lai. Vません là thể phủ định của Vます.",
      examples: [
        { japanese: "私は毎日勉強します。", vietnamese: "Ngày nào tôi cũng học." },
        { japanese: "私は毎日勉強しません。", vietnamese: "Ngày nào tôi cũng không học." },
        { japanese: "毎日勉強しますか。", vietnamese: "Bạn có học mỗi ngày không?" },
        { japanese: "はい、勉強します。", vietnamese: "Có, tôi có học." },
        { japanese: "いいえ、勉強しません。", vietnamese: "Không, tôi không học." }
      ],
      notes: "Vます là cách nói lịch sự. Thể từ điển Vる có ý nghĩa tương ứng nhưng thường dùng trong giao tiếp thân mật."
    },
    {
      number: 3,
      pattern: "Vました・Vませんでした",
      usage: "Dùng để diễn tả hành động đã xảy ra trong quá khứ. Vませんでした là thể phủ định quá khứ.",
      examples: [
        { japanese: "昨日、勉強しました。", vietnamese: "Hôm qua tôi đã học." },
        { japanese: "昨日、勉強しませんでした。", vietnamese: "Hôm qua tôi đã không học." },
        { japanese: "昨日、勉強しましたか。", vietnamese: "Hôm qua bạn đã học chưa?" },
        { japanese: "はい、勉強しました。", vietnamese: "Có, tôi đã học." },
        { japanese: "いいえ、勉強しませんでした。", vietnamese: "Không, tôi đã không học." }
      ],
      notes: "Phân biệt: ます (hiện tại/tương lai khẳng định), ません (hiện tại/tương lai phủ định), ました (quá khứ khẳng định), ませんでした (quá khứ phủ định)."
    },
    {
      number: 4,
      pattern: "Danh từ chỉ thời gian に + Động từ",
      usage: "Dùng に sau danh từ chỉ thời gian cụ thể để chỉ thời điểm hành động xảy ra.",
      examples: [
        { japanese: "６時に起きます。", vietnamese: "Tôi thức dậy lúc 6 giờ." },
        { japanese: "２２時に寝ます。", vietnamese: "Tôi đi ngủ lúc 22 giờ." },
        { japanese: "何時に寝ましたか。", vietnamese: "Bạn đã đi ngủ lúc mấy giờ?" },
        { japanese: "６時に起きました。", vietnamese: "Tôi đã thức dậy lúc 6 giờ." }
      ],
      notes: "に đứng sau mốc thời gian cụ thể, trước động từ."
    },
    {
      number: 5,
      pattern: "Danh từ 1 から Danh từ 2 まで",
      usage: "から biểu thị điểm bắt đầu; まで biểu thị điểm kết thúc. Có thể dùng với thời gian hoặc địa điểm.",
      examples: [
        { japanese: "毎日９時から１７時３０分まで働きます。", vietnamese: "Mỗi ngày tôi làm việc từ 9 giờ đến 17 giờ 30." },
        { japanese: "今日は何時から何時まで勉強しますか。", vietnamese: "Hôm nay bạn học từ mấy giờ đến mấy giờ?" }
      ],
      notes: "から và まで có thể dùng cùng nhau hoặc dùng riêng tùy câu."
    },
    {
      number: 6,
      pattern: "Danh từ 1 と Danh từ 2",
      usage: "Trợ từ と nối các danh từ, mang nghĩa 'và'.",
      examples: [
        { japanese: "土曜日と日曜日は休みます。", vietnamese: "Thứ Bảy và Chủ nhật tôi nghỉ." }
      ]
    },
    {
      number: 7,
      pattern: "Câu + ね",
      usage: "ね đặt cuối câu để thể hiện sự đồng tình, xác nhận hoặc chia sẻ cảm xúc với người nghe.",
      examples: [
        { japanese: "毎日７時から２０時まで勉強します。", vietnamese: "Ngày nào tôi cũng học từ 7 giờ đến 20 giờ." },
        { japanese: "大変ですね。", vietnamese: "Vất vả nhỉ." }
      ],
      notes: "ね giúp người nói thể hiện sự cảm thông hoặc mong đợi sự đồng tình từ người nghe."
    }
  ],


exercises: [
  {
    id: 1,
    prompt: "Bây giờ là mấy giờ?",
    answers: [
      "今、何時ですか。",
      "今何時ですか。",
      "いま、なんじですか。",
      "いまなんじですか。"
    ],
    hiraganaAnswers: [
      "いま、なんじですか。",
      "いまなんじですか。"
    ],
    grammar: "今 ～時 ～分です",
    explanation: "Dùng 今（いま）何時（なんじ）ですか để hỏi giờ hiện tại."
  },
  {
    id: 2,
    prompt: "Bây giờ là 7 giờ 15 phút.",
    answers: [
      "７時１５分です。",
      "7時15分です。",
      "しちじじゅうごふんです。"
    ],
    hiraganaAnswers: [
      "しちじじゅうごふんです。"
    ],
    grammar: "～時 ～分",
    explanation: "７時 đọc là しちじ; １５分 đọc là じゅうごふん."
  },
  {
    id: 3,
    prompt: "Bây giờ là 8 giờ tối.",
    answers: [
      "午後８時です。",
      "午後8時です。",
      "ごごはちじです。"
    ],
    hiraganaAnswers: [
      "ごごはちじです。"
    ],
    grammar: "午前・午後",
    explanation: "午後（ごご） biểu thị thời gian sau 12 giờ trưa."
  },
  {
    id: 4,
    prompt: "Ngày nào tôi cũng học.",
    answers: [
      "私は毎日勉強します。",
      "毎日勉強します。",
      "わたしはまいにちべんきょうします。"
    ],
    hiraganaAnswers: [
      "わたしはまいにちべんきょうします。",
      "まいにちべんきょうします。"
    ],
    grammar: "Vます",
    explanation: "勉強します là thể lịch sự khẳng định; 毎日（まいにち） nghĩa là mỗi ngày."
  },
  {
    id: 5,
    prompt: "Ngày nào tôi cũng không học.",
    answers: [
      "私は毎日勉強しません。",
      "毎日勉強しません。",
      "わたしはまいにちべんきょうしません。"
    ],
    hiraganaAnswers: [
      "わたしはまいにちべんきょうしません。",
      "まいにちべんきょうしません。"
    ],
    grammar: "Vません",
    explanation: "Vません là dạng phủ định lịch sự của Vます."
  },
  {
    id: 6,
    prompt: "Hôm qua tôi đã học.",
    answers: [
      "昨日勉強しました。",
      "きのうべんきょうしました。"
    ],
    hiraganaAnswers: [
      "きのうべんきょうしました。"
    ],
    grammar: "Vました",
    explanation: "昨日（きのう） nghĩa là hôm qua; 勉強しました là quá khứ khẳng định."
  },
  {
    id: 7,
    prompt: "Hôm qua tôi đã không học.",
    answers: [
      "昨日勉強しませんでした。",
      "きのうべんきょうしませんでした。"
    ],
    hiraganaAnswers: [
      "きのうべんきょうしませんでした。"
    ],
    grammar: "Vませんでした",
    explanation: "Vませんでした là dạng phủ định lịch sự trong quá khứ."
  },
  {
    id: 8,
    prompt: "Tôi thức dậy lúc 6 giờ.",
    answers: [
      "６時に起きます。",
      "6時に起きます。",
      "ろくじにおきます。"
    ],
    hiraganaAnswers: [
      "ろくじにおきます。"
    ],
    grammar: "Thời gian に + Động từ",
    explanation: "に đứng sau mốc thời gian cụ thể để chỉ thời điểm hành động."
  },
  {
    id: 9,
    prompt: "Tôi đi ngủ lúc 22 giờ.",
    answers: [
      "２２時に寝ます。",
      "22時に寝ます。",
      "にじゅうにじにねます。"
    ],
    hiraganaAnswers: [
      "にじゅうにじにねます。"
    ],
    grammar: "Thời gian に + Động từ",
    explanation: "寝ます（ねます） nghĩa là ngủ; に đánh dấu thời điểm đi ngủ."
  },
  {
    id: 10,
    prompt: "Tôi làm việc từ 9 giờ đến 17 giờ 30 mỗi ngày.",
    answers: [
      "毎日９時から１７時３０分まで働きます。",
      "毎日9時から17時30分まで働きます。",
      "まいにちくじからじゅうしちじさんじゅっぷんまではたらきます。"
    ],
    hiraganaAnswers: [
      "まいにちくじからじゅうしちじさんじゅっぷんまではたらきます。"
    ],
    grammar: "から・まで",
    explanation: "から chỉ thời điểm bắt đầu; まで chỉ thời điểm kết thúc."
  },
  {
    id: 11,
    prompt: "Hôm nay bạn học từ mấy giờ đến mấy giờ?",
    answers: [
      "今日は何時から何時まで勉強しますか。",
      "今日何時から何時まで勉強しますか。"
    ],
    hiraganaAnswers: [
      "きょうはなんじからなんじまでべんきょうしますか。",
      "きょうなんじからなんじまでべんきょうしますか。"
    ],
    grammar: "何時から何時まで",
    explanation: "何時から hỏi thời điểm bắt đầu; 何時まで hỏi thời điểm kết thúc."
  },
  {
    id: 12,
    prompt: "Thứ Bảy và Chủ nhật tôi nghỉ.",
    answers: [
      "土曜日と日曜日は休みます。",
      "どようびとにちようびはやすみます。"
    ],
    hiraganaAnswers: [
      "どようびとにちようびはやすみます。"
    ],
    grammar: "Danh từ 1 と Danh từ 2",
    explanation: "と nối hai danh từ, có nghĩa là 'và'."
  },
  {
    id: 13,
    prompt: "Vất vả nhỉ.",
    answers: [
      "大変ですね。",
      "たいへんですね。"
    ],
    hiraganaAnswers: [
      "たいへんですね。"
    ],
    grammar: "Câu + ね",
    explanation: "ね ở cuối câu thể hiện sự đồng tình hoặc cảm thông."
  },
  {
    id: 14,
    prompt: "Ngày nào tôi cũng làm việc.",
    answers: [
      "毎日働きます。",
      "まいにちはたらきます。"
    ],
    hiraganaAnswers: [
      "まいにちはたらきます。"
    ],
    grammar: "Vます",
    explanation: "働きます（はたらきます） nghĩa là làm việc; 毎日 là mỗi ngày."
  },
  {
    id: 15,
    prompt: "Tối qua tôi đã ngủ.",
    answers: [
      "ゆうべ寝ました。",
      "ゆうべねました。"
    ],
    hiraganaAnswers: [
      "ゆうべねました。"
    ],
    grammar: "Vました",
    explanation: "ゆうべ nghĩa là tối hôm qua; 寝ました là dạng quá khứ của 寝ます."
  }
]

};
