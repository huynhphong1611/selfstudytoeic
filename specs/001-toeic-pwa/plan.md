# Implementation Plan: Web app tự học TOEIC (PWA)

**Branch**: `001-toeic-pwa` | **Date**: 2026-12-04 | **Spec**: [spec.md](./spec.md)

## Summary

Trang web tĩnh, vanilla JS (ES modules), không bước build, chạy như PWA cài được lên iPhone. Nội dung học nằm trong `app/data/*.js`; logic thuần (SRS, so khớp câu trả lời) có unit test bằng `node --test`. Âm thanh dùng `speechSynthesis` nên không cần file audio và chạy offline.

## Technical Context

**Language/Version**: JavaScript ES2022 (trình duyệt), Node 20+ để chạy test
**Primary Dependencies**: Không có (zero runtime dependency)
**Storage**: `localStorage` key `toeic-progress-v1`, xuất/nhập JSON
**Testing**: `node --test` (logic + kiểm tra toàn vẹn nội dung + sw cache list); Playwright để kiểm thử thủ công giao diện
**Target Platform**: iOS Safari 15+ (standalone PWA), Chrome/Edge/Safari desktop
**Project Type**: Web tĩnh (single project)
**Performance Goals**: Tải lần đầu < 300 KB, chuyển màn hình tức thì (render phía client)
**Constraints**: Offline-first; deploy được ở đường dẫn con (GitHub Pages `/selfstudytoeic/`) nên mọi đường dẫn đều tương đối
**Scale/Scope**: 600 từ, 16 chủ điểm ngữ pháp, ~180 câu luyện tập, 1 người dùng/thiết bị

## Constitution Check

| Nguyên tắc | Đáp ứng |
|---|---|
| I. Tiếng Việt, có giải thích | Mọi câu hỏi có trường giải thích; test `content.test.mjs` bắt buộc |
| II. Offline, không server | Service worker cache-first; test kiểm tra sw.js liệt kê đủ file |
| III. Mobile-first iOS | safe-area, viewport-fit=cover, apple-touch-icon, nút ≥ 44px |
| IV. Phương pháp học | SRS SM-2 có unit test; luyện theo 7 Part |
| V. Bản quyền | Chỉ dùng danh sách từ; nghĩa, ví dụ, đề tự soạn |

## Project Structure

### Documentation (this feature)

```text
specs/001-toeic-pwa/
├── spec.md
├── plan.md
└── tasks.md
```

### Source Code (repository root)

```text
app/                      # thư mục được deploy
├── index.html            # shell + meta iOS
├── manifest.webmanifest
├── sw.js                 # service worker (tăng VERSION khi sửa file)
├── css/styles.css
├── icons/                # 180, 192, 512, maskable
├── js/
│   ├── main.js           # router hash (#/vocab, #/grammar/...)
│   ├── srs.js            # thuật toán lặp lại ngắt quãng (thuần)
│   ├── store.js          # localStorage, streak, thống kê
│   ├── speech.js         # TTS + nhận diện giọng nói
│   ├── quiz.js           # engine trắc nghiệm dùng chung
│   ├── util.js
│   └── views/            # home, vocab, grammar, practice, pron
└── data/                 # vocab, grammar, reading, listening, pronunciation
tests/                    # node --test
.github/workflows/pages.yml  # deploy app/ lên GitHub Pages
```

**Structure Decision**: Một project web tĩnh. Tách `data/` khỏi `views/` để bổ sung nội dung không cần đụng logic.

## Complexity Tracking

Không có vi phạm hiến pháp.
