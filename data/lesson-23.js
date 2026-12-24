// Dữ liệu Minna no Nihongo I - Bài 23.
window.MinnaData = window.MinnaData || {};

window.MinnaData.lesson23 = {
  id: 23,
  title: "Bài 23",

  vocabulary: [
    // Từ vựng gốc
    { number: 1, hiragana: "ごちそうさま[でした]。", kanji: "", meaning: "xin cảm ơn anh/chị đã đãi bữa cơm" },
    { number: 2, hiragana: "まわします", kanji: "回します", meaning: "vặn (núm)" },
    { number: 3, hiragana: "たてもの", kanji: "建物", meaning: "tòa nhà" },
    { number: 4, hiragana: "―め", kanji: "―目", meaning: "thứ –, số – (biểu thị thứ tự)" },
    { number: 5, hiragana: "がいこくじんとうろくしょう", kanji: "外国人登録証", meaning: "thẻ đăng ký người nước ngoài" },
    { number: 6, hiragana: "しょうとくたいし", kanji: "聖徳太子", meaning: "Thái tử Shotoku (574 – 622)" },
    { number: 7, hiragana: "[お]しょうがつ", kanji: "[お]正月", meaning: "Tết (Dương lịch)" },
    { number: 8, hiragana: "ほんだえき", kanji: "本田駅", meaning: "ga Honda (giả tưởng)" },
    { number: 9, hiragana: "げんきちゃ", kanji: "元気茶", meaning: "trà Genki (giả tưởng)" },
    { number: 10, hiragana: "としょかんまえ", kanji: "図書館前", meaning: "trước thư viện (bến xe buýt giả tưởng)" },
    { number: 11, hiragana: "[ドアに～]さわります", kanji: "触ります", meaning: "sờ, chạm vào [cửa]" },
    { number: 12, hiragana: "[おつりが～]でます", kanji: "[お釣りが～]出ます", meaning: "ra, đi ra [tiền thừa ~]" },
    { number: 13, hiragana: "[はしを～]わたります", kanji: "[橋を～]渡ります", meaning: "qua, đi qua [cầu]" },
    { number: 14, hiragana: "つまみ", kanji: "", meaning: "núm vặn" },
    { number: 15, hiragana: "こうさてん", kanji: "交差点", meaning: "ngã tư" },
    { number: 16, hiragana: "きかい", kanji: "機械", meaning: "máy, máy móc" },
    { number: 17, hiragana: "こしょう", kanji: "故障", meaning: "hỏng (～します: bị hỏng)" },
    { number: 18, hiragana: "[せんせいに～]ききます", kanji: "[先生に～]聞きます", meaning: "hỏi [giáo viên]" },
    { number: 19, hiragana: "かど", kanji: "角", meaning: "góc" },
    { number: 20, hiragana: "みち", kanji: "道", meaning: "đường" },
    { number: 21, hiragana: "はし", kanji: "橋", meaning: "cầu" },
    { number: 22, hiragana: "かえます", kanji: "変えます", meaning: "đổi" },
    { number: 23, hiragana: "[みちを～]あるきます", kanji: "[道を～]歩きます", meaning: "đi bộ [trên đường]" },
    { number: 24, hiragana: "しんごう", kanji: "信号", meaning: "đèn tín hiệu" },
    { number: 25, hiragana: "でんきや", kanji: "電気屋", meaning: "cửa hàng đồ điện" },
    { number: 26, hiragana: "～や", kanji: "～屋", meaning: "cửa hàng ~" },
    { number: 27, hiragana: "サイズ", kanji: "", meaning: "cỡ, kích thước" },
    { number: 28, hiragana: "ひっこしします", kanji: "引っ越しします", meaning: "chuyển nhà" },
    { number: 29, hiragana: "[とけいが～]うごきます", kanji: "[時計が～]動きます", meaning: "chuyển động, chạy [đồng hồ ~]" },
    { number: 30, hiragana: "ほうりゅうじ", kanji: "法隆寺", meaning: "chùa Horyu-ji" },
    { number: 31, hiragana: "[くるまに～]きをつけます", kanji: "[車に～]気をつけます", meaning: "chú ý, cẩn thận [với ô tô]" },
    { number: 32, hiragana: "ひきます", kanji: "弾きます", meaning: "chơi (nhạc cụ)" },
    { number: 33, hiragana: "ちゅうしゃじょう", kanji: "駐車場", meaning: "bãi đỗ xe" },
    { number: 34, hiragana: "おと", kanji: "音", meaning: "âm thanh" },

    // Từ vựng liên quan mở rộng (chỉ đường, thao tác máy, cửa hàng)
    { number: 35, hiragana: "まがります", kanji: "曲がります", meaning: "rẽ, quẹo" },
    { number: 36, hiragana: "まっすぐ", kanji: "", meaning: "đi thẳng" },
    { number: 37, hiragana: "みぎ", kanji: "右", meaning: "bên phải" },
    { number: 38, hiragana: "ひだり", kanji: "左", meaning: "bên trái" },
    { number: 39, hiragana: "おします", kanji: "押します", meaning: "ấn, nhấn (nút)" },
    { number: 40, hiragana: "ひきます", kanji: "引きます", meaning: "kéo (cửa, cần gạt)" },
    { number: 41, hiragana: "ボタン", kanji: "", meaning: "nút bấm" },
    { number: 42, hiragana: "あきます", kanji: "開きます", meaning: "mở (tự động từ: cửa mở)" },
    { number: 43, hiragana: "しまります", kanji: "閉まります", meaning: "đóng (tự động từ: cửa đóng)" },
    { number: 44, hiragana: "とまります", kanji: "止まります", meaning: "dừng lại" },
    { number: 45, hiragana: "くすりや", kanji: "薬屋", meaning: "hiệu thuốc" },
    { number: 46, hiragana: "ほんや", kanji: "本屋", meaning: "hiệu sách" },
    { number: 47, hiragana: "はなや", kanji: "花屋", meaning: "cửa hàng hoa" },
    { number: 48, hiragana: "パンや", kanji: "パン屋", meaning: "tiệm bánh mì" },
    { number: 49, hiragana: "でんき", kanji: "電気", meaning: "điện, đèn điện" },
    { number: 50, hiragana: "かぜをひきます", kanji: "風邪をひきます", meaning: "bị cảm" }
  ],

  grammar: [
    {
      number: 1,
      pattern: "Thể thông thường + 時、～",
      usage:
        "Dùng danh từ phụ thuộc 時 để chỉ thời điểm xảy ra hành động hoặc trạng thái. Với tính từ đuôi な và danh từ ở hiện tại khẳng định, dùng な / の trước 時.",
      alternatives: [
        "V (từ điển / た) + 時、～",
        "Aい + 時、～",
        "Aな + な + 時、～",
        "N + の + 時、～"
      ],
      examples: [
        {
          japanese: "道を渡る時、車に気をつけます。",
          vietnamese: "Khi qua đường thì chú ý xe ô tô."
        },
        {
          japanese: "静かな時、本を読みます。",
          vietnamese: "Khi yên tĩnh thì tôi đọc sách."
        },
        {
          japanese: "試験の時に風邪をひきました。",
          vietnamese: "Khi có kỳ thi thì tôi bị cảm."
        },
        {
          japanese: "家へ帰った時、「ただいま」と言います。",
          vietnamese: "Khi về nhà thì nói 「ただいま」."
        }
      ],
      notes:
        "Vる 時 thường gợi hành động chưa hoàn tất/sắp diễn ra (ví dụ: 家へ帰る時、本を買います = trên đường về nhà thì mua sách); Vた 時 nhấn mạnh hành động ở mệnh đề trước đã hoàn tất trước mệnh đề sau."
    },
    {
      number: 2,
      pattern: "V(từ điển) + と、～",
      usage:
        "Diễn tả quan hệ hệ quả tất nhiên hoặc tự động xảy ra: khi thực hiện V ở mệnh đề trước thì kéo theo sự việc/trạng thái ở mệnh đề sau. Thường dùng khi chỉ đường hoặc hướng dẫn thao tác máy móc.",
      alternatives: [
        "V(từ điển) + と、～（không dùng câu mệnh lệnh, xin phép, rủ rê trực tiếp sau と）."
      ],
      examples: [
        {
          japanese: "この道をまっすぐ行くと、公園があります。",
          vietnamese: "Đi thẳng con đường này thì sẽ có công viên."
        },
        {
          japanese: "このつまみを回すと、音が大きくなります。",
          vietnamese: "Vặn núm này thì âm thanh sẽ to lên."
        },
        {
          japanese: "ボタンを押すと、おつりが出ます。",
          vietnamese: "Nhấn nút thì tiền thừa sẽ ra."
        }
      ],
      notes:
        "Mệnh đề sau と là kết quả khách quan/tất nhiên, không dùng ～てください hoặc ～ましょう ở vế sau."
    }
  ],

  exercises: [
    {
      id: "l23-e01",
      prompt: "Khi qua đường thì chú ý xe ô tô.",
      answers: ["道を渡る時、車に気をつけます。"],
      hiraganaAnswers: ["みちをわたるとき、くるまにきをつけます。"],
      grammar: "V(từ điển) + 時",
      explanation: "渡ります → 渡る. Dùng 時 để chỉ thời điểm qua đường."
    },
    {
      id: "l23-e02",
      prompt: "Khi về nhà thì nói 「ただいま」.",
      answers: ["家へ帰った時、「ただいま」と言います。"],
      hiraganaAnswers: ["いえへかえったとき、「ただいま」といいます。"],
      grammar: "Vた + 時",
      explanation: "Phải về đến nhà rồi mới nói ただいま nên dùng 帰った時."
    },
    {
      id: "l23-e03",
      prompt: "Khi yên tĩnh thì tôi đọc sách.",
      answers: ["静かな時、本を読みます。"],
      hiraganaAnswers: ["しずかなとき、ほんをよみます。"],
      grammar: "Aな + な + 時",
      explanation: "静か là tính từ đuôi な nên thêm な trước 時."
    },
    {
      id: "l23-e04",
      prompt: "Khi có kỳ thi thì tôi bị cảm.",
      answers: ["試験の時、風邪をひきました。"],
      hiraganaAnswers: ["しけんのとき、かぜをひきました。"],
      grammar: "N + の + 時",
      explanation: "試験 là danh từ nên kết hợp với 時 qua trợ từ の."
    },
    {
      id: "l23-e05",
      prompt: "Khi chuyển nhà, tôi đã hỏi giáo viên.",
      answers: ["引っ越しする時、先生に聞きました。"],
      hiraganaAnswers: ["ひっこしするとき、せんせいにききました。"],
      grammar: "V(từ điển) + 時",
      explanation: "引っ越しします → 引っ越しする trước 時."
    },
    {
      id: "l23-e06",
      prompt: "Khi máy bị hỏng, hãy gọi/hỏi người phụ trách.",
      answers: ["機械が故障した時、聞いてください。"],
      hiraganaAnswers: ["きかいがこしょうしたとき、きいてください。"],
      grammar: "Vた + 時",
      explanation: "故障した時 diễn tả trạng thái máy đã hỏng."
    },
    {
      id: "l23-e07",
      prompt: "Khi đi bộ trên đường, chú ý đèn tín hiệu.",
      answers: ["道を歩く時、信号に気をつけます。"],
      hiraganaAnswers: ["みちをあるくとき、しんごうにきをつけます。"],
      grammar: "V(từ điển) + 時",
      explanation: "歩きます → 歩く. 気をつけます đi với trợ từ に."
    },
    {
      id: "l23-e08",
      prompt: "Khi chơi đàn, âm thanh rất đẹp.",
      answers: ["ピアノを弾く時、音がきれいです。"],
      hiraganaAnswers: ["ピアノをひくとき、おとがきれいです。"],
      grammar: "V(từ điển) + 時",
      explanation: "弾きます → 弾く trước 時."
    },
    {
      id: "l23-e09",
      prompt: "Đi thẳng con đường này thì sẽ có công viên.",
      answers: ["この道をまっすぐ行くと、公園があります。"],
      hiraganaAnswers: ["このみちをまっすぐいくと、こうえんがあります。"],
      grammar: "V(từ điển) + と",
      explanation: "行きます → 行く. と diễn tả kết quả tất nhiên khi chỉ đường."
    },
    {
      id: "l23-e10",
      prompt: "Vặn núm này thì âm thanh sẽ to lên.",
      answers: ["このつまみを回すと、音が大きくなります。"],
      hiraganaAnswers: ["このつまみをまわすと、おとがおおきくなります。"],
      grammar: "V(từ điển) + と",
      explanation: "回します → 回す. 大きくなります diễn tả sự biến đổi."
    },
    {
      id: "l23-e11",
      prompt: "Qua cầu thì có bãi đỗ xe.",
      answers: ["橋を渡ると、駐車場があります。"],
      hiraganaAnswers: ["はしをわたると、ちゅうしゃじょうがあります。"],
      grammar: "V(từ điển) + と",
      explanation: "渡ります → 渡る. 橋 nghĩa là cây cầu."
    },
    {
      id: "l23-e12",
      prompt: "Rẽ phải ở góc ngã tư thì có cửa hàng đồ điện.",
      answers: ["交差点を右へ曲がると、電気屋があります。"],
      hiraganaAnswers: ["こうさてんをみぎへまがると、でんきやがあります。"],
      grammar: "V(từ điển) + と",
      explanation: "Mẫu chỉ đường quen thuộc với 右へ曲がる + と."
    },
    {
      id: "l23-e13",
      prompt: "Chạm vào cửa thì cửa mở.",
      answers: ["ドアに触ると、開きます。"],
      hiraganaAnswers: ["ドアにさわると、あきます。"],
      grammar: "V(từ điển) + と",
      explanation: "触ります → 触る. Trợ từ に đi với 触ります."
    },
    {
      id: "l23-e14",
      prompt: "Nhấn nút thì tiền thừa sẽ ra.",
      answers: ["ボタンを押すと、おつりが出ます。"],
      hiraganaAnswers: ["ボタンをおすと、おつりがでます。"],
      grammar: "V(từ điển) + と",
      explanation: "押します → 押す. おつりが出ます nghĩa là tiền thừa đi ra."
    },
    {
      id: "l23-e15",
      prompt: "Khi đồng hồ chạy, hãy xem giờ.",
      answers: ["時計が動く時、時間を見てください。"],
      hiraganaAnswers: ["とけいがうごくとき、じかんをみてください。"],
      grammar: "V(từ điển) + 時",
      explanation: "動きます → 動く trước 時."
    },
    {
      id: "l23-e16",
      prompt: "Vào dịp Tết, tôi đi thăm chùa Horyu-ji.",
      answers: ["お正月の時、法隆寺へ行きます。"],
      hiraganaAnswers: ["おしょうがつのとき、ほうりゅうじへいきます。"],
      grammar: "N + の + 時",
      explanation: "お正月 là danh từ nên dùng お正月の時."
    }
  ]
};
