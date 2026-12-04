# Feature Specification: Web app tự học TOEIC (PWA)

**Feature Branch**: `001-toeic-pwa`
**Created**: 2026-12-04
**Status**: Implemented (v1.0.0)
**Input**: "Làm 1 web học TOEIC dạng thêm vào màn hình iPhone để giống như app, hỗ trợ cả giao diện desktop. Dựa vào docs từ vựng có sẵn, xây web tự học đầy đủ ngữ pháp, từ vựng, phát âm để tự tin làm bài Reading, Listening TOEIC."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Học và ôn 600 từ vựng bằng lặp lại ngắt quãng (Priority: P1)

Người học mở app mỗi ngày, học 10 từ mới bằng thẻ lật (từ, phiên âm, nghĩa tiếng Việt, câu ví dụ, nghe phát âm), tự chấm Quên/Khó/Nhớ/Dễ; app tự xếp lịch ôn lại các từ sắp quên.

**Why this priority**: Từ vựng là nền tảng cho cả Reading lẫn Listening; tài liệu 600 từ đã có sẵn trong repo.

**Independent Test**: Học 10 từ mới, chấm "Nhớ" → hôm sau 10 từ đó xuất hiện trong mục Ôn tập.

**Acceptance Scenarios**:
1. **Given** người dùng mới, **When** vào "Học từ mới", **Then** thấy tối đa N từ (mặc định 10) theo thứ tự bài 1 → 50.
2. **Given** đang lật thẻ, **When** chấm "Quên", **Then** thẻ quay lại trong cùng phiên sau 3 thẻ khác.
3. **Given** đã học một bài, **When** bấm "Kiểm tra", **Then** nhận 12 câu trộn 4 dạng (Anh→Việt, Việt→Anh, điền từ vào câu, nghe chọn từ) có giải thích.
4. **Given** một từ khó, **When** bấm ☆, **Then** từ được lưu vào danh sách "Từ đánh dấu" để ôn riêng.

---

### User Story 2 - Học ngữ pháp trọng tâm Part 5–6 (Priority: P1)

Người học đọc bài giảng ngữ pháp bằng tiếng Việt (bảng, ví dụ, mẹo làm nhanh), làm bài tập kiểu Part 5 và xem giải thích từng câu.

**Independent Test**: Mở chủ điểm "Liên từ và giới từ nối", làm 7 câu, thấy giải thích tiếng Việt và điểm cao nhất được lưu.

**Acceptance Scenarios**:
1. **Given** danh sách 16 chủ điểm, **When** làm xong bài tập, **Then** điểm (cao nhất/lần gần nhất) hiện trên thẻ chủ điểm.
2. **Given** làm sai, **When** xem kết quả, **Then** có nút "Làm lại các câu sai".

---

### User Story 3 - Luyện đề Listening & Reading theo 7 Part (Priority: P2)

Người học luyện từng Part với chiến thuật làm bài, nghe audio bằng giọng đọc máy (nam/nữ, giọng Mỹ/Anh/Úc), đọc đoạn văn Part 6–7, và làm mini test tổng hợp.

**Independent Test**: Vào Part 2, nghe câu hỏi + 3 đáp án, chọn, xem lời thoại và giải thích.

**Acceptance Scenarios**:
1. **Given** Part 1–4, **When** mở câu hỏi, **Then** audio tự phát và có thể phát lại; đáp án Part 1–2 chỉ hiện chữ sau khi chọn.
2. **Given** Part 6, **When** làm câu (n), **Then** chỗ trống (n) trong đoạn văn được tô sáng.
3. **Given** "Chép chính tả", **When** gõ lại câu nghe được, **Then** từng từ đúng/sai được tô màu.

---

### User Story 4 - Luyện phát âm cho người Việt (Priority: P2)

Bảng IPA 44 âm có mẹo cho người Việt, bài âm cuối / trọng âm / nối âm / bốn giọng TOEIC, luyện tai bằng cặp âm tối thiểu, shadowing có chấm điểm bằng micro nếu trình duyệt hỗ trợ.

**Acceptance Scenarios**:
1. **Given** bảng IPA, **When** chạm một âm, **Then** nghe các từ ví dụ và thấy mẹo phát âm.
2. **Given** trình duyệt không có SpeechRecognition, **When** vào Shadowing, **Then** vẫn nghe mẫu được và thấy hướng dẫn tự luyện (không lỗi).

---

### User Story 5 - Cài lên iPhone như app, học offline, theo dõi tiến độ (Priority: P1)

**Acceptance Scenarios**:
1. **Given** Safari iOS, **When** Chia sẻ → Thêm vào MH chính, **Then** app mở toàn màn hình (standalone) với icon riêng.
2. **Given** đã mở app một lần, **When** tắt mạng, **Then** mọi màn hình vẫn hoạt động.
3. **Given** trang Tiến độ, **When** xuất file sao lưu rồi nhập ở máy khác, **Then** tiến độ được khôi phục.
4. **Given** desktop ≥ 900px, **Then** điều hướng chuyển từ thanh tab dưới sang sidebar bên trái.

### Edge Cases

- Học hết số từ mới trong ngày → thông báo và gợi ý tăng mục tiêu trong Cài đặt.
- Không có từ đến hạn → màn hình chúc mừng, gợi ý học từ mới.
- iPhone đang ở chế độ im lặng → giọng đọc không phát; app ghi chú nhắc tắt im lặng.
- File sao lưu sai định dạng → báo lỗi, không ghi đè dữ liệu.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: App PHẢI chứa 600 từ (50 bài × 12 từ, 10 nhóm chủ đề) với loại từ, IPA, nghĩa tiếng Việt, câu ví dụ.
- **FR-002**: App PHẢI lập lịch ôn từ bằng thuật toán SM-2 rút gọn với 4 mức chấm và hiển thị khoảng ôn dự kiến dưới mỗi nút.
- **FR-003**: App PHẢI có ≥ 16 chủ điểm ngữ pháp, mỗi chủ điểm ≥ 6 câu hỏi có giải thích tiếng Việt.
- **FR-004**: App PHẢI có luyện tập cho cả 7 Part TOEIC và một mini test trộn.
- **FR-005**: App PHẢI phát âm thanh tiếng Anh bằng Web Speech API, cho chọn giọng Mỹ/Anh/Úc và tốc độ.
- **FR-006**: App PHẢI là PWA: manifest, icon (180/192/512/maskable), `display: standalone`, service worker cache toàn bộ file.
- **FR-007**: Tiến độ PHẢI lưu trên thiết bị (localStorage) và xuất/nhập được dưới dạng JSON.
- **FR-008**: Giao diện PHẢI responsive: tab bar dưới cho điện thoại, sidebar cho desktop; hỗ trợ chế độ tối.
- **FR-009**: Trang chủ PHẢI gợi ý việc tiếp theo (ôn từ đến hạn → từ mới → ngữ pháp chưa vững → mini test) và hiển thị lộ trình 10 tuần.

### Key Entities

- **Word**: id `bài-thứ tự`, từ, loại từ, IPA, nghĩa, ví dụ, thuộc Lesson.
- **Card (SRS)**: reps, ease, interval (ngày), due (ms), lapses, seen.
- **Grammar lesson**: id, tiêu đề, nội dung HTML, quiz[].
- **Practice item**: prompt, options, answer, explain, (audio, transcript, context).
- **Progress**: settings, cards, starred, grammar scores, practice stats theo Part, daily log, streak.

## Success Criteria *(mandatory)*

- **SC-001**: Học 10 từ/ngày hoàn thành 600 từ trong ~60 ngày (lộ trình 10 tuần).
- **SC-002**: Một phiên học hằng ngày hoàn thành trong ≤ 20 phút trên điện thoại.
- **SC-003**: Toàn bộ màn hình hoạt động khi offline sau lần mở đầu tiên.
- **SC-004**: Không có lỗi JavaScript khi duyệt mọi route trên iPhone 13 (390×844) và desktop (1280×800).

## Assumptions

- Người học tự học một mình, một thiết bị chính; không cần tài khoản/đồng bộ đám mây (dùng xuất/nhập file).
- Part 1 dùng mô tả tranh bằng biểu tượng + chú thích do không có bộ ảnh bản quyền.
- Nội dung câu hỏi tự biên soạn; người học nên luyện thêm đề ETS thật ở giai đoạn cuối.
