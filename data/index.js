// Danh mục 25 bài - tương thích mở trực tiếp bằng file://
window.MinnaData = window.MinnaData || {};
window.MinnaData.lessons = Array.from({ length: 25 }, (_, index) => ({
  id: index + 1,
  title: `Bài ${index + 1}`
}));
