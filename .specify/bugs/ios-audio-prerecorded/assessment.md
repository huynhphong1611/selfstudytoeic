# Bug Assessment: Vẫn không có tiếng trên iPhone sau bản sửa speechSynthesis

- **Slug**: ios-audio-prerecorded
- **Created**: 2026-12-05
- **Source**: pasted text — "sau khi merge PR3 tren iphone van ko co tieng"; liên quan `../ios-tts-no-sound/`
- **Verdict**: valid
- **Severity**: high

## Symptom

Trên iPhone, mọi nút phát âm dựa trên giọng đọc của trình duyệt (speechSynthesis) vẫn im lặng sau PR 3; desktop bình thường.

## Root Cause Hypothesis

speechSynthesis trên iOS (nhất là khi chạy từ màn hình chính) không đáng tin cậy: phụ thuộc giọng cài trên máy, công tắc im lặng, và các lỗi WebKit; không thể kiểm soát từ phía app. Độ tin cậy: medium (không có máy để gỡ lỗi trực tiếp).

## Proposed Remediation

**Preferred**: Không phụ thuộc speechSynthesis nữa. Tạo sẵn file mp3 cho mọi từ/câu tiếng Anh app đọc (600 từ, 600 câu ví dụ, phát âm, Listening Part 1–4) và phát bằng `<audio>`: thẻ media trên iOS phát được cả khi bật chế độ im lặng. Service worker hỗ trợ yêu cầu Range (206) để phát offline từ cache. speechSynthesis chỉ còn là dự phòng khi không có file.

**Files likely to change**: `tools/collect-speech.mjs`, `tools/gen-speech-audio.py`, `app/audio/**`, `app/js/audio.js`, `app/js/speech.js`, `app/sw.js`, `app/js/views/home.js`, `tests/content.test.mjs`

## Risks & Considerations

- Thêm ~11 MB file âm thanh vào repo; không cache sẵn khi cài mà cache khi phát / khi bấm tải toàn bộ.
- Giọng Pico là giọng máy (nữ, Mỹ); giọng nam được tạo bằng cách hạ cao độ.
