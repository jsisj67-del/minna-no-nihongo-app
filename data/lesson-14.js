
// Dữ liệu Minna no Nihongo I - Bài 14.
window.MinnaData = window.MinnaData || {};

window.MinnaData.lesson14 = {
  id: 14,
  title: "Bài 14",

  vocabulary: [
    { number: 1, hiragana: "つけます", kanji: "", meaning: "bật (điện, máy điều hòa)" },
    { number: 2, hiragana: "けします", kanji: "消します", meaning: "tắt (điện, máy điều hòa)" },
    { number: 3, hiragana: "あけます", kanji: "開けます", meaning: "mở (cửa, cửa sổ)" },
    { number: 4, hiragana: "しめます", kanji: "閉めます", meaning: "đóng (cửa, cửa sổ)" },
    { number: 5, hiragana: "いそぎます", kanji: "急ぎます", meaning: "vội, gấp" },
    { number: 6, hiragana: "まちます", kanji: "待ちます", meaning: "đợi, chờ" },
    { number: 7, hiragana: "とめます", kanji: "止めます", meaning: "dừng, đỗ (xe)" },
    { number: 8, hiragana: "まがります", kanji: "曲がります", meaning: "rẽ, quẹo [phải]" },
    { number: 9, hiragana: "もちます", kanji: "持ちます", meaning: "mang, cầm" },
    { number: 10, hiragana: "とります", kanji: "取ります", meaning: "lấy (muối)" },
    { number: 11, hiragana: "てつだいます", kanji: "手伝います", meaning: "giúp (làm việc)" },
    { number: 12, hiragana: "よびます", kanji: "呼びます", meaning: "gọi (taxi, tên)" },
    { number: 13, hiragana: "はなします", kanji: "話します", meaning: "nói, nói chuyện" },
    { number: 14, hiragana: "みせます", kanji: "見せます", meaning: "cho xem, trình" },
    { number: 15, hiragana: "おしえます", kanji: "教えます", meaning: "nói, cho biết" },
    { number: 16, hiragana: "はじめます", kanji: "始めます", meaning: "bắt đầu" },
    { number: 17, hiragana: "ふります", kanji: "降ります", meaning: "rơi (mưa, tuyết)" },
    { number: 18, hiragana: "コピーします", kanji: "", meaning: "sao chép, photocopy" },
    { number: 19, hiragana: "エアコン", kanji: "", meaning: "máy điều hòa" },
    { number: 20, hiragana: "パスポート", kanji: "", meaning: "hộ chiếu" },
    { number: 21, hiragana: "なまえ", kanji: "名前", meaning: "tên" },
    { number: 22, hiragana: "じゅうしょ", kanji: "住所", meaning: "địa chỉ" },
    { number: 23, hiragana: "ちず", kanji: "地図", meaning: "bản đồ" },
    { number: 24, hiragana: "しお", kanji: "塩", meaning: "muối" },
    { number: 25, hiragana: "さとう", kanji: "砂糖", meaning: "đường" },
    { number: 26, hiragana: "よみかた", kanji: "読み方", meaning: "cách đọc" },
    { number: 27, hiragana: "～かた", kanji: "～方", meaning: "cách làm gì đó" },
    { number: 28, hiragana: "ゆっくり", kanji: "", meaning: "chậm, thong thả, thoải mái" },
    { number: 29, hiragana: "すぐ", kanji: "", meaning: "ngay, lập tức" },
    { number: 30, hiragana: "また", kanji: "", meaning: "lại, lần nữa" },
    { number: 31, hiragana: "あとで", kanji: "", meaning: "sau, lát nữa" },
    { number: 32, hiragana: "もうすこし", kanji: "もう少し", meaning: "thêm một chút nữa" },
    { number: 33, hiragana: "もう～", kanji: "", meaning: "thêm ~" },
    { number: 34, hiragana: "いいですよ", kanji: "", meaning: "Được chứ, được ạ" },
    { number: 35, hiragana: "さあ", kanji: "", meaning: "Nào, thôi nào" },
    { number: 36, hiragana: "あれ", kanji: "", meaning: "Ô! (cảm thán khi ngạc nhiên)" },
    { number: 37, hiragana: "まっすぐ", kanji: "", meaning: "thẳng" },
    { number: 38, hiragana: "おつり", kanji: "お釣り", meaning: "tiền thừa, tiền lẻ" },
    { number: 39, hiragana: "これでおねがいします", kanji: "これでお願いします", meaning: "Xin gửi anh/chị số tiền này" }
  ],

  grammar: [
    {
      number: 1,
      pattern: "Phân loại động từ: Nhóm 1, Nhóm 2 và Nhóm 3",
      usage:
        "Động từ tiếng Nhật được chia thành ba nhóm để thuận tiện cho việc biến đổi sang các thể khác nhau. Nhóm 1 thường có âm cuối của thể ます thuộc hàng い. Nhóm 2 thường có âm cuối thuộc hàng え, ngoài ra có một số động từ đặc biệt thuộc hàng い. Nhóm 3 gồm します, 来ます và các danh từ kết hợp với します.",
      alternatives: [
        "Nhóm 1: かいます、のみます、けします、いそぎます。",
        "Nhóm 2: たべます、みせます、おしえます、おきます、みます、かります。",
        "Nhóm 3: します、来ます、勉強します、結婚します、練習します。"
      ],
      examples: [
        {
          japanese: "本を読みます。",
          vietnamese: "Đọc sách."
        },
        {
          japanese: "日本語を勉強します。",
          vietnamese: "Học tiếng Nhật."
        },
        {
          japanese: "友達が来ます。",
          vietnamese: "Bạn đến."
        }
      ],
      notes:
        "Có những động từ kết thúc bằng âm thuộc hàng い nhưng vẫn thuộc nhóm 2, chẳng hạn おきます、みます、かります、います. Cần học thuộc các trường hợp đặc biệt."
    },
    {
      number: 2,
      pattern: "Cách chia động từ sang thể て",
      usage:
        "Thể て được tạo ra bằng cách thay đổi phần cuối của động từ thể ます. Với nhóm 1, cách chia phụ thuộc vào âm ngay trước ます. Với nhóm 2 và nhóm 3, bỏ ます rồi thêm て.",
      alternatives: [
        "Nhóm 1: き → いて; ぎ → いで.",
        "Nhóm 1: み、び、に → んで.",
        "Nhóm 1: り、い、ち → って.",
        "Nhóm 1: し → して.",
        "Nhóm 2: bỏ ます + て.",
        "Nhóm 3: します → して; 来ます → 来て.",
        "Trường hợp đặc biệt: 行きます → 行って."
      ],
      examples: [
        {
          japanese: "書きます → 書いて",
          vietnamese: "Viết."
        },
        {
          japanese: "急ぎます → 急いで",
          vietnamese: "Vội vàng."
        },
        {
          japanese: "待ちます → 待って",
          vietnamese: "Đợi."
        },
        {
          japanese: "消します → 消して",
          vietnamese: "Tắt."
        },
        {
          japanese: "食べます → 食べて",
          vietnamese: "Ăn."
        },
        {
          japanese: "勉強します → 勉強して",
          vietnamese: "Học bài."
        },
        {
          japanese: "行きます → 行って",
          vietnamese: "Đi."
        }
      ],
      notes:
        "Chú ý 行きます là trường hợp đặc biệt: 行って, không phải 行いて."
    },
    {
      number: 3,
      pattern: "Động từ thể て + ください",
      usage:
        "Dùng để yêu cầu, nhờ vả hoặc khuyên người khác làm một việc gì đó. Khi thêm すみません ở đầu câu, lời yêu cầu thường trở nên lịch sự và nhẹ nhàng hơn.",
      examples: [
        {
          japanese: "本を読んでください。",
          vietnamese: "Hãy đọc sách."
        },
        {
          japanese: "ご飯を食べてください。",
          vietnamese: "Hãy ăn cơm."
        },
        {
          japanese: "すみません。電気を消してください。",
          vietnamese: "Xin lỗi, hãy tắt điện giúp tôi."
        },
        {
          japanese: "ここに名前を書いてください。",
          vietnamese: "Xin hãy viết tên vào đây."
        }
      ]
    },
    {
      number: 4,
      pattern: "Động từ thể て + います",
      usage:
        "Dùng để diễn tả một hành động đang diễn ra hoặc một hiện tượng đang xảy ra tại thời điểm nói. Cấu trúc: động từ thể て + います.",
      examples: [
        {
          japanese: "ミラーさんは本を読んでいます。",
          vietnamese: "Anh Miller đang đọc sách."
        },
        {
          japanese: "山田さんはベトナム語を勉強しています。",
          vietnamese: "Anh Yamada đang học tiếng Việt."
        },
        {
          japanese: "私たちはサッカーをしています。",
          vietnamese: "Chúng tôi đang chơi bóng đá."
        },
        {
          japanese: "雨が降っています。",
          vietnamese: "Trời đang mưa."
        }
      ]
    },
    {
      number: 5,
      pattern: "Động từ thể ます + ましょうか",
      usage:
        "Dùng khi người nói chủ động đề nghị làm một việc gì đó để giúp đỡ người nghe. Có thể dịch là 'Để tôi ... nhé?' hoặc 'Tôi làm ... giúp bạn nhé?'.",
      examples: [
        {
          japanese: "荷物を持ちましょうか。",
          vietnamese: "Để tôi mang hành lý giúp bạn nhé?"
        },
        {
          japanese: "傘を貸しましょうか。",
          vietnamese: "Để tôi cho bạn mượn ô nhé?"
        },
        {
          japanese: "すみません。お願いします。",
          vietnamese: "Vâng, nhờ anh/chị giúp."
        },
        {
          japanese: "いいえ、けっこうです。",
          vietnamese: "Không, không cần đâu."
        }
      ]
    }
  ],

  exercises: [
    {
      id: "l14-e01",
      prompt: "Hãy bật điều hòa.",
      answers: ["エアコンをつけてください。"],
      hiraganaAnswers: ["エアコンをつけてください。"],
      grammar: "Động từ thể て + ください",
      explanation: "つけます thuộc nhóm 2. Bỏ ます, thêm て thành つけて."
    },
    {
      id: "l14-e02",
      prompt: "Hãy tắt điện.",
      answers: ["電気を消してください。"],
      hiraganaAnswers: ["でんきをけしてください。"],
      grammar: "Động từ thể て + ください",
      explanation: "消します → 消して. Động từ nhóm 1 có âm し chuyển thành して."
    },
    {
      id: "l14-e03",
      prompt: "Hãy mở cửa sổ.",
      answers: ["窓を開けてください。"],
      hiraganaAnswers: ["まどをあけてください。"],
      grammar: "Động từ thể て + ください",
      explanation: "開けます thuộc nhóm 2: 開けます → 開けて."
    },
    {
      id: "l14-e04",
      prompt: "Hãy đóng cửa.",
      answers: ["ドアを閉めてください。"],
      hiraganaAnswers: ["ドアをしめてください。"],
      grammar: "Động từ thể て + ください",
      explanation: "閉めます thuộc nhóm 2: 閉めます → 閉めて."
    },
    {
      id: "l14-e05",
      prompt: "Xin hãy đợi một chút.",
      answers: ["ちょっと待ってください。", "少し待ってください。"],
      hiraganaAnswers: ["ちょっとまってください。", "すこしまってください。"],
      grammar: "Động từ thể て + ください",
      explanation: "待ちます thuộc nhóm 1. Âm ち chuyển thành って: 待って."
    },
    {
      id: "l14-e06",
      prompt: "Hãy rẽ phải.",
      answers: ["右へ曲がってください。", "右に曲がってください。"],
      hiraganaAnswers: ["みぎへまがってください。", "みぎにまがってください。"],
      grammar: "Động từ thể て + ください",
      explanation: "曲がります thuộc nhóm 1. Âm り chuyển thành って: 曲がって."
    },
    {
      id: "l14-e07",
      prompt: "Hãy giúp tôi.",
      answers: ["手伝ってください。"],
      hiraganaAnswers: ["てつだってください。"],
      grammar: "Động từ thể て + ください",
      explanation: "手伝います thuộc nhóm 1. Âm い chuyển thành って: 手伝って."
    },
    {
      id: "l14-e08",
      prompt: "Hãy gọi taxi.",
      answers: ["タクシーを呼んでください。"],
      hiraganaAnswers: ["タクシーをよんでください。"],
      grammar: "Động từ thể て + ください",
      explanation: "呼びます thuộc nhóm 1. Âm び chuyển thành んで: 呼んで."
    },
    {
      id: "l14-e09",
      prompt: "Hãy nói chậm.",
      answers: ["ゆっくり話してください。"],
      hiraganaAnswers: ["ゆっくりはなしてください。"],
      grammar: "Động từ thể て + ください",
      explanation: "話します thuộc nhóm 1. Âm し chuyển thành して: 話して."
    },
    {
      id: "l14-e10",
      prompt: "Hãy cho tôi xem bản đồ.",
      answers: ["地図を見せてください。"],
      hiraganaAnswers: ["ちずをみせてください。"],
      grammar: "Động từ thể て + ください",
      explanation: "見せます thuộc nhóm 2: 見せます → 見せて."
    },
    {
      id: "l14-e11",
      prompt: "Anh ấy đang đọc sách.",
      answers: ["彼は本を読んでいます。"],
      hiraganaAnswers: ["かれはほんをよんでいます。"],
      grammar: "Động từ thể て + います",
      explanation: "読んでいます diễn tả hành động đọc sách đang diễn ra."
    },
    {
      id: "l14-e12",
      prompt: "Trời đang mưa.",
      answers: ["雨が降っています。"],
      hiraganaAnswers: ["あめがふっています。"],
      grammar: "Động từ thể て + います",
      explanation: "降ります → 降って. Thêm います thành 降っています."
    },
    {
      id: "l14-e13",
      prompt: "Để tôi mang hành lý giúp bạn nhé?",
      answers: ["荷物を持ちましょうか。"],
      hiraganaAnswers: ["にもつをもちましょうか。"],
      grammar: "Động từ thể ます + ましょうか",
      explanation: "持ちます kết hợp với ましょうか thành 持ちましょうか, dùng để đề nghị giúp đỡ."
    },
    {
      id: "l14-e14",
      prompt: "Để tôi cho bạn xem hộ chiếu nhé?",
      answers: ["パスポートを見せましょうか。"],
      hiraganaAnswers: ["パスポートをみせましょうか。"],
      grammar: "Động từ thể ます + ましょうか",
      explanation: "見せます kết hợp với ましょうか thành 見せましょうか."
    },
    {
      id: "l14-e15",
      prompt: "Hãy bắt đầu học tiếng Nhật.",
      answers: ["日本語の勉強を始めてください。"],
      hiraganaAnswers: ["にほんごのべんきょうをはじめてください。"],
      grammar: "Động từ thể て + ください",
      explanation: "始めます thuộc nhóm 2: 始めます → 始めて."
    }
  ]
};
