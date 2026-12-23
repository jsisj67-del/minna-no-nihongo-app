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
  <section><div class="section-head"><div><div class="section-kicker">YOUR CURRICULUM</div><h2>Chương trình học</h2></div><a class="text-link" href="#lessons">Xem tất cả →</a></div><div class="lesson-grid">${lessonCards(8)}</div></section>`;
}
function lessonsPage() {
  pageTitle.textContent = "25 bài học";
  view.innerHTML = `<div class="section-head"><div><div class="section-kicker">MINNA NO NIHONGO I</div><h2>Lộ trình 25 bài</h2></div><span class="muted">${completedCount()}/25 hoàn thành</span></div><p class="page-intro">Các bài học được mở khóa lần lượt. Bạn cần hoàn thành kiểm tra từ vựng của bài hiện tại trước khi chuyển sang bài tiếp theo.</p>${stats()}<div class="lesson-grid">${lessonCards()}</div>`;
}
function lessonPage(id) {
  const lesson = lessons.find(x => x.id === id);
  if (!lesson || !isUnlocked(id)) { toast("Bạn cần hoàn thành bài trước để mở khóa bài này."); location.hash = "#lessons"; return; }
  pageTitle.textContent = lesson.title;
  const done = progress.completed.includes(id);
  view.innerHTML = `<div class="panel"><div class="section-kicker">MINNA NO NIHONGO I / LESSON ${String(id).padStart(2,"0")}</div><div class="detail-title">${lesson.title}</div><div class="detail-jp">第${id}課</div><p class="page-intro">Khu vực nội dung của bài ${id}. Dữ liệu chính thức sẽ được nhập từ tài liệu bạn cung cấp.</p><div class="notice">📚 Chưa có tài liệu bài ${id}. Khi bạn gửi tài liệu, chúng ta sẽ bổ sung đầy đủ từ vựng, ngữ pháp, ví dụ và bài tập vào file dữ liệu riêng của bài này.</div><div class="feature-list"><div class="feature-tile">📖<b>Từ vựng</b><span>Danh sách từ và cách đọc</span></div><div class="feature-tile">文<b>Ngữ pháp</b><span>Mẫu câu và cách sử dụng</span></div><div class="feature-tile">✓<b>Kiểm tra</b><span>Ôn tập và ghi nhớ từ</span></div><div class="feature-tile">✎<b>Dịch câu</b><span>Vận dụng Việt → Nhật</span></div></div></div>
  <div class="panel"><h3>Tiến độ bài học</h3><p class="page-intro">${done ? "Bạn đã đánh dấu hoàn thành bài này." : "Bài học chỉ được hoàn thành khi đã có dữ liệu và bạn vượt qua bài kiểm tra từ vựng."}</p>${done ? '<span class="btn">✓ Đã hoàn thành</span>' : '<button class="btn btn-outline" id="demo-complete" disabled title="Chờ dữ liệu và bài kiểm tra thực tế">Chưa có dữ liệu kiểm tra</button>'}</div>`;
}
function sectionPage(key) {
  const config = {
    vocabulary: ["Từ vựng", "VOCABULARY", "Học từ mới theo từng bài, xem cách đọc và nghĩa tiếng Việt."],
    grammar: ["Ngữ pháp", "GRAMMAR", "Hệ thống hóa mẫu câu, cấu trúc và ví dụ của từng bài."],
    quiz: ["Kiểm tra từ vựng", "VOCABULARY QUIZ", "Kiểm tra Nhật → Việt và Việt → Nhật. Kết quả sẽ quyết định điều kiện mở khóa bài tiếp theo."],
    translation: ["Luyện dịch câu", "TRANSLATION PRACTICE", "Dịch câu tiếng Việt sang tiếng Nhật và xem đáp án tham khảo cùng giải thích ngữ pháp."]
  }[key];
  pageTitle.textContent = config[0];
  view.innerHTML = `<div class="section-head"><div><div class="section-kicker">${config[1]}</div><h2>${config[0]}</h2></div></div><p class="page-intro">${config[2]}</p><div class="empty"><div class="empty-icon">${({vocabulary:"あ",grammar:"文",quiz:"✓",translation:"✎"})[key]}</div><h3>Đang chờ tài liệu bài học</h3><p>Chức năng đã được bố trí trong ứng dụng. Nội dung học tập và câu hỏi sẽ được xây dựng chính xác theo tài liệu Minna no Nihongo I mà bạn gửi, bắt đầu từ Bài 1.</p><br><a href="#lessons" class="btn">Đi đến danh sách bài học →</a></div>`;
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
  else if (key === "lesson") lessonPage(Number(id));
  else if (["vocabulary","grammar","quiz","translation"].includes(key)) sectionPage(key);
  else { location.hash = "#home"; }
}
view.addEventListener("click", e => {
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

