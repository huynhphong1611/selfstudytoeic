# Bug Verification: Nút phát âm ở phần Từ vựng không có tiếng trên iPhone

- **Slug**: ios-tts-no-sound
- **Verified**: 2026-12-04
- **Verdict**: failed

## Evidence

- Unit test `pickVoice`: 5/5 pass; toàn bộ `npm test` 24/24.
- Kiểm thử trình duyệt mô phỏng iPhone 13 với speechSynthesis giả lập (bình thường / im lặng): đúng hành vi mong muốn, không lỗi console.

## Why partial

Chưa kiểm thử trên iPhone thật. Đổi thành `verified` sau khi người dùng xác nhận nghe được tiếng trên iPhone.

## Cập nhật 2026-12-05

Người dùng xác nhận sau khi merge PR 3: "trên iphone vẫn không có tiếng". Kết luận đổi thành **failed**. Xử lý tiếp ở `.specify/bugs/ios-audio-prerecorded/`.
