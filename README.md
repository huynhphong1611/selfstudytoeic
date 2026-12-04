# selfstudytoeic

Tự học TOEIC dành cho người Việt — web app cài được lên màn hình iPhone như một app (PWA), dùng tốt trên máy tính và **học được khi không có mạng**.

## Có gì trong app

| Mục | Nội dung |
|---|---|
| 🗂️ Từ vựng | 600 từ TOEIC (50 chủ đề công sở), nghĩa tiếng Việt, phiên âm IPA, câu ví dụ, nghe phát âm. Học bằng thẻ lật với **lặp lại ngắt quãng** (app tự nhắc ôn đúng lúc sắp quên), kiểm tra 4 dạng, đánh dấu từ khó. |
| 📐 Ngữ pháp | 16 chủ điểm hay ra ở Part 5–6 (từ loại, thì, bị động, liên từ/giới từ, mệnh đề quan hệ...) giảng bằng tiếng Việt + 101 câu bài tập có giải thích. |
| 🗣️ Phát âm | Bảng IPA 44 âm có mẹo cho người Việt, âm cuối, trọng âm, nối âm, 4 giọng đọc trong TOEIC, luyện tai bằng cặp âm dễ nhầm, shadowing chấm điểm bằng micro. |
| 🎧 Luyện đề | Part 1–7 theo format thật kèm chiến thuật, chép chính tả, mini test tổng hợp. Âm thanh bằng giọng đọc máy (Mỹ/Anh/Úc, nam/nữ). |
| 📊 Tiến độ | Chuỗi ngày học, biểu đồ 14 ngày, tỉ lệ đúng theo Part, cài đặt số từ/ngày, sao lưu/khôi phục dữ liệu. |
| 🗺️ Lộ trình | Kế hoạch 10 tuần trên trang chủ + gợi ý việc nên làm tiếp theo mỗi ngày. |

## Cài lên iPhone

1. Mở link app bằng **Safari** (GitHub Pages: `https://huynhphong1611.github.io/selfstudytoeic/` sau khi bật Pages — xem bên dưới).
2. Bấm nút **Chia sẻ** → **Thêm vào MH chính**.
3. Mở app từ màn hình chính: chạy toàn màn hình, học offline. Nhớ tắt chế độ im lặng để nghe được âm thanh.

## Chạy trên máy

```bash
npm start      # mở http://localhost:8080
npm test       # chạy unit test
```

## Triển khai (GitHub Pages)

Workflow `.github/workflows/pages.yml` tự deploy thư mục `app/` mỗi khi push lên `main`. Chỉ cần bật một lần: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Phát triển với Spec Kit

Repo dùng [Spec Kit](https://github.com/github/spec-kit): tính năng mới đi theo `spec → plan → tasks → implement`, lỗi đi theo `bug-assess → bug-fix → bug-test`. Hướng dẫn chi tiết bằng tiếng Việt: [docs/WORKFLOW.md](docs/WORKFLOW.md).

## Nguồn nội dung

Danh sách từ dựa theo khung chủ đề của sách *600 Essential Words for the TOEIC* (bản scan trong `docs/`). Nghĩa tiếng Việt, phiên âm, câu ví dụ, bài giảng và đề luyện tập trong app là nội dung tự biên soạn.
