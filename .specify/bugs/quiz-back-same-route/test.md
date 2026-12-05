# Bug Verification: quiz-back-same-route

- **Verified**: 2026-12-05
- **Verdict**: partial

## Evidence

- `npm test` 26/26.
- Playwright (Chromium, mô phỏng iPhone 13, chạm bằng tap): "‹ Quay lại" giữa bài và "Xong" sau khi làm xong đều đưa về trang bài học/danh sách cho `#/grammar/word-forms`, `#/pron/stress`, `#/pron/pairs`, `#/practice/p5`, `#/vocab/quiz/1`. Không có lỗi console.

## Why partial

Chưa thử trên Safari iPhone thật. Đổi thành `verified` khi người dùng xác nhận.
