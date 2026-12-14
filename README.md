# Vườn ngữ pháp

Web app học ngữ pháp động từ cho TOEIC Part 5:

1. Nội động từ / ngoại động từ
2. Phân từ: V-ing hay V3
3. Chủ động / bị động
4. Động từ chính / động từ phụ
5. Câu có who/which và liên từ
6. Liên từ (1): câu đơn hay cụm danh từ
7. Liên từ (2): liên từ, giới từ hay trạng từ nối

Mỗi mốc có lý thuyết và bài luyện 10 câu, đúng từ 80% thì mở mốc sau. Mục "Làm nguyên đề" có các đề 30–65 câu (đạt từ 70%), mỗi đề có trang **Lời giải** riêng.

Trang **Luyện đề tổng hợp** (`de-thi/`, mở từ trang chủ) có 10 đề × 60 câu TOEIC Part 5, các dạng trộn lẫn (liên từ – giới từ, từ loại, bị động – rút gọn – mệnh đề quan hệ, hòa hợp chủ vị – đại từ, thì – cấu trúc khác). Chọn đáp án là chấm ngay và hiện lời giải dưới câu đó (vì sao đúng, vì sao các phương án kia sai, nghĩa của câu); làm xong cả đề thì có điểm theo từng dạng.

## Chạy

HTML/CSS/JS thuần, không cần build.

- Mở thẳng `index.html` bằng trình duyệt, hoặc
- Chạy bằng Docker: `docker compose up -d`, sau đó mở http://localhost:8095

Tiến độ học lưu trong trình duyệt (localStorage), nên mỗi địa chỉ và mỗi máy có tiến độ riêng.

## Cấu trúc

| File | Nội dung |
|---|---|
| `js/lessons.js` | Lý thuyết và câu hỏi của 5 mốc, bài kiểm tra tổng |
| `js/sources.js` | Câu hỏi từ 2 file bài tập, 3 bài bổ trợ |
| `js/practice.js` | Đề luyện 60 câu cho Mốc 1 và Mốc 2 |
| `js/lien-tu.js` | Mốc 6 (câu đơn / cụm danh từ), đề luyện Mốc 6, bài phân loại |
| `js/lien-tu-2.js` | Mốc 7 (liên từ / giới từ / trạng từ nối), đề Nhận biết cụm danh từ hay mệnh đề, bài tập Liên từ |
| `js/app.js` | Điều hướng, luyện tập, chấm điểm, trang lời giải |
| `css/style.css` | Giao diện (dùng chung cho cả trang luyện đề) |
| `de-thi/exams.js` | Dữ liệu 10 đề luyện tổng hợp: `[dạng, câu hỏi, "A\|B\|C\|D", đáp án, lời giải]`; lời giải 3 dòng: Vì sao đúng / Vì sao sai / Nghĩa |
| `de-thi/app.js` | Trang luyện đề: danh sách đề, làm bài, chấm từng câu, kết quả |
| `de-thi/exam.css` | Giao diện riêng của trang luyện đề |

Mỗi lần sửa CSS/JS, tăng số `?v=N` trong `index.html` (và `de-thi/index.html` nếu sửa `css/style.css` hoặc file trong `de-thi/`) để trình duyệt tải bản mới.
