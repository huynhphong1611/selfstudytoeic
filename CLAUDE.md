# SelfStudy TOEIC

Web app tự học TOEIC cho người Việt, PWA tĩnh trong `app/` (vanilla JS, không build). Xem hiến pháp `.specify/memory/constitution.md` và quy trình `docs/WORKFLOW.md`.

- Chạy thử: `npm start` rồi mở http://localhost:8080
- Test: `npm test` (node --test)
- Khi sửa/thêm file trong `app/`: tăng `VERSION` trong `app/sw.js`, thêm file mới vào `ASSETS` (test sẽ báo nếu thiếu).
- Âm thanh: từ/câu tiếng Anh phát bằng file ghi sẵn `app/audio/tts/` (Pico TTS) tra qua `app/audio/clips.js`; sau khi sửa nội dung có câu/từ được đọc, chạy `python3 tools/gen-speech-audio.py` (cần pico2wave, ffmpeg). Âm IPA: `tools/gen-ipa-audio.py`. speechSynthesis chỉ là phương án dự phòng (hay im lặng trên iPhone).
- Nội dung học: `app/data/*.js`. UI/giải thích bằng tiếng Việt; nội dung đề bằng tiếng Anh.
- Tính năng mới đi theo `/speckit-specify → /speckit-plan → /speckit-tasks → /speckit-implement`; lỗi đi theo `/speckit-bug-assess → /speckit-bug-fix → /speckit-bug-test`.
- `docs/600-Essential-Words-For-The-TOEIC-Test.pdf` là bản scan (không có lớp chữ); danh sách từ đã được OCR vào `app/data/vocab.js`.
