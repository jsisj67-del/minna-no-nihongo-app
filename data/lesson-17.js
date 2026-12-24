// Dữ liệu Minna no Nihongo I - Bài 17.
window.MinnaData = window.MinnaData || {};

window.MinnaData.lesson17 = {
  id: 17,
  title: "Bài 17",

  vocabulary: [
    { number: 1, hiragana: "おぼえます", kanji: "覚えます", meaning: "nhớ" },
    { number: 2, hiragana: "わすれます", kanji: "忘れます", meaning: "quên" },
    { number: 3, hiragana: "なくします", kanji: "", meaning: "mất, đánh mất" },
    { number: 4, hiragana: "だします", kanji: "出します", meaning: "nộp" },
    { number: 5, hiragana: "はらいます", kanji: "払います", meaning: "trả tiền" },
    { number: 6, hiragana: "かえします", kanji: "返します", meaning: "trả lại" },
    { number: 7, hiragana: "でかけます", kanji: "出かけます", meaning: "ra ngoài" },
    { number: 8, hiragana: "ぬぎます", kanji: "脱ぎます", meaning: "cởi" },
    { number: 9, hiragana: "もっていきます", kanji: "持って行きます", meaning: "mang đi, mang theo" },
    { number: 10, hiragana: "もってきます", kanji: "持って来ます", meaning: "mang đến" },
    { number: 11, hiragana: "しんぱいします", kanji: "心配します", meaning: "lo lắng" },
    { number: 12, hiragana: "ざんぎょうします", kanji: "残業します", meaning: "làm thêm" },
    { number: 13, hiragana: "しゅっちょうします", kanji: "出張します", meaning: "đi công tác" },
    { number: 14, hiragana: "のみます", kanji: "飲みます", meaning: "uống" },
    { number: 15, hiragana: "はいります", kanji: "入ります", meaning: "vào" },
    { number: 16, hiragana: "たいせつ", kanji: "大切", meaning: "quan trọng, quý giá" },
    { number: 17, hiragana: "だいじょうぶ", kanji: "大丈夫", meaning: "không sao, không vấn đề gì" },
    { number: 18, hiragana: "あぶない", kanji: "危ない", meaning: "nguy hiểm" },
    { number: 19, hiragana: "もんだい", kanji: "問題", meaning: "vấn đề" },
    { number: 20, hiragana: "こたえ", kanji: "答え", meaning: "câu trả lời" },
    { number: 21, hiragana: "きんえん", kanji: "禁煙", meaning: "cấm hút thuốc" },
    { number: 22, hiragana: "ほけんしょう", kanji: "保険証", meaning: "thẻ bảo hiểm" },
    { number: 23, hiragana: "かぜ", kanji: "風邪", meaning: "cảm, cúm" },
    { number: 24, hiragana: "ねつ", kanji: "熱", meaning: "sốt" },
    { number: 25, hiragana: "びょうき", kanji: "病気", meaning: "ốm, bệnh" },
    { number: 26, hiragana: "くすり", kanji: "薬", meaning: "thuốc" },
    { number: 27, hiragana: "ふろ", kanji: "風呂", meaning: "bồn tắm" },
    { number: 28, hiragana: "うわぎ", kanji: "上着", meaning: "áo khoác" },
    { number: 29, hiragana: "したぎ", kanji: "下着", meaning: "quần áo lót" },
    { number: 30, hiragana: "せんせい", kanji: "先生", meaning: "bác sĩ (cách gọi bác sĩ)" },
    { number: 31, hiragana: "２，３にち", kanji: "２，３日", meaning: "vài ngày" },
    { number: 32, hiragana: "―までに", kanji: "", meaning: "trước —" },
    { number: 33, hiragana: "ですから", kanji: "", meaning: "vì thế, vì vậy, do đó" }
  ],

  grammar: [
    {
      number: 1,
      pattern: "Động từ thể ない + でください",
      usage:
        "Dùng để yêu cầu hoặc đề nghị ai đó đừng làm một việc gì đó. Để sử dụng mẫu câu này, cần chia động từ sang thể ない (dạng phủ định ngắn).",
      alternatives: [
        "Nhóm I: chuyển âm tiết trước ます từ hàng い sang hàng あ (riêng い → わ) + ない.",
        "Nhóm II: bỏ ます + ない (áp dụng cho cả động từ nhóm II thông thường và đặc biệt).",
        "Nhóm III: します → しない / きます → こない.",
        "Vない + でください: xin đừng làm gì."
      ],
      examples: [
        {
          japanese: "たばこを吸わないでください。",
          vietnamese: "Xin đừng hút thuốc."
        },
        {
          japanese: "お金を忘れないでください。",
          vietnamese: "Xin đừng quên tiền."
        },
        {
          japanese: "心配しないでください。",
          vietnamese: "Xin đừng lo lắng."
        },
        {
          japanese: "ここへ来ないでください。",
          vietnamese: "Xin đừng đến đây."
        }
      ],
      notes:
        "Chi tiết cách chia thể ない nhóm I: ~います → ~わない, ~きます → ~かない, ~ぎます → ~がない, ~します → ~さない, ~ちます → ~たない, ~びます → ~ばない, ~みます → ~まない, ~ります → ~らない. Ví dụ: 吸います → 吸わない, 行きます → 行かない."
    },
    {
      number: 2,
      pattern: "Vない (bỏ い) + なければなりません",
      usage:
        "Dùng để diễn tả nghĩa vụ, sự bắt buộc phải làm một việc gì đó (phải làm gì).",
      alternatives: [
        "Vない → bỏ い thêm なければなりません.",
        "Vない → bỏ い thêm なければならない (thể ngắn / văn nói thân mật hơn)."
      ],
      examples: [
        {
          japanese: "私は宿題をしなければなりません。",
          vietnamese: "Tôi phải làm bài tập."
        },
        {
          japanese: "私は薬を飲まなければなりません。",
          vietnamese: "Tôi phải uống thuốc."
        },
        {
          japanese: "保険証を持って行かなければなりません。",
          vietnamese: "Phải mang theo thẻ bảo hiểm."
        }
      ]
    },
    {
      number: 3,
      pattern: "Vない (bỏ い) + くてもいいです",
      usage:
        "Dùng để diễn tả ý không cần thiết phải làm một việc gì đó (không làm cũng được).",
      alternatives: [
        "Vない → bỏ い thêm くてもいいです."
      ],
      examples: [
        {
          japanese: "朝ごはんを食べなくてもいいです。",
          vietnamese: "Không ăn sáng cũng được."
        },
        {
          japanese: "明日、学校へ来なくてもいいです。",
          vietnamese: "Ngày mai không đến trường cũng được."
        },
        {
          japanese: "上着を脱がなくてもいいです。",
          vietnamese: "Không cởi áo khoác cũng được."
        }
      ]
    }
  ],

  exercises: [
    {
      id: "l17-e01",
      prompt: "Xin đừng hút thuốc ở đây.",
      answers: ["ここでたばこを吸わないでください。"],
      hiraganaAnswers: ["ここでたばこをすわないでください。"],
      grammar: "Động từ thể ない + でください",
      explanation: "吸います (nhóm I) → 吸わない. Thêm でください để yêu cầu đừng làm gì."
    },
    {
      id: "l17-e02",
      prompt: "Xin đừng quên tiền.",
      answers: ["お金を忘れないでください。"],
      hiraganaAnswers: ["おかねをわすれないでください。"],
      grammar: "Động từ thể ない + でください",
      explanation: "忘れます (nhóm II) → 忘れない. Thêm でください."
    },
    {
      id: "l17-e03",
      prompt: "Xin đừng lo lắng.",
      answers: ["心配しないでください。"],
      hiraganaAnswers: ["しんぱいしないでください。"],
      grammar: "Động từ thể ない + でください",
      explanation: "心配します (nhóm III) → 心配しない. Thêm でください."
    },
    {
      id: "l17-e04",
      prompt: "Vì nguy hiểm nên xin đừng vào.",
      answers: ["危ないですから、入らないでください。"],
      hiraganaAnswers: ["あぶないですから、はいらないでください。"],
      grammar: "Động từ thể ない + でください",
      explanation: "入ります (nhóm I) → 入らない. Kết hợp ですから để nêu lý do."
    },
    {
      id: "l17-e05",
      prompt: "Xin đừng đánh mất thẻ bảo hiểm.",
      answers: ["保険証をなくさないでください。"],
      hiraganaAnswers: ["ほけんしょうをなくさないでください。"],
      grammar: "Động từ thể ない + でください",
      explanation: "なくします (nhóm I) → なくさない. Thêm でください."
    },
    {
      id: "l17-e06",
      prompt: "Xin đừng cởi áo khoác.",
      answers: ["上着を脱がないでください。"],
      hiraganaAnswers: ["うわぎをぬがないでください。"],
      grammar: "Động từ thể ない + でください",
      explanation: "脱ぎます (nhóm I) → 脱がない. Thêm でください."
    },
    {
      id: "l17-e07",
      prompt: "Tôi phải uống thuốc.",
      answers: ["私は薬を飲まなければなりません。"],
      hiraganaAnswers: ["わたしはくすりをのまなければなりません。"],
      grammar: "Vない (bỏ い) + なければなりません",
      explanation: "飲みます → 飲まない → bỏ い thêm なければなりません."
    },
    {
      id: "l17-e08",
      prompt: "Tôi phải làm bài tập.",
      answers: ["私は宿題をしなければなりません。"],
      hiraganaAnswers: ["わたしはしゅくだいをしなければなりません。"],
      grammar: "Vない (bỏ い) + なければなりません",
      explanation: "します → しない → しなければなりません."
    },
    {
      id: "l17-e09",
      prompt: "Phải trả tiền trước ngày mai.",
      answers: ["明日までにお金を払わなければなりません。"],
      hiraganaAnswers: ["あしたまでにおかねをはらわなければなりません。"],
      grammar: "Vない (bỏ い) + なければなりません",
      explanation: "払います → 払わない → 払わなければなりません. までに diễn tả hạn chót."
    },
    {
      id: "l17-e10",
      prompt: "Hôm nay tôi phải làm thêm.",
      answers: ["今日、私は残業しなければなりません。"],
      hiraganaAnswers: ["きょう、わたしはざんぎょうしなければなりません。"],
      grammar: "Vない (bỏ い) + なければなりません",
      explanation: "残業します → 残業しない → 残業しなければなりません."
    },
    {
      id: "l17-e11",
      prompt: "Phải mang theo thẻ bảo hiểm.",
      answers: ["保険証を持って行かなければなりません。"],
      hiraganaAnswers: ["ほけんしょうをもっていかなければなりません。"],
      grammar: "Vない (bỏ い) + なければなりません",
      explanation: "持って行きます → 持って行かない → 持って行かなければなりません."
    },
    {
      id: "l17-e12",
      prompt: "Phải nhớ câu trả lời này.",
      answers: ["この答えを覚えなければなりません。"],
      hiraganaAnswers: ["このこたえをおぼえなければなりません。"],
      grammar: "Vない (bỏ い) + なければなりません",
      explanation: "覚えます (nhóm II) → 覚えない → 覚えなければなりません."
    },
    {
      id: "l17-e13",
      prompt: "Không ăn sáng cũng được.",
      answers: ["朝ごはんを食べなくてもいいです。"],
      hiraganaAnswers: ["あさごはんをたべなくてもいいです。"],
      grammar: "Vない (bỏ い) + くてもいいです",
      explanation: "食べます → 食べない → bỏ い thêm くてもいいです."
    },
    {
      id: "l17-e14",
      prompt: "Ngày mai không đến trường cũng được.",
      answers: ["明日、学校へ来なくてもいいです。"],
      hiraganaAnswers: ["あした、がっこうへこなくてもいいです。"],
      grammar: "Vない (bỏ い) + くてもいいです",
      explanation: "来ます (nhóm III) → 来ない (こない) → 来なくてもいいです."
    },
    {
      id: "l17-e15",
      prompt: "Không trả lại hôm nay cũng được.",
      answers: ["今日、返さなくてもいいです。"],
      hiraganaAnswers: ["きょう、かえさなくてもいいです。"],
      grammar: "Vない (bỏ い) + くてもいいです",
      explanation: "返します → 返さない → 返さなくてもいいです."
    },
    {
      id: "l17-e16",
      prompt: "Không sao đâu, không cần phải ra ngoài đâu.",
      answers: ["大丈夫ですから、出かけなくてもいいです。"],
      hiraganaAnswers: ["だいじょうぶですから、でかけなくてもいいです。"],
      grammar: "Vない (bỏ い) + くてもいいです",
      explanation: "出かけます (nhóm II) → 出かけない → 出かけなくてもいいです."
    }
  ]
};
