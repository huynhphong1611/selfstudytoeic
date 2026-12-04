# SelfStudy TOEIC Constitution

Ứng dụng web tự học TOEIC cho người Việt, cài được lên màn hình iPhone như một app (PWA) và dùng tốt trên desktop.

## Core Principles

### I. Người học là trung tâm (Learner-first, tiếng Việt)
Mọi giải thích, hướng dẫn, thông báo lỗi trên giao diện đều bằng tiếng Việt; nội dung luyện thi (câu hỏi, đoạn văn, từ vựng) bằng tiếng Anh như đề TOEIC thật. Mỗi câu hỏi luyện tập PHẢI có giải thích đáp án bằng tiếng Việt. Một buổi học phải hoàn thành được trong 10–20 phút trên điện thoại.

### II. Hoạt động offline, không cần server
App là trang tĩnh (HTML/CSS/JS thuần, không bước build). Service worker cache toàn bộ app và dữ liệu để học được khi mất mạng. Không có backend, không tài khoản; tiến độ lưu trong `localStorage` trên thiết bị và có thể xuất/nhập file sao lưu JSON.

### III. Mobile-first, chuẩn iOS PWA
Thiết kế cho màn hình iPhone trước (safe-area, chạm ≥ 44px, `display: standalone`, apple-touch-icon), sau đó mở rộng bố cục cho desktop. Không phụ thuộc tính năng iOS Safari không hỗ trợ; nếu dùng API tùy chọn (nhận diện giọng nói) PHẢI có phương án dự phòng.

### IV. Học có phương pháp (Evidence-based learning)
Từ vựng dùng lặp lại ngắt quãng (SM-2 rút gọn) và chủ động gợi nhớ; ngữ pháp theo chủ điểm hay ra trong Part 5–6; luyện đề theo đúng định dạng 7 Part của TOEIC. Thuật toán SRS và logic chấm điểm là module thuần, có unit test (`node --test`).

### V. Nội dung gốc, tôn trọng bản quyền
Danh sách từ theo giáo trình "600 Essential Words for the TOEIC" chỉ dùng làm khung chủ đề/từ; nghĩa tiếng Việt, ví dụ, bài đọc, bài nghe trong app là nội dung tự biên soạn, không sao chép nguyên văn sách.

## Ràng buộc kỹ thuật

- Vanilla JS dạng ES modules, không framework, không dependency runtime; triển khai được trên GitHub Pages ở đường dẫn con.
- Nội dung học tập nằm trong `app/data/*.js` để dễ bổ sung mà không sửa logic.
- Âm thanh nghe/phát âm dùng Web Speech API (`speechSynthesis`) giọng en-US/en-GB.

## Quy trình phát triển

- Tính năng mới: `/speckit-specify` → `/speckit-clarify` (tùy chọn) → `/speckit-plan` → `/speckit-tasks` → `/speckit-implement` → `/speckit-converge`. Tài liệu nằm ở `specs/NNN-ten-tinh-nang/`.
- Sửa lỗi: `/speckit-bug-assess` → `/speckit-bug-fix` → `/speckit-bug-test`, báo cáo ở `.specify/bugs/<slug>/`. Chỉ kết luận `verified` mới được coi là đã sửa xong.
- Trước khi merge: `npm test` xanh và kiểm tra giao diện ở khung iPhone (390×844) lẫn desktop (1280×800).

## Governance

Hiến pháp này ưu tiên hơn mọi thói quen khác trong repo. Thay đổi nguyên tắc phải cập nhật file này, tăng phiên bản và ghi ngày sửa đổi.

**Version**: 1.0.0 | **Ratified**: 2026-12-04 | **Last Amended**: 2026-12-04
