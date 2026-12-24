
// Dữ liệu Minna no Nihongo I - Bài 16.
window.MinnaData = window.MinnaData || {};

window.MinnaData.lesson16 = {
  id: 16,
  title: "Bài 16",

  vocabulary: [
    { number: 1, hiragana: "のります", kanji: "乗ります", meaning: "lên, đi (tàu, xe)" },
    { number: 2, hiragana: "おります", kanji: "降ります", meaning: "xuống (tàu, xe)" },
    { number: 3, hiragana: "のりかえます", kanji: "乗り換えます", meaning: "chuyển tàu, đổi phương tiện" },
    { number: 4, hiragana: "あびます", kanji: "浴びます", meaning: "tắm (tắm vòi sen)" },
    { number: 5, hiragana: "いれます", kanji: "入れます", meaning: "cho vào, bỏ vào" },
    { number: 6, hiragana: "だします", kanji: "出します", meaning: "lấy ra, rút (tiền)" },
    { number: 7, hiragana: "はいります", kanji: "入ります", meaning: "vào, nhập học" },
    { number: 8, hiragana: "でます", kanji: "出ます", meaning: "ra, tốt nghiệp (trường đại học)" },
    { number: 9, hiragana: "やめます", kanji: "", meaning: "nghỉ, bỏ (việc, học)" },
    { number: 10, hiragana: "おします", kanji: "押します", meaning: "ấn, nhấn, đẩy" },
    { number: 11, hiragana: "わかい", kanji: "若い", meaning: "trẻ" },
    { number: 12, hiragana: "ながい", kanji: "長い", meaning: "dài" },
    { number: 13, hiragana: "みじかい", kanji: "短い", meaning: "ngắn" },
    { number: 14, hiragana: "あかるい", kanji: "明るい", meaning: "sáng, tươi sáng" },
    { number: 15, hiragana: "くらい", kanji: "暗い", meaning: "tối" },
    { number: 16, hiragana: "せがたかい", kanji: "背が高い", meaning: "cao (vóc dáng)" },
    { number: 17, hiragana: "あたまがいい", kanji: "頭がいい", meaning: "thông minh" },
    { number: 18, hiragana: "からだ", kanji: "体", meaning: "cơ thể, thân thể" },
    { number: 19, hiragana: "あたま", kanji: "頭", meaning: "đầu" },
    { number: 20, hiragana: "かみ", kanji: "髪", meaning: "tóc" },
    { number: 21, hiragana: "かお", kanji: "顔", meaning: "mặt" },
    { number: 22, hiragana: "め", kanji: "目", meaning: "mắt" },
    { number: 23, hiragana: "みみ", kanji: "耳", meaning: "tai" },
    { number: 24, hiragana: "くち", kanji: "口", meaning: "miệng" },
    { number: 25, hiragana: "は", kanji: "歯", meaning: "răng" },
    { number: 26, hiragana: "おなか", kanji: "お腹", meaning: "bụng" },
    { number: 27, hiragana: "あし", kanji: "足", meaning: "chân" },
    { number: 28, hiragana: "サービス", kanji: "", meaning: "dịch vụ" },
    { number: 29, hiragana: "ジョギング", kanji: "", meaning: "chạy bộ" },
    { number: 30, hiragana: "シャワー", kanji: "", meaning: "vòi hoa sen" },
    { number: 31, hiragana: "みどり", kanji: "緑", meaning: "màu xanh lá cây" },
    { number: 32, hiragana: "おてら", kanji: "お寺", meaning: "chùa" },
    { number: 33, hiragana: "じんじゃ", kanji: "神社", meaning: "đền Thần đạo" },
    { number: 34, hiragana: "りゅうがくせい", kanji: "留学生", meaning: "du học sinh" },
    { number: 35, hiragana: "いちばん", kanji: "一番", meaning: "nhất, số một" },
    { number: 36, hiragana: "どうやって", kanji: "", meaning: "bằng cách nào, như thế nào" },
    { number: 37, hiragana: "どの～", kanji: "", meaning: "cái nào, người nào (trong từ ba đối tượng trở lên)" },
    { number: 38, hiragana: "おひきだしですか", kanji: "お引き出しですか", meaning: "Quý khách muốn rút tiền phải không?" },
    { number: 39, hiragana: "まず", kanji: "", meaning: "trước hết, đầu tiên" },
    { number: 40, hiragana: "キャッシュカード", kanji: "", meaning: "thẻ rút tiền, thẻ ATM" },
    { number: 41, hiragana: "あんしょうばんごう", kanji: "暗証番号", meaning: "mã PIN, mật mã" },
    { number: 42, hiragana: "つぎに", kanji: "次に", meaning: "tiếp theo" },
    { number: 43, hiragana: "きんがく", kanji: "金額", meaning: "số tiền, khoản tiền" },
    { number: 44, hiragana: "かくにん", kanji: "確認", meaning: "xác nhận, kiểm tra" },
    { number: 45, hiragana: "ボタン", kanji: "", meaning: "nút bấm" }
  ],

  grammar: [
    {
      number: 1,
      pattern: "Động từ thể て nối tiếp các hành động",
      usage:
        "Dùng thể て để nối hai hoặc nhiều hành động diễn ra liên tiếp theo trình tự thời gian. Các hành động được kể theo đúng thứ tự xảy ra. Thì của cả câu được quyết định bởi động từ cuối cùng.",
      alternatives: [
        "V1て、V2て、V3ます。",
        "V1て、V2て、V3ました。"
      ],
      examples: [
        {
          japanese: "朝ジョギングをして、シャワーを浴びて、会社へ行きます。",
          vietnamese: "Buổi sáng tôi chạy bộ, tắm rồi đi đến công ty."
        },
        {
          japanese: "神戸へ行って、映画を見て、お茶を飲みました。",
          vietnamese: "Tôi đã đến Kobe, xem phim rồi uống trà."
        }
      ],
      notes:
        "Thể て ở các động từ đứng trước không tự xác định thì. Động từ cuối câu quyết định thì của toàn bộ câu."
    },
    {
      number: 2,
      pattern: "Tính từ đuôi い: bỏ い + くて",
      usage:
        "Dùng để nối hai đặc điểm hoặc tính chất. Bỏ い ở cuối tính từ đuôi い rồi thêm くて. Riêng いい chuyển thành よくて.",
      alternatives: [
        "大きい → 大きくて",
        "小さい → 小さくて",
        "若い → 若くて",
        "いい → よくて"
      ],
      examples: [
        {
          japanese: "ミラーさんは若くて、元気です。",
          vietnamese: "Anh Miller trẻ và khỏe mạnh."
        },
        {
          japanese: "きのうは天気がよくて、暑かったです。",
          vietnamese: "Hôm qua thời tiết đẹp và nóng."
        }
      ],
      notes:
        "Không dùng くて để nối hai ý tương phản. Khi muốn diễn tả ý 'nhưng', sử dụng が."
    },
    {
      number: 3,
      pattern: "Danh từ và tính từ đuôi な + で",
      usage:
        "Khi nối hai câu có danh từ hoặc tính từ đuôi な, thay です bằng で. Mẫu này dùng để nối các đặc điểm hoặc thông tin có liên quan.",
      alternatives: [
        "Danh từ + で + ...",
        "Tính từ đuôi な + で + ..."
      ],
      examples: [
        {
          japanese: "カリナさんはインドネシア人で、京都大学の留学生です。",
          vietnamese: "Cô Karina là người Indonesia và là du học sinh của Đại học Kyoto."
        },
        {
          japanese: "ミラーさんはハンサムで、親切です。",
          vietnamese: "Anh Miller đẹp trai và tốt bụng."
        },
        {
          japanese: "奈良は静かで、きれいな町です。",
          vietnamese: "Nara là một thành phố yên tĩnh và xinh đẹp."
        },
        {
          japanese: "カリナさんは学生で、マリアさんは主婦です。",
          vietnamese: "Karina là sinh viên, còn Maria là nội trợ."
        }
      ],
      notes:
        "Nếu hai ý tương phản nhau, dùng が thay vì くて hoặc で. Ví dụ: この部屋は狭いですが、きれいです。"
    },
    {
      number: 4,
      pattern: "V1 thể て + から + V2",
      usage:
        "Diễn tả hành động V2 xảy ra sau khi hành động V1 đã hoàn thành. Có thể hiểu là 'sau khi làm V1 thì làm V2'. Thì của câu được quyết định bởi động từ cuối.",
      alternatives: [
        "V1てから、V2ます。",
        "V1てから、V2ました。"
      ],
      examples: [
        {
          japanese: "国へ帰ってから、父の会社で働きます。",
          vietnamese: "Sau khi về nước, tôi sẽ làm việc ở công ty của bố."
        },
        {
          japanese: "コンサートが終わってから、レストランで食事します。",
          vietnamese: "Sau khi buổi hòa nhạc kết thúc, chúng tôi sẽ ăn tại nhà hàng."
        }
      ],
      notes:
        "Chủ ngữ của mệnh đề phụ đứng trước が khi cần nêu rõ. Ví dụ: コンサートが終わってから..."
    },
    {
      number: 5,
      pattern: "N1 は N2 が tính từ です",
      usage:
        "Dùng để mô tả một đặc điểm của người hoặc vật. N1 là chủ đề chính của câu, N2 là đối tượng mang đặc điểm được diễn tả bởi tính từ.",
      alternatives: [
        "N1 は N2 が tính từ đuôi い です。",
        "N1 は N2 が tính từ đuôi な です。"
      ],
      examples: [
        {
          japanese: "大阪は食べ物がおいしいです。",
          vietnamese: "Ở Osaka, đồ ăn ngon."
        },
        {
          japanese: "ドイツのフランケンはワインが有名です。",
          vietnamese: "Franken ở Đức nổi tiếng về rượu vang."
        },
        {
          japanese: "マリアさんは髪が長いです。",
          vietnamese: "Maria có mái tóc dài."
        }
      ]
    },
    {
      number: 6,
      pattern: "どうやって",
      usage:
        "Dùng để hỏi cách thức hoặc phương tiện thực hiện một hành động. Khi trả lời, có thể sử dụng các động từ thể て để kể các bước hoặc phương tiện theo trình tự.",
      examples: [
        {
          japanese: "大学までどうやって行きますか。",
          vietnamese: "Bạn đi đến trường đại học bằng cách nào?"
        },
        {
          japanese: "京都駅から16番のバスに乗って、大学前で降ります。",
          vietnamese: "Tôi lên xe buýt số 16 từ ga Kyoto và xuống ở trước trường đại học."
        }
      ]
    },
    {
      number: 7,
      pattern: "どの + Danh từ",
      usage:
        "どの được đặt trước danh từ để hỏi người nghe muốn xác định người hoặc vật nào trong một nhóm có từ ba đối tượng trở lên. Khác với どれ, どの luôn cần có danh từ theo sau.",
      alternatives: [
        "どの人: người nào",
        "どの本: quyển sách nào",
        "どの学校: trường nào"
      ],
      examples: [
        {
          japanese: "サントスさんはどの人ですか。",
          vietnamese: "Ông Santos là người nào?"
        },
        {
          japanese: "あの背が高くて、髪が黒い人です。",
          vietnamese: "Là người cao và có mái tóc đen kia."
        }
      ],
      notes:
        "どの + danh từ; どれ có thể đứng độc lập mà không cần danh từ theo sau."
    }
  ],

  exercises: [
    {
      id: "l16-e01",
      prompt: "Buổi sáng tôi chạy bộ, tắm rồi đi đến công ty.",
      answers: [
        "朝ジョギングをして、シャワーを浴びて、会社へ行きます。"
      ],
      hiraganaAnswers: [
        "あさジョギングをして、シャワーをあびて、かいしゃへいきます。"
      ],
      grammar: "Động từ thể て nối tiếp các hành động",
      explanation: "Dùng thể て để nối các hành động xảy ra liên tiếp: chạy bộ → tắm → đi làm."
    },
    {
      id: "l16-e02",
      prompt: "Tôi đến Kobe, xem phim rồi uống trà.",
      answers: [
        "神戸へ行って、映画を見て、お茶を飲みました。"
      ],
      hiraganaAnswers: [
        "こうべへいって、えいがをみて、おちゃをのみました。"
      ],
      grammar: "Động từ thể て nối tiếp các hành động",
      explanation: "行きます → 行って; 見ます → 見て; 飲みます → 飲んで. Động từ cuối chia quá khứ."
    },
    {
      id: "l16-e03",
      prompt: "Anh Miller trẻ và khỏe mạnh.",
      answers: [
        "ミラーさんは若くて、元気です。"
      ],
      hiraganaAnswers: [
        "ミラーさんはわかくて、げんきです。"
      ],
      grammar: "Tính từ đuôi い + くて",
      explanation: "若い bỏ い rồi thêm くて thành 若くて."
    },
    {
      id: "l16-e04",
      prompt: "Hôm qua thời tiết đẹp và nóng.",
      answers: [
        "昨日は天気がよくて、暑かったです。",
        "きのうは天気がよくて、暑かったです。"
      ],
      hiraganaAnswers: [
        "きのうはてんきがよくて、あつかったです。"
      ],
      grammar: "Tính từ đuôi い + くて",
      explanation: "いい là trường hợp đặc biệt, chuyển thành よくて."
    },
    {
      id: "l16-e05",
      prompt: "Anh Miller đẹp trai và tốt bụng.",
      answers: [
        "ミラーさんはハンサムで、親切です。"
      ],
      hiraganaAnswers: [
        "ミラーさんはハンサムで、しんせつです。"
      ],
      grammar: "Danh từ và tính từ đuôi な + で",
      explanation: "ハンサム và 親切 là tính từ đuôi な. Dùng で để nối hai đặc điểm."
    },
    {
      id: "l16-e06",
      prompt: "Nara là một thành phố yên tĩnh và xinh đẹp.",
      answers: [
        "奈良は静かで、きれいな町です。"
      ],
      hiraganaAnswers: [
        "ならはしずかで、きれいなまちです。"
      ],
      grammar: "Tính từ đuôi な + で",
      explanation: "静かな bỏ な rồi thêm で thành 静かで."
    },
    {
      id: "l16-e07",
      prompt: "Sau khi về nước, tôi sẽ làm việc ở công ty của bố.",
      answers: [
        "国へ帰ってから、父の会社で働きます。"
      ],
      hiraganaAnswers: [
        "くにへかえってから、ちちのかいしゃではたらきます。"
      ],
      grammar: "V1 thể て + から + V2",
      explanation: "帰ります → 帰って. Thêm から để diễn tả hành động làm việc xảy ra sau khi về nước."
    },
    {
      id: "l16-e08",
      prompt: "Sau khi buổi hòa nhạc kết thúc, chúng tôi sẽ ăn ở nhà hàng.",
      answers: [
        "コンサートが終わってから、レストランで食事します。"
      ],
      hiraganaAnswers: [
        "コンサートがおわってから、レストランでしょくじします。"
      ],
      grammar: "V1 thể て + から + V2",
      explanation: "終わります → 終わって. Hành động ăn uống xảy ra sau khi buổi hòa nhạc kết thúc."
    },
    {
      id: "l16-e09",
      prompt: "Maria có mái tóc dài.",
      answers: [
        "マリアさんは髪が長いです。"
      ],
      hiraganaAnswers: [
        "マリアさんはかみがながいです。"
      ],
      grammar: "N1 は N2 が tính từ です",
      explanation: "マリアさん là chủ đề; 髪 là đối tượng được mô tả có đặc điểm dài."
    },
    {
      id: "l16-e10",
      prompt: "Ở Osaka, đồ ăn ngon.",
      answers: [
        "大阪は食べ物がおいしいです。"
      ],
      hiraganaAnswers: [
        "おおさかはたべものがおいしいです。"
      ],
      grammar: "N1 は N2 が tính từ です",
      explanation: "大阪 là chủ đề, 食べ物 là đối tượng mang đặc điểm おいしい."
    },
    {
      id: "l16-e11",
      prompt: "Bạn đi đến trường đại học bằng cách nào?",
      answers: [
        "大学までどうやって行きますか。"
      ],
      hiraganaAnswers: [
        "だいがくまでどうやっていきますか。"
      ],
      grammar: "どうやって",
      explanation: "どうやって dùng để hỏi phương pháp hoặc cách thức di chuyển."
    },
    {
      id: "l16-e12",
      prompt: "Tôi đi xe buýt số 16 từ ga Kyoto và xuống ở trước trường đại học.",
      answers: [
        "京都駅から16番のバスに乗って、大学前で降ります。"
      ],
      hiraganaAnswers: [
        "きょうとえきからじゅうろくばんのバスにのって、だいがくまえでおります。"
      ],
      grammar: "どうやって và động từ thể て",
      explanation: "乗ります → 乗って. Dùng thể て để nối hành động lên xe và xuống xe."
    },
    {
      id: "l16-e13",
      prompt: "Ông Santos là người nào?",
      answers: [
        "サントスさんはどの人ですか。"
      ],
      hiraganaAnswers: [
        "サントスさんはどのひとですか。"
      ],
      grammar: "どの + Danh từ",
      explanation: "どの đứng trước danh từ 人 để hỏi người nào trong một nhóm."
    },
    {
      id: "l16-e14",
      prompt: "Là người cao và có mái tóc đen kia.",
      answers: [
        "あの背が高くて、髪が黒い人です。"
      ],
      hiraganaAnswers: [
        "あのせがたかくて、かみがくろいひとです。"
      ],
      grammar: "Tính từ đuôi い + くて và N1 は N2 が tính từ",
      explanation: "背が高い chuyển thành 背が高くて để nối với đặc điểm 髪が黒い."
    },
    {
      id: "l16-e15",
      prompt: "Tôi vào trường đại học, học tiếng Nhật rồi tốt nghiệp.",
      answers: [
        "大学に入って、日本語を勉強して、大学を出ます。"
      ],
      hiraganaAnswers: [
        "だいがくにはいって、にほんごをべんきょうして、だいがくをでます。"
      ],
      grammar: "Động từ thể て nối tiếp các hành động",
      explanation: "入ります → 入って; 勉強します → 勉強して. Dùng thể て để nối các hành động theo trình tự."
    }
  ]
};
