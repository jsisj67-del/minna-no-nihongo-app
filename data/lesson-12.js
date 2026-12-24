
// Dữ liệu Minna no Nihongo I - Bài 12.
window.MinnaData = window.MinnaData || {};

window.MinnaData.lesson12 = {
  id: 12,
  title: "Bài 12",

  vocabulary: [
    { number: 1, hiragana: "かんたん[な]", kanji: "簡単[な]", meaning: "đơn giản, dễ" },
    { number: 2, hiragana: "ちかい", kanji: "近い", meaning: "gần" },
    { number: 3, hiragana: "とおい", kanji: "遠い", meaning: "xa" },
    { number: 4, hiragana: "はやい", kanji: "速い、早い", meaning: "nhanh, sớm" },
    { number: 5, hiragana: "おそい", kanji: "遅い", meaning: "chậm, muộn" },
    { number: 6, hiragana: "おおい[ひとが～]", kanji: "多い[人が～]", meaning: "nhiều [người]" },
    { number: 7, hiragana: "すくない[ひとが～]", kanji: "少ない[人が～]", meaning: "ít [người]" },
    { number: 8, hiragana: "あたたかい", kanji: "温かい、暖かい", meaning: "ấm" },
    { number: 9, hiragana: "すずしい", kanji: "涼しい", meaning: "mát" },
    { number: 10, hiragana: "あまい", kanji: "甘い", meaning: "ngọt" },
    { number: 11, hiragana: "からい", kanji: "辛い", meaning: "cay" },
    { number: 12, hiragana: "おもい", kanji: "重い", meaning: "nặng" },
    { number: 13, hiragana: "かるい", kanji: "軽い", meaning: "nhẹ" },
    { number: 14, hiragana: "いい[コーヒーが～]", kanji: "", meaning: "thích [cà phê]" },
    { number: 15, hiragana: "きせつ", kanji: "季節", meaning: "mùa" },
    { number: 16, hiragana: "はる", kanji: "春", meaning: "mùa xuân" },
    { number: 17, hiragana: "なつ", kanji: "夏", meaning: "mùa hè" },
    { number: 18, hiragana: "あき", kanji: "秋", meaning: "mùa thu" },
    { number: 19, hiragana: "ふゆ", kanji: "冬", meaning: "mùa đông" },
    { number: 20, hiragana: "てんき", kanji: "天気", meaning: "thời tiết" },
    { number: 21, hiragana: "あめ", kanji: "雨", meaning: "mưa" },
    { number: 22, hiragana: "ゆき", kanji: "雪", meaning: "tuyết" },
    { number: 23, hiragana: "くもり", kanji: "曇り", meaning: "trời nhiều mây" },
    { number: 24, hiragana: "ホテル", kanji: "", meaning: "khách sạn" },
    { number: 25, hiragana: "くうこう", kanji: "空港", meaning: "sân bay" },
    { number: 26, hiragana: "うみ", kanji: "海", meaning: "biển, đại dương" },
    { number: 27, hiragana: "せかい", kanji: "世界", meaning: "thế giới" },
    { number: 28, hiragana: "パーティー", kanji: "", meaning: "tiệc; パーティーをします: tổ chức tiệc" },
    { number: 29, hiragana: "(お)まつり", kanji: "(お)祭り", meaning: "lễ hội" },
    { number: 30, hiragana: "しけん", kanji: "試験", meaning: "kỳ thi, bài thi" },
    { number: 31, hiragana: "すきやき", kanji: "すき焼き", meaning: "Sukiyaki, món thịt bò nấu rau" },
    { number: 32, hiragana: "さしみ", kanji: "刺身", meaning: "Sashimi, gỏi cá sống" },
    { number: 33, hiragana: "(お)すし", kanji: "", meaning: "Sushi" },
    { number: 34, hiragana: "てんぷら", kanji: "", meaning: "Tempura, món rau và hải sản chiên tẩm bột" },
    { number: 35, hiragana: "いけばな", kanji: "生け花", meaning: "nghệ thuật cắm hoa; 生け花をします: cắm hoa" },
    { number: 36, hiragana: "もみじ", kanji: "紅葉", meaning: "lá đỏ mùa thu" },
    { number: 37, hiragana: "どちら", kanji: "", meaning: "cái nào, bên nào" },
    { number: 38, hiragana: "はじめて", kanji: "初めて", meaning: "lần đầu tiên" },
    { number: 39, hiragana: "どちらも", kanji: "", meaning: "cả hai" },
    { number: 40, hiragana: "ずっと", kanji: "", meaning: "hơn hẳn; nhấn mạnh sự khác biệt" },
    { number: 41, hiragana: "ただいま。", kanji: "", meaning: "Tôi đã về đây (nói khi về đến nhà)" },
    { number: 42, hiragana: "おかえりなさい。", kanji: "お帰りなさい。", meaning: "Anh/chị đã về đấy à" },
    { number: 43, hiragana: "すごいですね。", kanji: "", meaning: "Ghê quá nhỉ, hay quá nhỉ" },
    { number: 44, hiragana: "でも", kanji: "", meaning: "nhưng" },
    { number: 45, hiragana: "つかれました", kanji: "疲れました", meaning: "Tôi mệt rồi" },
    { number: 46, hiragana: "ホンコン", kanji: "", meaning: "Hồng Kông" },
    { number: 47, hiragana: "シンガポール", kanji: "", meaning: "Singapore" }
  ],

  grammar: [
    {
      number: 1,
      pattern: "Danh từ chia ở quá khứ",
      alternatives: [
        "N は N でした。",
        "N は N じゃありませんでした。",
        "N は N でしたか。"
      ],
      usage:
        "Thể quá khứ khẳng định: thay です bằng でした. Thể quá khứ phủ định: じゃありませんでした hoặc ではありませんでした. Câu hỏi thêm か ở cuối câu.",
      examples: [
        {
          japanese: "昨日は雨でした。",
          reading: "きのうはあめでした。",
          vietnamese: "Hôm qua trời mưa."
        },
        {
          japanese: "昨日は雨じゃありませんでした。",
          reading: "きのうはあめじゃありませんでした。",
          vietnamese: "Hôm qua trời không mưa."
        },
        {
          japanese: "昨日は雨でしたか。",
          reading: "きのうはあめでしたか。",
          vietnamese: "Hôm qua trời có mưa không?"
        }
      ]
    },
    {
      number: 2,
      pattern: "Tính từ đuôi な chia ở quá khứ",
      alternatives: [
        "な-adjective → bỏ な + でした",
        "な-adjective → bỏ な + じゃありませんでした",
        "な-adjective + でしたか。"
      ],
      usage:
        "Tính từ đuôi な bỏ な rồi thêm でした để tạo quá khứ khẳng định. Dạng phủ định thêm じゃありませんでした hoặc ではありませんでした.",
      examples: [
        {
          japanese: "試験は簡単でした。",
          reading: "しけんはかんたんでした。",
          vietnamese: "Bài thi đã dễ."
        },
        {
          japanese: "仕事は大変じゃありませんでした。",
          reading: "しごとはたいへんじゃありませんでした。",
          vietnamese: "Công việc đã không vất vả."
        },
        {
          japanese: "仕事は大変でしたか。",
          reading: "しごとはたいへんでしたか。",
          vietnamese: "Công việc có vất vả không?"
        }
      ]
    },
    {
      number: 3,
      pattern: "Tính từ đuôi い chia ở quá khứ",
      alternatives: [
        "い-adjective → bỏ い + かったです",
        "い-adjective → bỏ い + くなかったです",
        "い-adjective + かったですか。",
        "いい → よかったです"
      ],
      usage:
        "Khẳng định quá khứ: bỏ い và thêm かったです. Phủ định quá khứ: bỏ い và thêm くなかったです. Tính từ いい là trường hợp đặc biệt, chuyển thành よかったです.",
      examples: [
        {
          japanese: "昨日は寒かったです。",
          reading: "きのうはさむかったです。",
          vietnamese: "Hôm qua trời đã lạnh."
        },
        {
          japanese: "昨日は寒くなかったです。",
          reading: "きのうはさむくなかったです。",
          vietnamese: "Hôm qua trời đã không lạnh."
        },
        {
          japanese: "お祭りは面白かったです。",
          reading: "おまつりはおもしろかったです。",
          vietnamese: "Lễ hội đã rất thú vị."
        },
        {
          japanese: "いい → よかったです。",
          reading: "いい → よかったです。",
          vietnamese: "Tốt → đã tốt."
        }
      ]
    },
    {
      number: 4,
      pattern: "So sánh hơn: N1 は N2 より",
      alternatives: [
        "N1 は N2 より tính từ です。"
      ],
      usage:
        "Dùng để nói N1 có đặc điểm ở mức độ hơn N2. N1 là đối tượng được đem ra so sánh, N2 là mốc so sánh.",
      examples: [
        {
          japanese: "日本はベトナムより寒いです。",
          reading: "にほんはベトナムよりさむいです。",
          vietnamese: "Nhật Bản lạnh hơn Việt Nam."
        },
        {
          japanese: "先生のパソコンは私のパソコンより高いです。",
          reading: "せんせいのパソコンはわたしのパソコンよりたかいです。",
          vietnamese: "Máy tính của thầy giáo đắt hơn máy tính của tôi."
        }
      ]
    },
    {
      number: 5,
      pattern: "Hỏi lựa chọn giữa hai đối tượng",
      alternatives: [
        "N1 と N2 と どちらが tính từ ですか。",
        "N1 / N2 のほうが tính từ です。",
        "どちらも tính từ です。"
      ],
      usage:
        "Dùng と để nêu hai đối tượng cần so sánh. Hỏi どちらが để biết đối tượng nào có đặc điểm được nhắc đến. Trả lời bằng のほうが.",
      examples: [
        {
          japanese: "春と夏とどちらが好きですか。",
          reading: "はるとなつとどちらがすきですか。",
          vietnamese: "Giữa mùa xuân và mùa hè, bạn thích mùa nào?"
        },
        {
          japanese: "夏のほうが好きです。",
          reading: "なつのほうがすきです。",
          vietnamese: "Tôi thích mùa hè hơn."
        },
        {
          japanese: "りんごとみかんとどちらが好きですか。",
          reading: "りんごとみかんとどちらがすきですか。",
          vietnamese: "Giữa táo và quýt, bạn thích quả nào?"
        }
      ]
    },
    {
      number: 6,
      pattern: "Hỏi và diễn đạt mức độ cao nhất",
      alternatives: [
        "Phạm vi の中で なに / どこ / だれ / いつ が いちばん tính từ ですか。",
        "N が いちばん tính từ です。"
      ],
      usage:
        "Dùng の中で để giới hạn phạm vi so sánh. いちばん diễn đạt mức độ cao nhất. Có thể dùng なに, どこ, だれ hoặc いつ tùy nội dung câu hỏi.",
      examples: [
        {
          japanese: "一年でいつがいちばん寒いですか。",
          reading: "いちねんでいつがいちばんさむいですか。",
          vietnamese: "Trong một năm, khi nào lạnh nhất?"
        },
        {
          japanese: "二月がいちばん寒いです。",
          reading: "にがつがいちばんさむいです。",
          vietnamese: "Tháng Hai lạnh nhất."
        },
        {
          japanese: "日本料理の中で何がいちばんおいしいですか。",
          reading: "にほんりょうりのなかでなにがいちばんおいしいですか。",
          vietnamese: "Trong các món ăn Nhật Bản, món nào ngon nhất?"
        }
      ]
    }
  ],

  exercises: [
    {
      id: "l12-e01",
      prompt: "Hôm qua trời mưa.",
      answers: ["昨日は雨でした。"],
      hiraganaAnswers: ["きのうはあめでした。"],
      grammar: "Danh từ quá khứ khẳng định",
      explanation: "Danh từ + でした diễn tả trạng thái trong quá khứ."
    },
    {
      id: "l12-e02",
      prompt: "Hôm qua trời đã không mưa.",
      answers: ["昨日は雨じゃありませんでした。", "昨日は雨ではありませんでした。"],
      hiraganaAnswers: ["きのうはあめじゃありませんでした。", "きのうはあめではありませんでした。"],
      grammar: "Danh từ quá khứ phủ định",
      explanation: "Danh từ + じゃありませんでした hoặc ではありませんでした."
    },
    {
      id: "l12-e03",
      prompt: "Bài thi hôm kia đã dễ.",
      answers: ["一昨日の試験は簡単でした。"],
      hiraganaAnswers: ["おとといのしけんはかんたんでした。"],
      grammar: "Tính từ な quá khứ",
      explanation: "簡単な bỏ な rồi thêm でした."
    },
    {
      id: "l12-e04",
      prompt: "Công việc hôm qua đã không vất vả.",
      answers: ["昨日の仕事は大変じゃありませんでした。", "昨日の仕事は大変ではありませんでした。"],
      hiraganaAnswers: ["きのうのしごとはたいへんじゃありませんでした。", "きのうのしごとはたいへんではありませんでした。"],
      grammar: "Tính từ な quá khứ phủ định",
      explanation: "Tính từ な bỏ な rồi thêm じゃありませんでした."
    },
    {
      id: "l12-e05",
      prompt: "Hôm qua trời đã lạnh.",
      answers: ["昨日は寒かったです。"],
      hiraganaAnswers: ["きのうはさむかったです。"],
      grammar: "Tính từ い quá khứ khẳng định",
      explanation: "寒い bỏ い rồi thêm かったです."
    },
    {
      id: "l12-e06",
      prompt: "Hôm qua trời đã không lạnh.",
      answers: ["昨日は寒くなかったです。"],
      hiraganaAnswers: ["きのうはさむくなかったです。"],
      grammar: "Tính từ い quá khứ phủ định",
      explanation: "寒い chuyển thành 寒くなかったです."
    },
    {
      id: "l12-e07",
      prompt: "Lễ hội đã rất thú vị.",
      answers: ["お祭りは面白かったです。"],
      hiraganaAnswers: ["おまつりはおもしろかったです。"],
      grammar: "Tính từ い quá khứ",
      explanation: "面白い bỏ い rồi thêm かったです."
    },
    {
      id: "l12-e08",
      prompt: "Thời tiết hôm qua có tốt không? Có, rất tốt.",
      answers: ["昨日の天気はよかったですか。はい、よかったです。"],
      hiraganaAnswers: ["きのうのてんきはよかったですか。はい、よかったです。"],
      grammar: "いい → よかった",
      explanation: "いい là tính từ đặc biệt, quá khứ khẳng định là よかった."
    },
    {
      id: "l12-e09",
      prompt: "Nhật Bản lạnh hơn Việt Nam.",
      answers: ["日本はベトナムより寒いです。"],
      hiraganaAnswers: ["にほんはベトナムよりさむいです。"],
      grammar: "N1 は N2 より",
      explanation: "より đứng sau đối tượng làm mốc so sánh."
    },
    {
      id: "l12-e10",
      prompt: "Máy tính của thầy giáo đắt hơn máy tính của tôi.",
      answers: ["先生のパソコンは私のパソコンより高いです。"],
      hiraganaAnswers: ["せんせいのパソコンはわたしのパソコンよりたかいです。"],
      grammar: "N1 は N2 より",
      explanation: "N1 は N2 より tính từ です diễn đạt N1 hơn N2."
    },
    {
      id: "l12-e11",
      prompt: "Giữa mùa xuân và mùa hè, bạn thích mùa nào hơn?",
      answers: ["春と夏とどちらが好きですか。"],
      hiraganaAnswers: ["はるとなつとどちらがすきですか。"],
      grammar: "N1 と N2 と どちらが",
      explanation: "どちらが dùng để hỏi lựa chọn giữa hai đối tượng."
    },
    {
      id: "l12-e12",
      prompt: "Tôi thích mùa hè hơn.",
      answers: ["夏のほうが好きです。"],
      hiraganaAnswers: ["なつのほうがすきです。"],
      grammar: "N のほうが",
      explanation: "のほうが dùng để nêu đối tượng được chọn."
    },
    {
      id: "l12-e13",
      prompt: "Giữa táo và quýt, quả nào ngọt hơn?",
      answers: ["りんごとみかんとどちらが甘いですか。"],
      hiraganaAnswers: ["りんごとみかんとどちらがあまいですか。"],
      grammar: "N1 と N2 と どちらが",
      explanation: "Dùng どちらが để hỏi lựa chọn giữa hai đối tượng."
    },
    {
      id: "l12-e14",
      prompt: "Trong một năm, khi nào lạnh nhất? Tháng Hai lạnh nhất.",
      answers: ["一年でいつがいちばん寒いですか。二月がいちばん寒いです。"],
      hiraganaAnswers: ["いちねんでいつがいちばんさむいですか。にがつがいちばんさむいです。"],
      grammar: "いちばん",
      explanation: "いちばん diễn đạt mức độ cao nhất trong một phạm vi."
    },
    {
      id: "l12-e15",
      prompt: "Trong các món ăn Nhật Bản, món nào ngon nhất? Sushi ngon nhất.",
      answers: ["日本料理の中で何がいちばんおいしいですか。おすしがいちばんおいしいです。"],
      hiraganaAnswers: ["にほんりょうりのなかでなにがいちばんおいしいですか。おすしがいちばんおいしいです。"],
      grammar: "Phạm vi の中で + いちばん",
      explanation: "の中で giới hạn phạm vi, いちばん chỉ mức độ cao nhất."
    }
  ]
};
