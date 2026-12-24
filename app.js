const lessons = window.MinnaData.lessons;

const view = document.querySelector("#view");
const pageTitle = document.querySelector("#page-title");
const navLinks = [...document.querySelectorAll(".nav-link")];
const STORAGE_KEY = "minna-progress-v1";

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { completed: [] };
  } catch {
    return { completed: [] };
  }
}
let progress = loadProgress();
const completedCount = () => progress.completed.length;
const isUnlocked = id => id === 1 || progress.completed.includes(id - 1);

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}
function esc(value) {
  return String(value).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
}
function lessonCards(limit = 25) {
  return lessons.slice(0, limit).map(lesson => {
    const done = progress.completed.includes(lesson.id);
    const open = isUnlocked(lesson.id);
    return `<article class="lesson-card ${open ? "open" : "locked"}" ${open ? `data-lesson="${lesson.id}" tabindex="0" role="button"` : ""}>
      <span class="lesson-no">LESSON ${String(lesson.id).padStart(2,"0")}</span>
      <h3>${esc(lesson.title)}</h3><p>Minna no Nihongo I</p>
      <span class="lesson-state">${done ? "✓ Đã hoàn thành" : open ? "● Đã mở khóa · Xem bài" : "🔒 Hoàn thành bài trước"}</span>
    </article>`;
  }).join("");
}
function stats() {
  const count = completedCount(), pct = Math.round(count / 25 * 100);
  return `<section class="stats">
    <div class="stat"><div class="stat-label">TỔNG SỐ BÀI HỌC</div><div class="stat-value">25</div><div class="stat-note">Minna no Nihongo I</div></div>
    <div class="stat"><div class="stat-label">BÀI ĐÃ HOÀN THÀNH</div><div class="stat-value">${count}</div><div class="stat-note">Cứ tiến bộ từng bài một</div></div>
    <div class="stat"><div class="stat-label">TIẾN ĐỘ HỌC TẬP</div><div class="stat-value">${pct}%</div><div class="progress"><i style="width:${pct}%"></i></div></div>
  </section>`;
}
function home() {
  pageTitle.textContent = "Tổng quan";
  view.innerHTML = `<section class="hero"><div class="hero-copy"><div class="hero-kicker">日本語の世界へようこそ</div><h2>Bắt đầu hành trình<br>chinh phục tiếng Nhật.</h2><p>Học từ vựng, nắm ngữ pháp và luyện dịch từng ngày.</p><a class="btn btn-light" href="#lessons">Khám phá 25 bài học <span>→</span></a></div></section>
  ${stats()}
  ${dailyHomeWidget()}
  <section><div class="section-head"><div><div class="section-kicker">YOUR CURRICULUM</div><h2>Chương trình học</h2></div><a class="text-link" href="#lessons">Xem tất cả →</a></div><div class="lesson-grid">${lessonCards(8)}</div></section>`;
}
function lessonsPage() {
  pageTitle.textContent = "25 bài học";
  view.innerHTML = `<div class="section-head"><div><div class="section-kicker">MINNA NO NIHONGO I</div><h2>Lộ trình 25 bài</h2></div><span class="muted">${completedCount()}/25 hoàn thành</span></div><p class="page-intro">Các bài học được mở khóa lần lượt. Bạn cần hoàn thành kiểm tra từ vựng của bài hiện tại trước khi chuyển sang bài tiếp theo.</p>${stats()}<div class="lesson-grid">${lessonCards()}</div>`;
}
function lessonPage(id) {
  const lesson = lessons.find(x => x.id === id);
  const data = window.MinnaData[`lesson${String(id).padStart(2, "0")}`];

  if (!lesson || !isUnlocked(id)) {
    toast("Bạn cần hoàn thành bài trước để mở khóa bài này.");
    location.hash = "#lessons";
    return;
  }

  pageTitle.textContent = lesson.title;

  if (!data) {
    view.innerHTML = `
      <div class="panel">
        <h2>${esc(lesson.title)}</h2>
        <div class="notice">Bài học này chưa có dữ liệu.</div>
      </div>`;
    return;
  }

  const vocabulary = data.vocabulary || [];
  const grammar = data.grammar || [];
  const numbers = data.numbers || [];
  const ages = data.ages || [];
  const done = progress.completed.includes(id);

  const vocabularyHTML = vocabulary.length
    ? `<div class="panel">
        <div class="section-head">
          <div>
            <div class="section-kicker">VOCABULARY</div>
            <h2>Từ vựng (${vocabulary.length} từ)</h2>
          </div>
        </div>
        <div style="overflow-x:auto">
          <table style="width:100%;border-collapse:collapse;text-align:left">
            <thead>
              <tr>
                <th style="padding:10px">STT</th>
                <th style="padding:10px">Hiragana</th>
                <th style="padding:10px">Kanji</th>
                <th style="padding:10px">Nghĩa tiếng Việt</th>
              </tr>
            </thead>
            <tbody>
              ${vocabulary.map(item => `
                <tr style="border-top:1px solid var(--border, #ddd)">
                  <td style="padding:10px">${item.number}</td>
                  <td style="padding:10px;font-size:1.05em">${esc(item.hiragana)}</td>
                  <td style="padding:10px">${esc(item.kanji || "—")}</td>
                  <td style="padding:10px">${esc(item.meaning)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>`
    : `<div class="panel"><h2>Từ vựng</h2><p>Chưa có từ vựng.</p></div>`;

  const grammarHTML = grammar.length
    ? `<div class="panel">
        <div class="section-head">
          <div>
            <div class="section-kicker">GRAMMAR</div>
            <h2>Ngữ pháp (${grammar.length} nhóm)</h2>
          </div>
        </div>
        ${grammar.map(item => `
          <details style="padding:14px 0;border-top:1px solid var(--border, #ddd)">
            <summary style="cursor:pointer;font-weight:700">
              ${item.number}. ${esc(item.pattern)}
            </summary>
            <p>${esc(item.usage)}</p>
            ${(item.alternatives || []).map(alt =>
              `<p><b>Cách viết khác:</b> ${esc(alt)}</p>`
            ).join("")}
            ${(item.examples || []).map(example => `
              <div style="padding:10px;margin:8px 0;border-left:3px solid var(--accent, #888)">
                <div style="font-size:1.1em;font-weight:600">${esc(example.japanese)}</div>
                <div>${esc(example.vietnamese)}</div>
              </div>
            `).join("")}
            ${item.notes ? `<p><b>Ghi chú:</b> ${esc(item.notes)}</p>` : ""}
          </details>
        `).join("")}
      </div>`
    : `<div class="panel"><h2>Ngữ pháp</h2><p>Chưa có ngữ pháp.</p></div>`;

  const numbersHTML = numbers.length
    ? `<div class="panel">
        <div class="section-kicker">NUMBERS</div>
        <h2>Số đếm</h2>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:10px">
          ${numbers.map(item => `
            <div style="padding:12px;border:1px solid var(--border, #ddd);border-radius:10px">
              <div style="font-size:1.2em;font-weight:700">${esc(item.hiragana)}</div>
              <div>${item.value}</div>
            </div>
          `).join("")}
        </div>
      </div>`
    : "";

  const agesHTML = ages.length
    ? `<div class="panel">
        <div class="section-kicker">AGE EXPRESSIONS</div>
        <h2>Cách nói tuổi</h2>
        ${ages.map(item => `
          <div style="padding:10px 0;border-bottom:1px solid var(--border, #ddd)">
            <b>${esc(item.hiragana)}</b> — ${item.value} (${esc(item.meaning)})
          </div>
        `).join("")}
      </div>`
    : "";

  view.innerHTML = `
    <div class="panel">
      <div class="section-kicker">MINNA NO NIHONGO I / LESSON ${String(id).padStart(2, "0")}</div>
      <div class="detail-title">${esc(data.title || lesson.title)}</div>
      <div class="detail-jp">第${id}課</div>
      <p class="page-intro">
        Nội dung bài học được lấy từ tài liệu bạn cung cấp.
        Hãy học từ vựng trước, sau đó ôn tập các mẫu ngữ pháp.
      </p>
      <div class="feature-list">
        <div class="feature-tile">📖<b>${vocabulary.length} từ vựng</b><span>Danh sách từ và nghĩa</span></div>
        <div class="feature-tile">文<b>${grammar.length} nhóm ngữ pháp</b><span>Mẫu câu và ví dụ</span></div>
        <div class="feature-tile">数<b>${numbers.length} số đếm</b><span>Cách đọc số</span></div>
        <div class="feature-tile">✓<b>Kiểm tra</b><span>Chưa được triển khai</span></div>
      </div>
    </div>
    <div class="panel">
      <h3>Bắt đầu luyện tập</h3>
      <div class="toolbar">
        <a class="btn" href="#vocabulary/${id}">📖 Học từ vựng</a>
        <a class="btn" href="#quiz/${id}">✓ Kiểm tra từ vựng</a>
        <a class="btn btn-outline" href="#translation/${id}">✎ Luyện dịch câu</a>
      </div>
    </div>
    ${vocabularyHTML}
    ${grammarHTML}
    ${numbersHTML}
    ${agesHTML}
    <div class="panel">
      <h3>Tiến độ bài học</h3>
      <p class="page-intro">
        ${done
          ? "Bạn đã hoàn thành bài này."
          : "Bạn có thể học nội dung hiện có. Bài chỉ được hoàn thành sau khi có bài kiểm tra từ vựng đạt 100%."}
      </p>
      <button class="btn btn-outline" disabled>
        ${done ? "✓ Đã hoàn thành" : "Bài kiểm tra đang được xây dựng"}
      </button>
    </div>
  `;
}


let quizSession = null;
let translationLessonId = 1;

function getLessonData(id) {
  return window.MinnaData[`lesson${String(id).padStart(2, "0")}`];
}

function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function normalizeAnswer(value) {
  return String(value || "")
    .normalize("NFKC")
    .replace(/[\s　。、．.!！?？]/g, "")
    .toLowerCase();
}

function sectionPage(key, id = 1) {
  if (key === "quiz") return quizPage(Number(id) || 1);
  if (key === "translation") return translationPage(Number(id) || 1);
  if (key === "vocabulary") return vocabularyPage(Number(id) || 1);
  if (key === "grammar") return grammarPage(Number(id) || 1);
}

function lessonSelector(id, routeName) {
  return `<label style="display:flex;align-items:center;gap:10px;margin:12px 0">
    <span>Chọn bài:</span>
    <select data-lesson-select="${routeName}" style="padding:9px;border:1px solid var(--line);border-radius:8px;background:var(--surface,#fff);color:var(--ink)">
      ${lessons.map(item => `<option value="${item.id}" ${item.id === id ? "selected" : ""}>${esc(item.title)}</option>`).join("")}
    </select>
  </label>`;
}

function vocabularyPage(id = 1) {
  const data = getLessonData(id);
  if (!data) {
    pageTitle.textContent = "Từ vựng";
    view.innerHTML = `<div class="empty"><h3>Chưa có dữ liệu bài này</h3><p>Hiện tại mới có dữ liệu từ vựng Bài 1.</p></div>`;
    return;
  }

  pageTitle.textContent = "Học từ vựng";
  trackDaily("vocab_sessions");
  view.innerHTML = `
    <div class="section-head"><div><div class="section-kicker">VOCABULARY</div><h2>Học từ vựng theo bài</h2></div></div>
    ${lessonSelector(id, "vocabulary")}
    <div class="panel">
      <p class="page-intro">${esc(data.title)} · ${data.vocabulary.length} từ vựng</p>
      <div id="vocab-study" style="text-align:center;padding:25px 10px">
        <div id="vocab-count" class="muted">Từ 1 / ${data.vocabulary.length}</div>
        <div id="vocab-japanese" style="font-size:32px;font-weight:700;margin:25px 0 10px"></div>
        <div id="vocab-kanji" style="font-size:18px;color:var(--muted);margin-bottom:15px"></div>
        <div id="vocab-meaning" class="hidden" style="font-size:20px;color:var(--red);font-weight:700;margin:15px"></div>
        <button class="btn" data-action="vocab-reveal">Hiện nghĩa</button>
        <div style="display:flex;justify-content:center;gap:10px;margin-top:25px">
          <button class="btn btn-outline" data-action="vocab-prev">← Từ trước</button>
          <button class="btn btn-outline" data-action="vocab-next">Từ tiếp theo →</button>
        </div>
      </div>
    </div>
    <div class="panel">
      <h3>Danh sách từ vựng</h3>
      <div style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse">
          <thead><tr><th style="padding:9px;text-align:left">STT</th><th style="padding:9px;text-align:left">Hiragana</th><th style="padding:9px;text-align:left">Kanji</th><th style="padding:9px;text-align:left">Nghĩa</th></tr></thead>
          <tbody>${data.vocabulary.map(v => `<tr style="border-top:1px solid var(--line)"><td style="padding:9px">${v.number}</td><td style="padding:9px">${esc(v.hiragana)}</td><td style="padding:9px">${esc(v.kanji || "—")}</td><td style="padding:9px">${esc(v.meaning)}</td></tr>`).join("")}</tbody>
        </table>
      </div>
    </div>`;

  let index = 0;
  let revealed = false;
  const render = () => {
    const item = data.vocabulary[index];
    document.querySelector("#vocab-count").textContent = `Từ ${index + 1} / ${data.vocabulary.length}`;
    document.querySelector("#vocab-japanese").textContent = item.hiragana;
    document.querySelector("#vocab-kanji").textContent = item.kanji || "";
    const meaning = document.querySelector("#vocab-meaning");
    meaning.textContent = item.meaning;
    meaning.classList.toggle("hidden", !revealed);
    document.querySelector('[data-action="vocab-reveal"]').textContent = revealed ? "Ẩn nghĩa" : "Hiện nghĩa";
  };
  render();

  const study = document.querySelector("#vocab-study");
  study.addEventListener("click", e => {
    const action = e.target.closest("[data-action]")?.dataset.action;
    if (action === "vocab-prev") index = (index - 1 + data.vocabulary.length) % data.vocabulary.length;
    else if (action === "vocab-next") index = (index + 1) % data.vocabulary.length;
    else if (action === "vocab-reveal") { revealed = !revealed; if (revealed) trackDaily("vocab_reveals"); }
    else return;
    if (action !== "vocab-reveal") revealed = false;
    render();
  });
}

function grammarPage(id = 1) {
  const data = getLessonData(id);
  pageTitle.textContent = "Ngữ pháp";
  trackDaily("grammar_sessions");
  if (!data) {
    view.innerHTML = `<div class="empty"><h3>Chưa có dữ liệu ngữ pháp</h3><p>Hiện tại mới có dữ liệu Bài 1.</p></div>`;
    return;
  }
  view.innerHTML = `
    <div class="section-head"><div><div class="section-kicker">GRAMMAR</div><h2>Ngữ pháp theo bài</h2></div></div>
    ${lessonSelector(id, "grammar")}
    ${data.grammar.map(item => `<div class="panel">
      <h3>${item.number}. ${esc(item.pattern)}</h3>
      <p>${esc(item.usage)}</p>
      ${(item.examples || []).map(ex => `<div class="notice" style="margin:10px 0"><b>${esc(ex.japanese)}</b><br>${esc(ex.vietnamese)}</div>`).join("")}
      ${item.notes ? `<p class="muted">${esc(item.notes)}</p>` : ""}
    </div>`).join("")}`;
}

function quizPage(id = 1) {
  const data = getLessonData(id);
  pageTitle.textContent = "Kiểm tra từ vựng";

  if (!data || !data.vocabulary?.length) {
    view.innerHTML = `<div class="empty"><h3>Chưa có dữ liệu kiểm tra</h3><p>Hiện tại mới có dữ liệu Bài 1.</p></div>`;
    return;
  }

  const completed = progress.completed.includes(id);

  view.innerHTML = `
    <div class="section-head">
      <div>
        <div class="section-kicker">VOCABULARY QUIZ</div>
        <h2>Kiểm tra từ vựng · ${esc(data.title)}</h2>
      </div>
    </div>
    ${lessonSelector(id, "quiz")}
    <div class="notice">
      Bài kiểm tra gồm ${data.vocabulary.length} câu.
      Mỗi câu hiển thị nghĩa tiếng Việt, bạn phải tự viết từ tiếng Nhật.
      Cần đạt 100% mới mở khóa bài tiếp theo.
    </div>
    ${completed ? `<div class="notice" style="margin-top:12px">✓ Bạn đã hoàn thành bài này. Bạn vẫn có thể kiểm tra lại để ôn tập.</div>` : ""}
    <div id="quiz-area" class="panel" style="margin-top:16px;text-align:center">
      <h3>Viết từ tiếng Nhật tương ứng</h3>
      <p class="page-intro">
        Hãy nhớ từ vựng và nhập bằng Hiragana hoặc Kanji.
        Đáp án chỉ xuất hiện sau khi bạn nộp câu trả lời.
      </p>
      <button class="btn" data-action="quiz-start" data-lesson="${id}">
        Bắt đầu kiểm tra
      </button>
    </div>`;
}

function startQuiz(id) {
  const data = getLessonData(id);
  if (!data || !data.vocabulary?.length) return;

  quizSession = {
    id,
    questions: shuffle([...data.vocabulary]),
    index: 0,
    score: 0,
    answers: []
  };

  renderQuizQuestion();
}

function renderQuizQuestion() {
  if (!quizSession) return;

  const q = quizSession.questions[quizSession.index];
  const total = quizSession.questions.length;
  const area = document.querySelector("#quiz-area");

  area.innerHTML = `
    <div class="muted">Câu ${quizSession.index + 1} / ${total}</div>
    <div class="progress" style="margin:12px 0 25px">
      <i style="width:${quizSession.index / total * 100}%"></i>
    </div>

    <div class="section-kicker">HÃY VIẾT TỪ TIẾNG NHẬT</div>
    <div class="quiz-meaning">${esc(q.meaning)}</div>

    <form id="vocab-quiz-form" autocomplete="off">
      <label for="vocab-quiz-answer">Từ tiếng Nhật của nghĩa trên là gì?</label>
      <input
        id="vocab-quiz-answer"
        name="answer"
        type="text"
        lang="ja"
        autocomplete="off"
        autocapitalize="off"
        spellcheck="false"
        required
        placeholder="Nhập bằng Hiragana hoặc Kanji..."
      >
      <button class="btn" type="submit">Nộp câu trả lời</button>
    </form>

    <div id="quiz-feedback" style="margin-top:18px"></div>`;

  const input = document.querySelector("#vocab-quiz-answer");
  if (input) input.focus();
}

function checkQuizAnswer() {
  if (!quizSession) return;

  const q = quizSession.questions[quizSession.index];
  const input = document.querySelector("#vocab-quiz-answer");
  const answer = input.value.trim();

  const accepted = [q.hiragana, q.kanji]
    .filter(Boolean)
    .map(normalizeAnswer);

  const correct = accepted.includes(normalizeAnswer(answer));

  trackDaily("quiz_answered");
  if (correct) { quizSession.score++; trackDaily("quiz_correct"); }

  quizSession.answers.push({
    answer,
    correct,
    expected: [q.hiragana, q.kanji].filter(Boolean),
    item: q
  });

  input.disabled = true;
  document.querySelector('#vocab-quiz-form button[type="submit"]').disabled = true;

  document.querySelector("#quiz-feedback").innerHTML = `
    <div class="notice ${correct ? "quiz-correct" : "quiz-wrong"}">
      <h3>${correct ? "✓ Chính xác!" : "✗ Chưa chính xác"}</h3>
      <p><b>Đáp án Hiragana:</b> ${esc(q.hiragana || "—")}</p>
      ${q.kanji ? `<p><b>Đáp án Kanji:</b> ${esc(q.kanji)}</p>` : ""}
      <p><b>Nghĩa:</b> ${esc(q.meaning)}</p>
    </div>
    <button class="btn" data-action="quiz-next" style="margin-top:14px">
      ${quizSession.index + 1 === quizSession.questions.length
        ? "Xem kết quả"
        : "Câu tiếp theo →"}
    </button>`;
}

function finishQuiz() {
  if (!quizSession) return;

  const total = quizSession.questions.length;
  const score = quizSession.score;
  const perfect = score === total;
  const lessonId = quizSession.id;
  const answers = [...quizSession.answers];

  if (perfect && !progress.completed.includes(lessonId)) {
    trackDaily("lessons_completed");
    progress.completed.push(lessonId);
    progress.completed.sort((a, b) => a - b);
    saveProgress();
  }

  const next = lessonId + 1;
  const unlocked = perfect && next <= 25;

  document.querySelector("#quiz-area").innerHTML = `
    <div style="font-size:38px;margin:10px">${perfect ? "🎉" : "📚"}</div>
    <h2>Kết quả kiểm tra</h2>
    <div class="quiz-score">${score}/${total}</div>
    <h3>${Math.round(score / total * 100)}%</h3>
    <p>
      ${perfect
        ? "Xuất sắc! Bạn đã viết đúng toàn bộ từ vựng."
        : "Bạn chưa đạt 100%. Hãy ôn lại những từ viết sai và thử lại."}
    </p>

    ${perfect
      ? `<div class="notice">✓ Đã hoàn thành ${esc(getLessonData(lessonId).title)}.${unlocked ? ` Bài ${next} đã được mở khóa.` : " Bạn đã hoàn thành bài cuối cùng."}</div>`
      : `<div class="notice">Bạn cần đạt ${total}/${total} câu đúng để mở khóa bài tiếp theo.</div>`}

    <button class="btn" data-action="quiz-retry" data-lesson="${lessonId}" style="margin:8px">
      Làm lại bài kiểm tra
    </button>
    <a class="btn btn-outline" href="#lesson/${lessonId}" style="margin:8px">
      Quay lại bài học
    </a>
    ${unlocked ? `<a class="btn btn-outline" href="#lesson/${next}" style="margin:8px">Học Bài ${next} →</a>` : ""}

    <div style="text-align:left;margin-top:20px">
      <h3>Các từ cần ôn lại</h3>
      ${answers.filter(a => !a.correct).map(a => `
        <div class="notice" style="margin:8px 0">
          <b>${esc(a.item.meaning)}</b><br>
          Bạn viết: ${esc(a.answer || "(để trống)")}<br>
          Hiragana: ${esc(a.item.hiragana || "—")}<br>
          ${a.item.kanji ? `Kanji: ${esc(a.item.kanji)}` : ""}
        </div>
      `).join("") || "<p>Không có từ nào sai. Rất tốt!</p>"}
    </div>`;

  quizSession = null;
}

function translationPage(id = 1) {
  const data = getLessonData(id);
  pageTitle.textContent = "Luyện dịch câu";
  if (!data || !data.exercises?.length) {
    view.innerHTML = `<div class="empty"><h3>Chưa có bài tập dịch</h3><p>Hiện tại mới có bài tập dịch dựa trên ví dụ Bài 1.</p></div>`;
    return;
  }

  translationLessonId = id;
  view.innerHTML = `
    <div class="section-head"><div><div class="section-kicker">TRANSLATION PRACTICE</div><h2>Dịch tiếng Việt sang tiếng Nhật</h2></div></div>
    ${lessonSelector(id, "translation")}
    <p class="page-intro">Đọc câu tiếng Việt, tự viết câu tiếng Nhật. Sau đó kiểm tra đáp án tham khảo và giải thích ngữ pháp.</p>
    <div class="notice">Các câu hiện tại được chuyển từ ví dụ ngữ pháp trong tài liệu Bài 1. Hệ thống so sánh với đáp án tham khảo; cách diễn đạt khác có thể cần được bổ sung vào danh sách đáp án.</div>
    <div id="translation-area" class="panel" style="margin-top:16px"></div>`;
  renderTranslation(0);
}

function renderTranslation(index) {
  const data = getLessonData(translationLessonId);
  const exercise = data.exercises[index];
  const area = document.querySelector("#translation-area");
  area.innerHTML = `
    <div class="muted">Câu ${index + 1} / ${data.exercises.length}</div>
    <div class="progress" style="margin:10px 0 20px"><i style="width:${(index + 1) / data.exercises.length * 100}%"></i></div>
    <div class="section-kicker">HÃY DỊCH SANG TIẾNG NHẬT</div>
    <h2 style="line-height:1.7">${esc(exercise.prompt)}</h2>
    <form id="translation-form">
      <label for="translation-answer">Câu trả lời của bạn</label>
      <textarea id="translation-answer" rows="3" required placeholder="Nhập câu tiếng Nhật tại đây..." style="width:100%;margin:10px 0;padding:12px;border:1px solid var(--line);border-radius:9px;background:var(--surface,#fff);color:var(--ink)"></textarea>
      <button class="btn" type="submit">Kiểm tra đáp án</button>
    </form>
    <div id="translation-feedback" style="margin-top:15px"></div>`;
  area.dataset.exerciseIndex = index;
}

function checkTranslation() {
  const data = getLessonData(translationLessonId);
  const area = document.querySelector("#translation-area");
  const index = Number(area.dataset.exerciseIndex);
  const exercise = data.exercises[index];
  const input = document.querySelector("#translation-answer");
  const answer = input.value.trim();

  if (!answer) {
    input.focus();
    return;
  }

  const correct = exercise.answers.some(
    item => normalizeAnswer(item) === normalizeAnswer(answer)
  );

  const feedback = document.querySelector("#translation-feedback");
  const form = document.querySelector("#translation-form");
  const submitButton = form.querySelector('button[type="submit"]');

  if (correct) {
    trackDaily("translation_correct");
    input.disabled = true;
    submitButton.disabled = true;

    feedback.innerHTML = `
      <div class="notice quiz-correct">
        <h3>✓ Chính xác!</h3>
        <p>Bạn đã dịch đúng câu này.</p>
      </div>
      <button class="btn" data-action="translation-next" style="margin-top:12px">
        ${index + 1 === data.exercises.length
          ? "Hoàn thành luyện tập"
          : "Câu tiếp theo →"}
      </button>`;
  } else {
    feedback.innerHTML = `
      <div class="notice quiz-wrong">
        <h3>✗ Chưa chính xác!</h3>
        <p>Hãy xem lại lý thuyết bên dưới và thử viết lại câu.</p>
      </div>
      <div class="panel" style="margin-top:12px;text-align:left">
        <h3>📖 Lý thuyết cần ôn tập</h3>
        <p><b>Mẫu ngữ pháp:</b> ${esc(exercise.grammar || "Ôn lại ngữ pháp của bài học.")}</p>
        <p>${esc(exercise.explanation || "Hãy xem lại phần ngữ pháp và ví dụ của bài học.")}</p>
      </div>
      <button class="btn" data-action="translation-retry" style="margin-top:12px">
        Thử viết lại
      </button>`;

    input.disabled = true;
    submitButton.disabled = true;
  }
}


// ===== DAILY MISSIONS =====
const DAILY_KEY = "minna-daily-missions-v1";

function localDateKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
}

function loadDaily() {
  try {
    const saved = JSON.parse(localStorage.getItem(DAILY_KEY));
    if (saved && saved.date === localDateKey()) return saved;
  } catch {}
  return {
    date: localDateKey(),
    events: {
      vocab_sessions: 0, vocab_reveals: 0, grammar_sessions: 0,
      quiz_answered: 0, quiz_correct: 0, translation_correct: 0,
      lessons_completed: 0
    },
    claimed: []
  };
}

let daily = loadDaily();

const dailyGroups = [
  ["Từ vựng", "vocab_sessions", [1,2,3,4,5], "Mở phần học từ vựng"],
  ["Khám phá từ mới", "vocab_reveals", [1,3,5,10,15], "Hiện nghĩa từ vựng"],
  ["Ngữ pháp", "grammar_sessions", [1,2,3,4,5], "Mở phần ngữ pháp"],
  ["Kiểm tra", "quiz_answered", [1,5,10,20,30], "Trả lời câu hỏi từ vựng"],
  ["Trả lời chính xác", "quiz_correct", [1,3,5,10,20], "Trả lời đúng câu hỏi từ vựng"],
  ["Luyện dịch", "translation_correct", [1,2,3,5,8], "Dịch đúng câu tiếng Nhật"]
];

const dailyMissions = dailyGroups.flatMap(([group, key, levels, action]) =>
  levels.map((target, i) => ({
    id: `${key}-${target}`,
    group,
    key,
    target,
    xp: 5 + i * 5,
    title: [
      `${action} ${target} lần`,
      `${action} ${target} lần`,
      `Thử thách ${action.toLowerCase()} ${target} lần`,
      `Nỗ lực ${action.toLowerCase()} ${target} lần`,
      `Chinh phục ${action.toLowerCase()} ${target} lần`
    ][i]
  }))
);

dailyMissions.push(
  {id:"lesson-1",group:"Chinh phục",key:"lessons_completed",target:1,xp:50,title:"Hoàn thành một bài học"},
  {id:"lesson-2",group:"Chinh phục",key:"lessons_completed",target:2,xp:80,title:"Hoàn thành hai bài học"},
  {id:"lesson-3",group:"Chinh phục",key:"lessons_completed",target:3,xp:100,title:"Hoàn thành ba bài học"},
  {id:"quiz-master",group:"Thử thách",key:"quiz_correct",target:25,xp:100,title:"Đạt 25 câu từ vựng đúng"},
  {id:"translation-master",group:"Thử thách",key:"translation_correct",target:10,xp:100,title:"Dịch đúng 10 câu tiếng Nhật"},
  {id:"daily-legend",group:"Thử thách",key:"quiz_answered",target:40,xp:150,title:"Trả lời 40 câu hỏi trong ngày"}
);

function saveDaily() {
  localStorage.setItem(DAILY_KEY, JSON.stringify(daily));
}

function trackDaily(event, amount = 1) {
  if (daily.date !== localDateKey()) daily = loadDaily();
  daily.events[event] = (daily.events[event] || 0) + amount;

  for (const mission of dailyMissions) {
    if (daily.events[mission.key] >= mission.target &&
        !daily.claimed.includes(mission.id)) {
      daily.claimed.push(mission.id);
      toast(`🎉 Hoàn thành nhiệm vụ: ${mission.title} (+${mission.xp} XP)`);
    }
  }
  saveDaily();
  updateDailySummary();
}

function dailyXP() {
  return dailyMissions
    .filter(m => daily.claimed.includes(m.id))
    .reduce((sum, m) => sum + m.xp, 0);
}

function dailyHomeWidget() {
  const done = daily.claimed.length;
  return `
    <section class="daily-dashboard">
      <div class="section-head">
        <div><div class="section-kicker">DAILY CHALLENGE</div><h2>🎯 Nhiệm vụ hằng ngày</h2></div>
        <a class="text-link" href="#daily">Xem tất cả →</a>
      </div>
      <div class="daily-summary">
        <div><strong>${done}/${dailyMissions.length}</strong><span>Nhiệm vụ hoàn thành</span></div>
        <div><strong>${dailyXP()} XP</strong><span>Điểm kinh nghiệm hôm nay</span></div>
      </div>
      <div class="progress"><i style="width:${done/dailyMissions.length*100}%"></i></div>
      <a class="btn" href="#daily">Khám phá nhiệm vụ hôm nay →</a>
    </section>`;
}

function dailyPage() {
  pageTitle.textContent = "Nhiệm vụ hằng ngày";
  const groups = [...new Set(dailyMissions.map(m => m.group))];
  view.innerHTML = `
    <section class="daily-hero">
      <div class="section-kicker">DAILY CHALLENGE</div>
      <h2>🎯 Chinh phục mục tiêu hôm nay!</h2>
      <p>Hoàn thành nhiệm vụ để tích lũy kinh nghiệm và duy trì thói quen học tiếng Nhật.</p>
      <div class="daily-summary">
        <div><strong id="daily-done">${daily.claimed.length}/${dailyMissions.length}</strong><span>Nhiệm vụ hoàn thành</span></div>
        <div><strong id="daily-xp">${dailyXP()} XP</strong><span>Kinh nghiệm nhận được</span></div>
      </div>
      <div class="progress"><i id="daily-progress" style="width:${daily.claimed.length/dailyMissions.length*100}%"></i></div>
    </section>
    ${groups.map(group => `
      <section class="daily-group">
        <h2>${esc(group)}</h2>
        <div class="daily-mission-grid">
          ${dailyMissions.filter(m => m.group === group).map(m => {
            const current = daily.events[m.key] || 0;
            const done = daily.claimed.includes(m.id);
            return `<article class="mission-card ${done ? "mission-done" : ""}"
              data-action="daily-go"
              data-mission-key="${m.key}"
              tabindex="0"
              role="button"
              aria-label="Đi đến nhiệm vụ: ${esc(m.title)}">
              <div class="mission-top"><span>${done ? "✓ Hoàn thành" : "☆ Đang thực hiện"}</span><b>+${m.xp} XP</b></div>
              <h3>${esc(m.title)}</h3>
              <div class="mission-progress"><i style="width:${Math.min(100,current/m.target*100)}%"></i></div>
              <p>${Math.min(current,m.target)} / ${m.target}</p>
            </article>`;
          }).join("")}
        </div>
      </section>`).join("")}
    <p class="page-intro">Nhiệm vụ tự làm mới theo ngày. Tiến độ học bài và mở khóa bài học không bị ảnh hưởng.</p>`;
}

function updateDailySummary() {
  const done = daily.claimed.length;
  const doneEl = document.querySelector("#daily-done");
  const xpEl = document.querySelector("#daily-xp");
  const bar = document.querySelector("#daily-progress");
  if (doneEl) doneEl.textContent = `${done}/${dailyMissions.length}`;
  if (xpEl) xpEl.textContent = `${dailyXP()} XP`;
  if (bar) bar.style.width = `${done/dailyMissions.length*100}%`;
}

function toast(message) {
  const el = document.createElement("div");
  el.className = "toast"; el.textContent = message; document.body.append(el);
  setTimeout(() => el.remove(), 2600);
}
function route() {
  const raw = location.hash.replace("#","") || "home";
  const [key, id] = raw.split("/");
  navLinks.forEach(a => a.classList.toggle("active", a.dataset.route === key || (key === "lesson" && a.dataset.route === "lessons")));
  document.querySelector("#sidebar").classList.remove("show");
  if (key === "home") home();
  else if (key === "lessons") lessonsPage();
  else if (key === "daily") dailyPage();
  else if (key === "lesson") lessonPage(Number(id));
  else if (["vocabulary","grammar","quiz","translation"].includes(key)) sectionPage(key, Number(id) || 1);
  else { location.hash = "#home"; }
}

view.addEventListener("change", e => {
  const select = e.target.closest("[data-lesson-select]");
  if (select) location.hash = `#${select.dataset.lessonSelect}/${select.value}`;
});

view.addEventListener("submit", e => {
  if (e.target.id === "translation-form") {
    e.preventDefault();
    checkTranslation();
  } else if (e.target.id === "vocab-quiz-form") {
    e.preventDefault();
    checkQuizAnswer();
  }
});

view.addEventListener("click", e => {
  const button = e.target.closest("[data-action]");
  if (!button) return;
  const action = button.dataset.action;

  if (action === "daily-go") {
    const key = button.dataset.missionKey;

    if (key === "vocab_sessions" || key === "vocab_reveals") {
      location.hash = "#vocabulary/1";
    } else if (key === "grammar_sessions") {
      location.hash = "#grammar/1";
    } else if (key === "quiz_answered" || key === "quiz_correct") {
      location.hash = "#quiz/1";
    } else if (key === "translation_correct") {
      location.hash = "#translation/1";
    } else if (key === "lessons_completed") {
      const nextLesson = lessons.find(
        lesson => isUnlocked(lesson.id) && !progress.completed.includes(lesson.id)
      );
      location.hash = nextLesson ? `#lesson/${nextLesson.id}` : "#lessons";
    }
  } else if (action === "quiz-start" || action === "quiz-retry") {
    startQuiz(Number(button.dataset.lesson));
  } else if (action === "quiz-answer" && quizSession) {
    answerQuiz(Number(button.dataset.index));
  } else if (action === "quiz-next" && quizSession) {
    quizSession.index++;
    if (quizSession.index >= quizSession.questions.length) finishQuiz();
    else renderQuizQuestion();
  } else if (action === "translation-next") {
    const data = getLessonData(translationLessonId);
    const index = Number(document.querySelector("#translation-area").dataset.exerciseIndex);
    if (index + 1 < data.exercises.length) renderTranslation(index + 1);
    else {
      document.querySelector("#translation-area").innerHTML = `
        <h2>Đã hoàn thành phần luyện dịch!</h2>
        <p>Bạn đã đi hết ${data.exercises.length} câu của ${esc(data.title)}.</p>
        <button class="btn" data-action="translation-restart">Luyện lại từ đầu</button>`;
    }
  } else if (action === "translation-retry") {
    const input = document.querySelector("#translation-answer");
    const submitButton = document.querySelector('#translation-form button[type="submit"]');
    const feedback = document.querySelector("#translation-feedback");

    input.value = "";
    input.disabled = false;
    submitButton.disabled = false;
    feedback.innerHTML = "";
    input.focus();
  } else if (action === "translation-restart") {
    renderTranslation(0);
  }
});

view.addEventListener("click", e => {
  // Không xử lý nút chức năng như một thẻ bài học.
  if (e.target.closest("[data-action]")) return;

  const card = e.target.closest("[data-lesson]");
  if (card) location.hash = `#lesson/${card.dataset.lesson}`;
});
view.addEventListener("keydown", e => {
  const card = e.target.closest("[data-lesson]");
  if (card && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); location.hash = `#lesson/${card.dataset.lesson}`; }
});
document.querySelector("#mobile-menu").addEventListener("click", () => document.querySelector("#sidebar").classList.toggle("show"));
window.addEventListener("hashchange", route);

// Theme: lưu lựa chọn sáng/tối trên thiết bị
const THEME_KEY = "minna-theme-v1";
const themeButton = document.querySelector("#theme-toggle");
const themeMeta = document.querySelector('meta[name="theme-color"]');

function applyTheme(theme) {
  const isDark = theme === "dark";

  document.documentElement.dataset.theme = isDark ? "dark" : "light";

  if (themeButton) {
    themeButton.textContent = isDark ? "☀️" : "🌙";
    themeButton.setAttribute(
      "aria-label",
      isDark ? "Chuyển sang chế độ sáng" : "Chuyển sang chế độ tối"
    );
    themeButton.title = isDark
      ? "Chuyển sang chế độ sáng"
      : "Chuyển sang chế độ tối";
  }

  if (themeMeta) {
    themeMeta.content = isDark ? "#171918" : "#f7f5f1";
  }
}

let savedTheme = "light";

try {
  savedTheme = localStorage.getItem(THEME_KEY) || "light";
} catch (error) {
  console.warn("Không thể đọc tùy chọn giao diện:", error);
}
applyTheme(savedTheme);

if (themeButton) {
  themeButton.addEventListener("click", () => {
    const nextTheme =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";

    applyTheme(nextTheme);

    try {
      localStorage.setItem(THEME_KEY, nextTheme);
    } catch (error) {
      console.warn("Không thể lưu tùy chọn giao diện:", error);
    }
  });
}

route();

