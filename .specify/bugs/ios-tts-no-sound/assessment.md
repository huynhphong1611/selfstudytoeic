# Bug Assessment: Nút phát âm ở phần Từ vựng không có tiếng trên iPhone

- **Slug**: ios-tts-no-sound
- **Created**: 2026-12-04
- **Source**: pasted text (tin nhắn của người dùng)
- **Verdict**: likely valid, needs reproduction
- **Severity**: high

## Report (verbatim or summarized)

> tôi thấy có lỗi là ở phần từ vựng tôi chạm vào nút play để phát ra tiếng trên iPhone thì không thấy tiếng
> còn trên web desktop thì vẫn nghe được bt

## Symptom

Trên iPhone, chạm nút 🔊 / ▶ trong danh sách từ vựng không phát ra tiếng. Cùng nút đó trên desktop phát bình thường.

## Reproduction

1. Mở app trên iPhone (Safari hoặc đã thêm vào MH chính).
2. Từ vựng → Bài 1 → chạm 🔊 cạnh "abide by".
3. Không có tiếng. [NEEDS CLARIFICATION: phiên bản iOS, công tắc im lặng đang bật hay tắt, chạy trong Safari hay từ màn hình chính]

## Suspected Code Paths

- `app/js/speech.js:pickVoice()` — luôn gán `utterance.voice = pool[0]` (giọng đầu tiên theo thứ tự chữ cái). Trên iOS danh sách có các giọng "vui" (Albert, Bubbles, Whisper...) hoặc giọng chưa tải về máy; gán các giọng này có thể cho ra tiếng rất nhỏ hoặc im lặng. Desktop không có các giọng này nên không bị.
- `app/js/speech.js:speak()` — không xử lý các lỗi WebKit đã biết: synth kẹt ở trạng thái paused, câu bị bỏ khi `speak()` ngay sau `cancel()`, utterance bị thu hồi bộ nhớ trước khi đọc (onend không gọi → `speakLines` treo).
- `app/js/views/vocab.js:vocabStudy()` — tự phát âm khi hiển thị thẻ (ngoài lần chạm). iOS chặn lần phát đầu tiên không nằm trong một lần chạm.
- Công tắc im lặng của iPhone có thể tắt tiếng giọng đọc; app không nhắc người dùng.

## Root Cause Hypothesis

Kết hợp giữa việc chọn giọng không an toàn trên iOS (`pool[0]`) và các lỗi đã biết của WebKit speechSynthesis. Không có thiết bị iOS thật để tái hiện nên độ tin cậy: medium.

## Proposed Remediation

**Preferred**: Viết lại `speak()`: trên iOS chỉ dùng giọng mặc định / giọng theo tên có sẵn trên máy, còn lại để iOS tự chọn theo `lang`; loại giọng "vui"; mồi speechSynthesis ở lần chạm đầu; `resume()`/`cancel()` trước khi đọc; nếu sau 1 giây chưa có `onstart` thì thử lại một lần, vẫn không được thì nhắc tắt chế độ im lặng; giữ tham chiếu utterance và có timeout. Với âm IPA (Web Audio) đặt `navigator.audioSession.type = 'playback'`.

**Files likely to change**: `app/js/speech.js`, `app/js/audio.js`, `app/js/main.js`, `app/js/views/vocab.js`, `app/sw.js`, `tests/speech.test.mjs`

**Tests to add or update**: unit test `pickVoice` cho iOS/desktop; kiểm thử trình duyệt với speechSynthesis giả lập (bình thường, bỏ câu, im lặng).

## Risks & Considerations

- Không kiểm thử được trên iPhone thật trong môi trường này; cần người dùng xác nhận.
- Lần thử lại sau 1 giây có thể đọc lặp nếu thiết bị bắt đầu đọc quá chậm (hiếm).

## Open Questions

- [NEEDS CLARIFICATION: iOS version và trạng thái công tắc im lặng của người dùng]
