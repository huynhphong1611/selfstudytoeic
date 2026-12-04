# Bug Fix: Nút phát âm ở phần Từ vựng không có tiếng trên iPhone

- **Slug**: ios-tts-no-sound
- **Fixed**: 2026-12-04
- **Assessment**: ./assessment.md
- **Status**: applied

## Summary

Viết lại phần phát giọng đọc cho iOS: chọn giọng an toàn, mồi speechSynthesis ở lần chạm đầu, tự thử lại khi iOS bỏ câu, thông báo khi vẫn không phát được, và cho âm IPA phát được cả khi đang im lặng.

## Changes

| File | Change | Notes |
|------|--------|-------|
| `app/js/speech.js` | modified | `pickVoice` (export, tham số `ios`), loại giọng "vui", unlock ở lần click đầu, resume/cancel, thử lại sau 1s, sự kiện `speech-hint`, giữ tham chiếu utterance, timeout |
| `app/js/main.js` | modified | hiện toast khi nhận `speech-hint` |
| `app/js/audio.js` | modified | `navigator.audioSession.type = 'playback'` |
| `app/js/views/vocab.js` | modified | ghi chú tắt chế độ im lặng trên iPhone |
| `app/sw.js` | modified | VERSION v1.1.1 để máy đã cài nhận bản mới |
| `tests/speech.test.mjs` | added test | 5 test cho `pickVoice` |

## Tests Added or Updated

- `tests/speech.test.mjs` — iOS không gán giọng tùy ý, ưu tiên giọng mặc định, chọn nam/nữ theo tên, bỏ giọng không có sẵn trên máy; desktop luôn có giọng.

## Local Verification

- `npm test` → 24/24 pass.
- Playwright (iPhone 13, speechSynthesis giả lập): bình thường → 1 lần speak với giọng Samantha; im lặng hoàn toàn → tự thử lại rồi hiện thông báo nhắc tắt chế độ im lặng. Duyệt 24 màn hình không lỗi.

## Deviations from Assessment

Unlock lắng nghe `click` ở pha bubble (không phải `touchend` capture) để không cancel ngay câu vừa được nút phát, tránh trễ 1 giây ở lần chạm đầu.

## Follow-ups

- Người dùng xác nhận trên iPhone thật (cả Safari và từ màn hình chính).
