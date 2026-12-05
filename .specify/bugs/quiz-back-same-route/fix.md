# Bug Fix: quiz-back-same-route

- **Fixed**: 2026-12-05

## Changes

- `app/js/util.js`: thêm `isSameRoute(href, hash)` chuẩn hoá hash (bỏ `#`, query, dấu `/` cuối; rỗng = trang chủ).
- `app/js/main.js`: listener click toàn cục; liên kết cùng trang thì `preventDefault()` + `route()` (bỏ qua khi giữ Cmd/Ctrl/Shift).
- `tests/util.test.mjs`: test cho `isSameRoute`.
- `app/sw.js`: VERSION `v1.2.1` để iPhone tải bản mới.
