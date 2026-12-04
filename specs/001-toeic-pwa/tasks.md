# Tasks: Web app tự học TOEIC (PWA)

**Input**: `specs/001-toeic-pwa/` (spec.md, plan.md)

## Phase 1: Setup

- [x] T001 Cài Spec Kit (`specify init --here --integration claude --extension bug`), thêm extension `assess`
- [x] T002 Viết hiến pháp `.specify/memory/constitution.md`
- [x] T003 Tạo cấu trúc `app/`, `tests/`, `package.json` (script `test`, `start`)

## Phase 2: Foundational

- [x] T004 [P] `app/js/srs.js` + `tests/srs.test.mjs`
- [x] T005 [P] `app/js/util.js` + `tests/util.test.mjs`
- [x] T006 `app/js/store.js` (localStorage, streak, daily log, xuất/nhập)
- [x] T007 `app/js/speech.js` (TTS chọn giọng nam/nữ, accent; SpeechRecognition tùy chọn)
- [x] T008 `app/js/quiz.js` engine trắc nghiệm, `app/js/main.js` router + layout responsive
- [x] T009 PWA: `index.html` meta iOS, `manifest.webmanifest`, icon, `sw.js`

## Phase 3: US1 Từ vựng (P1) 🎯 MVP

- [x] T010 OCR sách 600 từ (bản scan) → danh sách 50 bài × 12 từ
- [x] T011 [P] `app/data/vocab.js`: nghĩa tiếng Việt, IPA, ví dụ tự soạn
- [x] T012 `views/vocab.js`: danh sách bài, chi tiết bài, thẻ lật SRS, kiểm tra 4 dạng, từ đánh dấu

## Phase 4: US2 Ngữ pháp (P1)

- [x] T013 [P] `app/data/grammar.js`: 16 chủ điểm, 101 câu
- [x] T014 `views/grammar.js`: bài giảng, bài tập, trộn đề Part 5

## Phase 5: US3 Luyện đề (P2)

- [x] T015 [P] `app/data/reading.js` (Part 5, 6, 7) và `app/data/listening.js` (Part 1–4)
- [x] T016 `views/practice.js`: chiến thuật từng Part, mini test, chép chính tả

## Phase 6: US4 Phát âm (P2)

- [x] T017 [P] `app/data/pronunciation.js`
- [x] T018 `views/pron.js`: IPA, cặp âm, trọng âm, shadowing

## Phase 7: US5 Trang chủ, tiến độ (P1)

- [x] T019 `views/home.js`: gợi ý tiếp theo, lộ trình 10 tuần, hướng dẫn cài iPhone, trang Tiến độ + Cài đặt

## Phase N: Polish

- [x] T020 `tests/content.test.mjs`: kiểm tra toàn vẹn dữ liệu + sw.js cache đủ file
- [x] T021 Kiểm thử Playwright khung iPhone 13 và desktop 1280×800, không lỗi console
- [x] T022 `.github/workflows/pages.yml` deploy GitHub Pages, cập nhật README

## Backlog (đề xuất cho các spec sau)

- [ ] Bộ đề full test 200 câu có bấm giờ 120 phút và quy đổi điểm ước lượng
- [ ] Thêm từ vựng ngoài 600 từ (từ hay gặp trong đề ETS gần đây)
- [x] Âm thanh cho từng ký hiệu trong bảng IPA (v1.1.0, tạo bằng `tools/gen-ipa-audio.py`)
- [ ] Ảnh thật cho Part 1
- [ ] Nhắc học hằng ngày (Web Push trên iOS 16.4+)
