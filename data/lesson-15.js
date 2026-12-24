
// Dữ liệu Minna no Nihongo I - Bài 15.
window.MinnaData = window.MinnaData || {};

window.MinnaData.lesson15 = {
  id: 15,
  title: "Bài 15",

  vocabulary: [
    { number: 1, hiragana: "たちます", kanji: "立ちます", meaning: "đứng" },
    { number: 2, hiragana: "すわります", kanji: "座ります", meaning: "ngồi" },
    { number: 3, hiragana: "つかいます", kanji: "使います", meaning: "dùng, sử dụng" },
    { number: 4, hiragana: "おきます", kanji: "置きます", meaning: "đặt, để" },
    { number: 5, hiragana: "つくります", kanji: "作ります、造ります", meaning: "làm, chế tạo, sản xuất" },
    { number: 6, hiragana: "うります", kanji: "売ります", meaning: "bán" },
    { number: 7, hiragana: "しります", kanji: "知ります", meaning: "biết" },
    { number: 8, hiragana: "すみます", kanji: "住みます", meaning: "sống, ở" },
    { number: 9, hiragana: "けんきゅうします", kanji: "研究します", meaning: "nghiên cứu" },
    { number: 10, hiragana: "しっています", kanji: "知っています", meaning: "biết" },
    { number: 11, hiragana: "すんでいます", kanji: "住んでいます", meaning: "đang sống, sinh sống" },
    { number: 12, hiragana: "しりょう", kanji: "資料", meaning: "tài liệu, tư liệu" },
    { number: 13, hiragana: "カタログ", kanji: "", meaning: "ca-ta-lô" },
    { number: 14, hiragana: "じこくひょう", kanji: "時刻表", meaning: "bảng giờ tàu chạy" },
    { number: 15, hiragana: "ふく", kanji: "服", meaning: "quần áo" },
    { number: 16, hiragana: "せいひん", kanji: "製品", meaning: "sản phẩm" },
    { number: 17, hiragana: "ソフト", kanji: "", meaning: "phần mềm" },
    { number: 18, hiragana: "せんもん", kanji: "専門", meaning: "chuyên môn" },
    { number: 19, hiragana: "はいしゃ", kanji: "歯医者", meaning: "nha sĩ" },
    { number: 20, hiragana: "とこや", kanji: "床屋", meaning: "hiệu cắt tóc" },
    { number: 21, hiragana: "プレイガイド", kanji: "", meaning: "quầy bán vé (trong nhà hát)" },
    { number: 22, hiragana: "どくしん", kanji: "独身", meaning: "độc thân" },
    { number: 23, hiragana: "とくに", kanji: "特に", meaning: "đặc biệt, đặc biệt là" },
    { number: 24, hiragana: "おもいだします", kanji: "思い出します", meaning: "nhớ lại, hồi tưởng" },
    { number: 25, hiragana: "ごかぞく", kanji: "ご家族", meaning: "gia đình (cách nói kính trọng về gia đình người khác)" },
    { number: 26, hiragana: "いらっしゃいます", kanji: "", meaning: "thể kính trọng của います" },
    { number: 27, hiragana: "こうこう", kanji: "高校", meaning: "trường trung học phổ thông" }
  ],

  grammar: [
    {
      number: 1,
      pattern: "Động từ thể て + もいいです",
      usage:
        "Dùng để diễn tả sự cho phép làm một việc gì đó. Khi đặt câu hỏi với てもいいですか, người nói đang xin phép thực hiện hành động. Có thể trả lời đồng ý bằng ええ、いいですよ hoặc từ chối lịch sự bằng すみません、ちょっと…….",
      alternatives: [
        "Vて + もいいです。",
        "Vて + もいいですか。",
        "ええ、いいですよ。",
        "すみません。ちょっと……。"
      ],
      examples: [
        {
          japanese: "写真を撮ってもいいです。",
          vietnamese: "Được phép chụp ảnh."
        },
        {
          japanese: "このパソコンを使ってもいいですか。",
          vietnamese: "Tôi sử dụng máy tính này có được không?"
        },
        {
          japanese: "ええ、いいですよ。",
          vietnamese: "Vâng, được đấy."
        },
        {
          japanese: "すみません。ちょっと……。",
          vietnamese: "Xin lỗi, việc đó hơi khó..."
        }
      ]
    },
    {
      number: 2,
      pattern: "Động từ thể て + はいけません",
      usage:
        "Dùng để diễn tả sự cấm đoán, không được phép làm một việc gì đó. Mẫu này cũng có thể dùng để trả lời câu hỏi xin phép てもいいですか khi muốn nhấn mạnh rằng hành động đó không được phép.",
      alternatives: [
        "Vて + はいけません。",
        "いいえ、Vてはいけません。",
        "いいえ、いけません。"
      ],
      examples: [
        {
          japanese: "ここでたばこを吸ってはいけません。",
          vietnamese: "Không được hút thuốc ở đây."
        },
        {
          japanese: "ここで写真を撮ってはいけません。",
          vietnamese: "Không được chụp ảnh ở đây."
        },
        {
          japanese: "ここでお酒を飲んでもいいですか。",
          vietnamese: "Tôi uống rượu ở đây có được không?"
        },
        {
          japanese: "いいえ、飲んではいけません。",
          vietnamese: "Không, không được uống."
        }
      ],
      notes:
        "Trong tình huống phù hợp, có thể trả lời ngắn gọn いいえ、いけません。 để diễn đạt ý không được phép."
    },
    {
      number: 3,
      pattern: "Động từ thể て + います: trạng thái tiếp diễn và trạng thái kéo dài",
      usage:
        "Ở bài 14, mẫu ています được dùng để diễn tả hành động đang diễn ra. Ở bài 15, mẫu này còn diễn tả trạng thái đã hình thành và vẫn tiếp tục tồn tại, chẳng hạn đã kết hôn, đang sống ở đâu, biết ai đó hoặc đang sở hữu một vật. Ngoài ra, mẫu này dùng để nói về công việc hoặc hoạt động diễn ra thường xuyên trong thời gian dài.",
      alternatives: [
        "Vて + います: hành động đang diễn ra.",
        "Vて + います: trạng thái vẫn tiếp tục tồn tại.",
        "Vて + います: công việc hoặc hoạt động được duy trì trong thời gian dài.",
        "知っています: biết.",
        "知っていません không dùng với nghĩa không biết; dùng 知りません."
      ],
      examples: [
        {
          japanese: "ミラーさんは結婚しています。",
          vietnamese: "Anh Miller đã kết hôn."
        },
        {
          japanese: "ミラーさんは東京に住んでいます。",
          vietnamese: "Anh Miller đang sống ở Tokyo."
        },
        {
          japanese: "ミラーさんは木村さんを知っています。",
          vietnamese: "Anh Miller biết chị Kimura."
        },
        {
          japanese: "ミラーさんはパソコンを持っています。",
          vietnamese: "Anh Miller có máy tính."
        },
        {
          japanese: "私は日本語を勉強しています。",
          vietnamese: "Tôi đang học tiếng Nhật."
        },
        {
          japanese: "父は大学で英語を教えています。",
          vietnamese: "Bố tôi dạy tiếng Anh tại trường đại học."
        },
        {
          japanese: "アップル社は製品を作っています。",
          vietnamese: "Công ty Apple đang sản xuất sản phẩm."
        }
      ],
      notes:
        "Với 知ります, dạng phủ định mang nghĩa không biết là 知りません. Không dùng 知っていません theo cách diễn đạt thông thường này."
    }
  ],

  exercises: [
    {
      id: "l15-e01",
      prompt: "Tôi có thể sử dụng máy tính này không?",
      answers: ["このパソコンを使ってもいいですか。"],
      hiraganaAnswers: ["このパソコンをつかってもいいですか。"],
      grammar: "Động từ thể て + もいいですか",
      explanation: "使います → 使って. Thêm もいいですか để hỏi xin phép."
    },
    {
      id: "l15-e02",
      prompt: "Được, bạn có thể sử dụng.",
      answers: ["ええ、使ってもいいですよ。"],
      hiraganaAnswers: ["ええ、つかってもいいですよ。"],
      grammar: "Động từ thể て + もいいです",
      explanation: "Dùng てもいいですよ để đồng ý cho phép."
    },
    {
      id: "l15-e03",
      prompt: "Tôi có thể chụp ảnh không?",
      answers: ["写真を撮ってもいいですか。"],
      hiraganaAnswers: ["しゃしんをとってもいいですか。"],
      grammar: "Động từ thể て + もいいですか",
      explanation: "撮ります → 撮って. Thêm もいいですか để xin phép."
    },
    {
      id: "l15-e04",
      prompt: "Không được hút thuốc ở đây.",
      answers: ["ここでたばこを吸ってはいけません。"],
      hiraganaAnswers: ["ここでたばこをすってはいけません。"],
      grammar: "Động từ thể て + はいけません",
      explanation: "吸います → 吸って. Mẫu てはいけません diễn tả sự cấm đoán."
    },
    {
      id: "l15-e05",
      prompt: "Không được chụp ảnh ở đây.",
      answers: ["ここで写真を撮ってはいけません。"],
      hiraganaAnswers: ["ここでしゃしんをとってはいけません。"],
      grammar: "Động từ thể て + はいけません",
      explanation: "撮ります → 撮って. Đây là cách diễn đạt hành động bị cấm."
    },
    {
      id: "l15-e06",
      prompt: "Tôi có thể ngồi ở đây không?",
      answers: ["ここに座ってもいいですか。"],
      hiraganaAnswers: ["ここにすわってもいいですか。"],
      grammar: "Động từ thể て + もいいですか",
      explanation: "座ります → 座って. Dùng để hỏi xin phép ngồi."
    },
    {
      id: "l15-e07",
      prompt: "Anh Miller đã kết hôn.",
      answers: ["ミラーさんは結婚しています。"],
      hiraganaAnswers: ["ミラーさんはけっこんしています。"],
      grammar: "Động từ thể て + います",
      explanation: "結婚しています diễn tả trạng thái đã kết hôn và hiện vẫn tiếp tục."
    },
    {
      id: "l15-e08",
      prompt: "Anh Miller đang sống ở Tokyo.",
      answers: ["ミラーさんは東京に住んでいます。"],
      hiraganaAnswers: ["ミラーさんはとうきょうにすんでいます。"],
      grammar: "Động từ thể て + います",
      explanation: "住みます → 住んでいます. Diễn tả trạng thái sinh sống tại Tokyo."
    },
    {
      id: "l15-e09",
      prompt: "Tôi biết anh Tanaka.",
      answers: ["私は田中さんを知っています。"],
      hiraganaAnswers: ["わたしはたなかさんをしっています。"],
      grammar: "Động từ thể て + います",
      explanation: "知っています diễn tả trạng thái đã biết một người."
    },
    {
      id: "l15-e10",
      prompt: "Tôi không biết chị Kimura.",
      answers: ["私は木村さんを知りません。"],
      hiraganaAnswers: ["わたしはきむらさんをしりません。"],
      grammar: "Động từ 知ります",
      explanation: "Dạng phủ định thông thường của 知ります là 知りません."
    },
    {
      id: "l15-e11",
      prompt: "Anh Miller có máy tính.",
      answers: ["ミラーさんはパソコンを持っています。"],
      hiraganaAnswers: ["ミラーさんはパソコンをもっています。"],
      grammar: "Động từ thể て + います",
      explanation: "持ちます → 持っています. Diễn tả trạng thái sở hữu."
    },
    {
      id: "l15-e12",
      prompt: "Tôi đang nghiên cứu tiếng Nhật.",
      answers: ["私は日本語を研究しています。"],
      hiraganaAnswers: ["わたしはにほんごをけんきゅうしています。"],
      grammar: "Động từ thể て + います",
      explanation: "研究します → 研究して. Thêm います để diễn tả hoạt động đang được duy trì."
    },
    {
      id: "l15-e13",
      prompt: "Tôi có thể sử dụng tài liệu này không?",
      answers: ["この資料を使ってもいいですか。"],
      hiraganaAnswers: ["このしりょうをつかってもいいですか。"],
      grammar: "Động từ thể て + もいいですか",
      explanation: "使います → 使って. Đây là câu hỏi xin phép sử dụng tài liệu."
    },
    {
      id: "l15-e14",
      prompt: "Không được đặt đồ ở đây.",
      answers: ["ここに物を置いてはいけません。"],
      hiraganaAnswers: ["ここにものをおいてはいけません。"],
      grammar: "Động từ thể て + はいけません",
      explanation: "置きます → 置いて. Mẫu てはいけません diễn tả điều không được phép làm."
    },
    {
      id: "l15-e15",
      prompt: "Bố tôi đang dạy tiếng Anh tại trường đại học.",
      answers: ["父は大学で英語を教えています。"],
      hiraganaAnswers: ["ちちはだいがくでえいごをおしえています。"],
      grammar: "Động từ thể て + います",
      explanation: "教えます → 教えて. ています diễn tả công việc được thực hiện thường xuyên trong thời gian dài."
    }
  ]
};
