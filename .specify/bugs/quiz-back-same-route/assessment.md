# Bug Assessment: Không bấm được "Xong" / "Quay lại" sau khi làm bài ngữ pháp (iPhone)

- **Slug**: quiz-back-same-route
- **Reported**: 2026-12-05
- **Severity**: high (người học bị kẹt ở màn hình kết quả)

## Report

Làm xong bài "Từ loại và vị trí trong câu" (5/8, "Khá ổn, hãy ôn lại phần sai"), bấm "Xong" hoặc "‹ Quay lại" trên iPhone không có tác dụng.

## Root cause

`runQuiz()` (app/js/quiz.js) vẽ nút "Xong" và "‹ Quay lại" là `<a href="${backHref}">`. Router trong `app/js/main.js` chỉ vẽ lại trang khi có sự kiện `hashchange`. Ở bài ngữ pháp, quiz chạy ngay trên route `#/grammar/<id>` và `backHref` cũng là `#/grammar/<id>`, nên bấm liên kết không đổi hash, không có `hashchange`, màn hình đứng yên. Lỗi xảy ra trên mọi trình duyệt, không riêng iPhone.

## Similar occurrences (rà soát)

| Vị trí | Route quiz | backHref | Bị ảnh hưởng |
|---|---|---|---|
| app/js/views/grammar.js (bài tập trong bài học) | `#/grammar/<id>` | cùng route | có |
| app/js/views/pron.js (luyện trọng âm) | `#/pron/stress` | cùng route | có |
| app/js/views/pron.js (cặp âm tối thiểu) | `#/pron/pairs` | cùng route | có |
| app/js/views/practice.js | `#/practice/<part>` | `#/practice` | không |
| app/js/views/vocab.js (quiz từ vựng) | `#/vocab/quiz/<n>` | route khác | không |

## Remediation

Sửa chung ở router: bắt click vào mọi `a[href^="#"]`; nếu liên kết trỏ tới đúng trang đang mở (`isSameRoute`), chặn mặc định và gọi `route()` để vẽ lại trang. Cách này bao phủ cả 3 chỗ và mọi liên kết tương tự trong tương lai.
