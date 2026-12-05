# Bug Verification: Vẫn không có tiếng trên iPhone sau bản sửa speechSynthesis

- **Slug**: ios-audio-prerecorded
- **Verified**: 2026-12-05
- **Verdict**: partial

## Evidence

- `npm test` 25/25; kiểm thử trình duyệt mô phỏng iPhone 13 như trong fix.md, không lỗi console.

## Why partial

Môi trường không có Safari/WebKit hay iPhone thật. Đổi thành `verified` khi người dùng xác nhận có tiếng.
