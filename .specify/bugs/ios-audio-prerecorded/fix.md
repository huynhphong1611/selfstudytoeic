# Bug Fix: Vẫn không có tiếng trên iPhone sau bản sửa speechSynthesis

- **Slug**: ios-audio-prerecorded
- **Fixed**: 2026-12-05
- **Assessment**: ./assessment.md
- **Status**: applied

## Summary

Mọi từ/câu tiếng Anh trong app (1457 câu) có file mp3 ghi sẵn bằng Pico TTS; `speak()` phát file qua `<audio>`, chỉ dùng speechSynthesis khi không có file hoặc người dùng chọn "Giọng đọc của máy".

## Changes

| File | Change | Notes |
|------|--------|-------|
| `tools/collect-speech.mjs`, `tools/gen-speech-audio.py` | added | liệt kê câu cần đọc, tạo mp3 + `app/audio/clips.js` |
| `app/audio/tts/*.mp3`, `app/audio/clips.js` | added | 1457 file (~11 MB) |
| `app/js/audio.js` | modified | `playMedia`/`stopMedia`/`unlockMedia` dùng một thẻ `<audio>` |
| `app/js/speech.js` | modified | `clipFor`, `speak` ưu tiên file ghi sẵn, `stop` dừng cả media |
| `app/sw.js` | modified | v1.2.0; nhánh riêng cho `/audio/` hỗ trợ Range 206; giữ file âm thanh khi nâng phiên bản |
| `app/js/views/home.js` | modified | cài đặt "Nguồn âm thanh", nút tải toàn bộ âm thanh offline |
| `tests/content.test.mjs` | added test | mọi từ, câu ví dụ, bài nghe có file; không có file thừa |

## Local Verification

- `npm test` → 25/25.
- Playwright iPhone 13 (Chromium, autoplay cần chạm): chạm 🔊 → phát mp3 và kết thúc bình thường, không gọi speechSynthesis; thẻ từ tự phát sau lần chạm đầu; Part 3 phát lần lượt các lượt thoại; tải 1457 file rồi tắt mạng → vẫn phát được. Duyệt 24 màn hình không lỗi.

## Follow-ups

- Người dùng xác nhận trên iPhone thật.
