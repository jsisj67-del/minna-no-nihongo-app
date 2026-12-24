
// Dữ liệu Minna no Nihongo I - Bài 10.
window.MinnaData = window.MinnaData || {};
window.MinnaData.lesson10 = {
  id: 10,
  title: "Bài 10",

  vocabulary: [
    { number: 1, hiragana: "います", kanji: "", meaning: "có, ở (người và động vật)" },
    { number: 2, hiragana: "あります", kanji: "", meaning: "có, ở (đồ vật, cây cối)" },
    { number: 3, hiragana: "いろいろ(な)", kanji: "", meaning: "nhiều loại, đa dạng" },
    { number: 4, hiragana: "おとこのひと", kanji: "男の人", meaning: "người đàn ông" },
    { number: 5, hiragana: "じょうず(な)", kanji: "上手(な)", meaning: "giỏi, khéo" },
    { number: 6, hiragana: "おんなのひと", kanji: "女の人", meaning: "người phụ nữ" },
    { number: 7, hiragana: "おとこのこ", kanji: "男の子", meaning: "bé trai" },
    { number: 8, hiragana: "おんなのこ", kanji: "女の子", meaning: "bé gái" },
    { number: 9, hiragana: "いぬ", kanji: "犬", meaning: "con chó" },
    { number: 10, hiragana: "ねこ", kanji: "猫", meaning: "con mèo" },
    { number: 11, hiragana: "き", kanji: "木", meaning: "cây, gỗ" },
    { number: 12, hiragana: "もの", kanji: "物", meaning: "đồ vật" },
    { number: 13, hiragana: "フィルム", kanji: "", meaning: "phim (máy ảnh)" },
    { number: 14, hiragana: "でんち", kanji: "電池", meaning: "pin" },
    { number: 15, hiragana: "はこ", kanji: "箱", meaning: "cái hộp" },
    { number: 16, hiragana: "スイッチ", kanji: "", meaning: "công tắc" },
    { number: 17, hiragana: "れいぞうこ", kanji: "冷蔵庫", meaning: "tủ lạnh" },
    { number: 18, hiragana: "テーブル", kanji: "", meaning: "cái bàn" },
    { number: 19, hiragana: "ベッド", kanji: "", meaning: "cái giường" },
    { number: 20, hiragana: "たな", kanji: "棚", meaning: "cái kệ" },
    { number: 21, hiragana: "ドア", kanji: "", meaning: "cửa ra vào" },
    { number: 22, hiragana: "まど", kanji: "窓", meaning: "cửa sổ" },
    { number: 23, hiragana: "ポスト", kanji: "", meaning: "hòm thư" },
    { number: 24, hiragana: "ビル", kanji: "", meaning: "tòa nhà cao tầng" },
    { number: 25, hiragana: "こうえん", kanji: "公園", meaning: "công viên" },
    { number: 26, hiragana: "きっさてん", kanji: "喫茶店", meaning: "quán cà phê" },
    { number: 27, hiragana: "ほんや", kanji: "本屋", meaning: "hiệu sách" },
    { number: 28, hiragana: "～や", kanji: "～屋", meaning: "cửa hàng ～" },
    { number: 29, hiragana: "のりば", kanji: "乗り場", meaning: "bến, điểm lên xe" },
    { number: 30, hiragana: "けん", kanji: "県", meaning: "tỉnh" },
    { number: 31, hiragana: "うえ", kanji: "上", meaning: "trên" },
    { number: 32, hiragana: "した", kanji: "下", meaning: "dưới" },
    { number: 33, hiragana: "まえ", kanji: "前", meaning: "trước" },
    { number: 34, hiragana: "うしろ", kanji: "後ろ", meaning: "phía sau" },
    { number: 35, hiragana: "みぎ", kanji: "右", meaning: "bên phải" },
    { number: 36, hiragana: "ひだり", kanji: "左", meaning: "bên trái" },
    { number: 37, hiragana: "なか", kanji: "中", meaning: "bên trong" },
    { number: 38, hiragana: "そと", kanji: "外", meaning: "bên ngoài" },
    { number: 39, hiragana: "となり", kanji: "隣", meaning: "bên cạnh" },
    { number: 40, hiragana: "ちかく", kanji: "近く", meaning: "gần" },
    { number: 41, hiragana: "あいだ", kanji: "間", meaning: "ở giữa, khoảng giữa" },
    { number: 42, hiragana: "～や～(など)", kanji: "", meaning: "～ và ～ (vân vân)" },
    { number: 43, hiragana: "いちばん～", kanji: "", meaning: "～ nhất" },
    { number: 44, hiragana: "―だんめ", kanji: "―段目", meaning: "tầng thứ ―, ngăn thứ ―" },
    { number: 45, hiragana: "すみません", kanji: "", meaning: "xin lỗi, làm phiền" },
    { number: 46, hiragana: "チリソース", kanji: "", meaning: "tương ớt" }
  ],

  grammar: [
    {
      number: 1,
      pattern: "Danh từ が あります / います",
      usage: "Dùng để diễn tả sự tồn tại của người, động vật hoặc đồ vật.",
      examples: [
        { japanese: "公園があります。", vietnamese: "Có công viên." },
        { japanese: "犬がいます。", vietnamese: "Có một con chó." },
        { japanese: "人がいます。", vietnamese: "Có người." }
      ],
      notes: "あります dùng cho đồ vật, cây cối và những thứ không có sự sống. います dùng cho người và động vật."
    },
    {
      number: 2,
      pattern: "Địa điểm に Danh từ が あります / います",
      usage: "Dùng để diễn tả người hoặc vật tồn tại ở một địa điểm cụ thể.",
      examples: [
        { japanese: "家の中に猫がいます。", vietnamese: "Trong nhà có một con mèo." },
        { japanese: "壁の上に絵があります。", vietnamese: "Trên tường có một bức tranh." },
        { japanese: "あそこのビルにスーパーがあります。", vietnamese: "Ở tòa nhà đằng kia có siêu thị." },
        { japanese: "家の中にだれがいますか。", vietnamese: "Trong nhà có ai?" },
        { japanese: "箱の中に何がありますか。", vietnamese: "Trong hộp có gì?" }
      ],
      notes: "Địa điểm đi với trợ từ に. Danh từ chỉ người hoặc vật tồn tại đi với が. Dùng だれ để hỏi người và 何 để hỏi đồ vật."
    },
    {
      number: 3,
      pattern: "Danh từ は Địa điểm に あります / います",
      usage: "Dùng để nói vị trí của một người hoặc một vật đã được xác định.",
      examples: [
        { japanese: "ミラーさんはトイレにいます。", vietnamese: "Anh Miller đang ở nhà vệ sinh." },
        { japanese: "学校は喫茶店の右にあります。", vietnamese: "Trường học ở bên phải quán cà phê." },
        { japanese: "本は机の上にあります。", vietnamese: "Quyển sách ở trên bàn." }
      ],
      notes: "Dùng は để đưa đối tượng đã xác định thành chủ đề. Dùng あります cho đồ vật và います cho người, động vật. Có thể dùng どこ để hỏi vị trí."
    },
    {
      number: 4,
      pattern: "Danh từ 1 の Danh từ 2 (vị trí)",
      usage: "Dùng để xác định vị trí của một vật hoặc người dựa vào một vật hoặc địa điểm khác.",
      examples: [
        { japanese: "郵便局の左", vietnamese: "Bên trái bưu điện." },
        { japanese: "犬は猫の前にいます。", vietnamese: "Con chó ở phía trước con mèo." },
        { japanese: "本は箱の中にあります。", vietnamese: "Quyển sách ở trong hộp." }
      ],
      notes: "Các từ chỉ vị trí như 上, 下, 前, 後ろ, 右, 左, 中, 外, 隣, 近く và 間 thường kết hợp với の để xác định vị trí."
    },
    {
      number: 5,
      pattern: "Danh từ 1 や Danh từ 2 (など)",
      usage: "Dùng để liệt kê một số sự vật tiêu biểu, không nhất thiết là danh sách đầy đủ.",
      examples: [
        { japanese: "私のかばんに本やパソコンがあります。", vietnamese: "Trong cặp của tôi có sách, máy tính và những thứ khác." },
        { japanese: "町に学校やコンビニなどがあります。", vietnamese: "Trong thị trấn có trường học, cửa hàng tiện lợi và những nơi khác." }
      ],
      notes: "や dùng để nối các danh từ trong một danh sách không đầy đủ. など thường đặt sau danh từ cuối cùng để mang nghĩa 'vân vân'."
    },
    {
      number: 6,
      pattern: "Danh từ は ありませんか / いませんか",
      usage: "Dùng để hỏi một cách lịch sự, nhẹ nhàng về sự tồn tại của một người hoặc một vật.",
      examples: [
        { japanese: "チリソースはありませんか。", vietnamese: "Có tương ớt không ạ?" },
        { japanese: "近くに喫茶店はありませんか。", vietnamese: "Gần đây có quán cà phê nào không ạ?" }
      ],
      notes: "ありませんか dùng cho đồ vật, địa điểm; いませんか dùng cho người và động vật. Đây là cách hỏi nhẹ nhàng, lịch sự."
    }
  ],

  exercises: [
    {
      id: "l10-e01",
      prompt: "Trong công viên có một con chó.",
      answers: [
        "公園に犬がいます。"
      ],
      hiraganaAnswers: [
        "こうえんにいぬがいます。"
      ],
      grammar: "Địa điểm に Danh từ が います",
      explanation: "Dùng います để diễn tả sự tồn tại của người và động vật tại một địa điểm."
    },
    {
      id: "l10-e02",
      prompt: "Trên bàn có một quyển sách.",
      answers: [
        "テーブルの上に本があります。"
      ],
      hiraganaAnswers: [
        "てーぶるのうえにほんがあります。"
      ],
      grammar: "Địa điểm に Danh từ が あります",
      explanation: "あります dùng cho đồ vật. 上に diễn tả vị trí ở phía trên."
    },
    {
      id: "l10-e03",
      prompt: "Trong nhà có một con mèo.",
      answers: [
        "家の中に猫がいます。"
      ],
      hiraganaAnswers: [
        "いえのなかにねこがいます。"
      ],
      grammar: "Danh từ chỉ vị trí + に + います",
      explanation: "中に diễn tả vị trí ở bên trong một địa điểm."
    },
    {
      id: "l10-e04",
      prompt: "Ở phía trước trường học có một cái cây.",
      answers: [
        "学校の前に木があります。"
      ],
      hiraganaAnswers: [
        "がっこうのまえにきがあります。"
      ],
      grammar: "Danh từ 1 の Danh từ 2 (vị trí)",
      explanation: "前に diễn tả vị trí phía trước một địa điểm hoặc vật làm mốc."
    },
    {
      id: "l10-e05",
      prompt: "Bên phải bưu điện có một hiệu sách.",
      answers: [
        "郵便局の右に本屋があります。"
      ],
      hiraganaAnswers: [
        "ゆうびんきょくのみぎにほんやがあります。"
      ],
      grammar: "Danh từ 1 の右にあります",
      explanation: "右に diễn tả vị trí bên phải của vật hoặc địa điểm làm mốc."
    },
    {
      id: "l10-e06",
      prompt: "Bên cạnh nhà có một quán cà phê.",
      answers: [
        "家の隣に喫茶店があります。"
      ],
      hiraganaAnswers: [
        "いえのとなりにきっさてんがあります。"
      ],
      grammar: "Danh từ 1 の隣にあります",
      explanation: "隣に diễn tả vị trí ngay bên cạnh một địa điểm hoặc vật."
    },
    {
      id: "l10-e07",
      prompt: "Con chó ở phía trước con mèo.",
      answers: [
        "犬は猫の前にいます。"
      ],
      hiraganaAnswers: [
        "いぬはねこのまえにいます。"
      ],
      grammar: "Danh từ は Danh từ の vị trí に います",
      explanation: "Dùng は để đưa đối tượng đã xác định thành chủ đề, sau đó nói vị trí của nó."
    },
    {
      id: "l10-e08",
      prompt: "Anh Miller đang ở trong nhà vệ sinh.",
      answers: [
        "ミラーさんはトイレにいます。"
      ],
      hiraganaAnswers: [
        "みらーさんはといれにいます。"
      ],
      grammar: "Danh từ は Địa điểm に います",
      explanation: "Dùng います khi nói vị trí của người hoặc động vật."
    },
    {
      id: "l10-e09",
      prompt: "Trong tủ lạnh có đồ ăn.",
      answers: [
        "冷蔵庫の中に食べ物があります。"
      ],
      hiraganaAnswers: [
        "れいぞうこのなかにたべものがあります。"
      ],
      grammar: "Địa điểm に Danh từ が あります",
      explanation: "Dùng あります để diễn tả sự tồn tại của đồ vật."
    },
    {
      id: "l10-e10",
      prompt: "Trong cặp của tôi có sách và máy tính.",
      answers: [
        "私のかばんに本やパソコンがあります。",
        "わたしのかばんに本やパソコンがあります。"
      ],
      hiraganaAnswers: [
        "わたしのかばんにほんやぱそこんがあります。"
      ],
      grammar: "Danh từ 1 や Danh từ 2",
      explanation: "や dùng để liệt kê một số sự vật tiêu biểu, không phải danh sách đầy đủ."
    },
    {
      id: "l10-e11",
      prompt: "Trong khu phố có trường học, công viên và những nơi khác.",
      answers: [
        "町に学校や公園などがあります。"
      ],
      hiraganaAnswers: [
        "まちにがっこうやこうえんなどがあります。"
      ],
      grammar: "Danh từ 1 や Danh từ 2 など",
      explanation: "や kết hợp với など để liệt kê một số ví dụ và hàm ý còn những thứ khác."
    },
    {
      id: "l10-e12",
      prompt: "Trong nhà có ai?",
      answers: [
        "家の中にだれがいますか。"
      ],
      hiraganaAnswers: [
        "いえのなかにだれがいますか。"
      ],
      grammar: "Địa điểm に だれが いますか",
      explanation: "だれがいますか dùng để hỏi ai đang tồn tại hoặc có mặt tại địa điểm đó."
    },
    {
      id: "l10-e13",
      prompt: "Trong hộp có gì?",
      answers: [
        "箱の中に何がありますか。"
      ],
      hiraganaAnswers: [
        "はこのなかになにがありますか。"
      ],
      grammar: "Địa điểm に 何が ありますか",
      explanation: "何がありますか dùng để hỏi có đồ vật gì ở một địa điểm."
    },
    {
      id: "l10-e14",
      prompt: "Không có ai ở trong phòng.",
      answers: [
        "部屋の中にだれもいません。",
        "部屋の中にはだれもいません。"
      ],
      hiraganaAnswers: [
        "へやのなかにだれもいません。",
        "へやのなかにはだれもいません。"
      ],
      grammar: "だれも + động từ phủ định",
      explanation: "だれもいません diễn tả không có ai. だれも đi với động từ phủ định."
    },
    {
      id: "l10-e15",
      prompt: "Xin lỗi, có tương ớt không ạ?",
      answers: [
        "すみません、チリソースはありませんか。",
        "すみません。チリソースはありませんか。"
      ],
      hiraganaAnswers: [
        "すみません、ちりそーすはありませんか。",
        "すみません。ちりそーすはありませんか。"
      ],
      grammar: "Danh từ は ありませんか",
      explanation: "ありませんか là cách hỏi lịch sự, nhẹ nhàng về việc có một đồ vật hay không."
    }
  ]
};
