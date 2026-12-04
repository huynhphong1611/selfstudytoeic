# Quy trình phát triển với Spec Kit

Repo đã cài [Spec Kit](https://github.com/github/spec-kit) (v1.4.7) cho Claude Code. Các lệnh dưới đây gõ trong khung chat của Claude Code (không phải terminal), mỗi lần một lệnh và đọc kết quả trước khi chạy lệnh tiếp.

## 1. Làm tính năng mới: spec → plan → tasks → implement

```text
/speckit-specify Thêm bài thi thử 200 câu có bấm giờ 120 phút và quy đổi điểm ước lượng.
/speckit-clarify          # (tùy chọn) Claude hỏi tối đa 5 câu để làm rõ yêu cầu
/speckit-plan Giữ vanilla JS, không thêm thư viện, dữ liệu đề trong app/data/
/speckit-checklist        # (tùy chọn) checklist chất lượng yêu cầu
/speckit-tasks
/speckit-analyze          # (tùy chọn) kiểm tra spec/plan/tasks có khớp nhau
/speckit-implement
/speckit-converge         # lặp implement + converge đến khi báo "Converged"
```

Tài liệu sinh ra nằm ở `specs/NNN-ten-tinh-nang/`. Ví dụ đã làm: [`specs/001-toeic-pwa/`](../specs/001-toeic-pwa/).

## 2. Nhận và sửa lỗi (bug intake)

1. Tạo issue bằng mẫu **🐞 Báo lỗi** trên GitHub (hoặc mô tả lỗi trực tiếp cho Claude).
2. Trong Claude Code:

```text
/speckit-bug-assess "Bấm 'Nhớ' ở thẻ cuối cùng thì màn hình trắng." slug=flashcard-blank-screen
/speckit-bug-fix slug=flashcard-blank-screen
/speckit-bug-test slug=flashcard-blank-screen
```

3. Đọc báo cáo trong `.specify/bugs/<slug>/`. Kết luận là `verified`, `partial` hoặc `failed`; chỉ `verified` mới coi là sửa xong.

## 3. Đánh giá ý tưởng trước khi làm

```text
/speckit-assess-intake "Đồng bộ tiến độ giữa iPhone và máy tính." slug=sync
/speckit-assess-research slug=sync
/speckit-assess-define slug=sync
/speckit-assess-shape slug=sync
/speckit-assess-decide slug=sync
```

Kết quả `go` / `needs-clarification` / `kill` nằm ở `.specify/assessments/<slug>/decision.md`.

## 4. Quy tắc chung (xem `.specify/memory/constitution.md`)

- Giải thích trên giao diện bằng tiếng Việt, mọi câu hỏi có giải thích đáp án.
- Không thêm backend hay thư viện runtime. App phải chạy offline.
- Sửa file trong `app/` thì tăng `VERSION` trong `app/sw.js` và thêm file mới vào danh sách `ASSETS`.
- `npm test` phải xanh trước khi merge.

## Cài lại / cập nhật Spec Kit

```bash
uv tool install specify-cli        # hoặc: uv tool upgrade specify-cli
specify extension list
```
