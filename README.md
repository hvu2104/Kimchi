# U-PGEON

Trang thông tin do sinh viên ULIS (Trường Đại học Ngoại ngữ – ĐHQGHN) làm cho sinh viên ULIS: thông báo của trường, tra cứu và review học phần, kho tài liệu, hỏi đáp, lộ trình tín chỉ, nhắc hạn. Dự án của Nhóm 21. Không phải cổng thông tin chính thức của trường.

Đây là **bản thử nghiệm chạy hoàn toàn trên trình duyệt**: HTML, CSS và JavaScript thuần, không cần cài gì, không có máy chủ. Tài khoản, review, câu hỏi, hạn đã lưu nằm trong `localStorage` của máy người dùng.

## Chạy thử

Mở `index.html` bằng trình duyệt là xem được. Để mọi thứ chạy đúng như khi đưa lên mạng, nên chạy một máy chủ tĩnh:

```bash
python -m http.server 8000
```

rồi mở http://localhost:8000.

## Đưa lên GitHub Pages

Settings → Pages → Source: *Deploy from a branch* → Branch `main`, thư mục `/ (root)` → Save. Trang sẽ ở `https://<tên-tài-khoản>.github.io/<tên-repo>/`.

## Các trang

| Trang | Tệp | Làm được gì |
| --- | --- | --- |
| Trang chủ | `index.html` | Tìm kiếm toàn hệ thống, thông báo mới, giới thiệu các mục |
| Thông báo | `thong-bao.html` | Lọc theo danh mục, chỉ tin chính thức, còn hạn; lưu hạn; tải file lịch `.ics` |
| Tra cứu học phần | `hoc-phan.html` | Lọc, sắp xếp; chi tiết môn, phân bố điểm; viết và báo cáo review |
| Kho tài liệu | `tai-lieu.html` | Lọc theo khoa, môn, loại; gửi tài liệu chờ duyệt |
| Hỏi đáp | `hoi-dap.html` | Đặt câu hỏi, trả lời, bình chọn, chọn câu trả lời đúng |
| Lộ trình và tín chỉ | `lo-trinh.html` | Đánh dấu học phần đã qua, tính tín chỉ còn thiếu, nhắc môn bắt buộc còn nợ |
| Góc của tôi | `ca-nhan.html` | Hồ sơ, hạn đã lưu, review, câu hỏi, tài liệu đã gửi, xóa dữ liệu |
| Đăng nhập | `dang-nhap.html` | Chỉ nhận email `@vnu.edu.vn` |
| Quy định, bảo mật, hướng dẫn | `quy-dinh.html`, `bao-mat.html`, `huong-dan.html` | Văn bản cho người dùng |

## Cấu trúc mã

```
src/layout.html     khung chung: <head>, thanh điều hướng, chân trang
src/pages/*.html    nội dung riêng từng trang (dòng đầu là meta: title | desc | nav)
tools/build.py      ghép layout + trang → các tệp .html ở thư mục gốc
tools/check_links.py kiểm tra liên kết nội bộ và #id
data.js             dữ liệu mẫu (thông báo, học phần, tài liệu, câu hỏi, chương trình mẫu)
app.js              toàn bộ tính năng
style.css           giao diện
assets/             ảnh (nguồn và giấy phép trong assets/credits.json và chân trang)
```

**Sửa trang thì sửa trong `src/`, rồi chạy:**

```bash
python tools/build.py
python tools/check_links.py
```

Đừng sửa trực tiếp các tệp `.html` ở thư mục gốc, lần build sau sẽ ghi đè.

## Cần làm trước khi ra mắt thật

- Thay toàn bộ dữ liệu mẫu trong `data.js` (thông báo, mã học phần, review, tài liệu, câu hỏi, chương trình 129 tín chỉ) bằng dữ liệu thật.
- Email liên hệ của nhóm (kimchi0306lc@gmail.com) nằm trong `src/layout.html`, `src/pages/index.html`, `bao-mat.html`, `quy-dinh.html`.
- Làm máy chủ để: gửi email xác minh khi đăng nhập, lưu review và câu hỏi cho mọi người cùng thấy, duyệt tài liệu và xử lý báo cáo, gửi email nhắc hạn. Hiện các việc này chỉ diễn ra trên trình duyệt của từng người.
- Bộ lọc từ ngữ trong `app.js` (`BAD`) mới có danh sách ngắn, ban kiểm duyệt vẫn cần xem tay.

## Ảnh

Tất cả ảnh lấy từ Wikimedia Commons với giấy phép CC0, CC BY, CC BY-SA hoặc public domain; tác giả và giấy phép ghi ở chân mỗi trang và trong `assets/credits.json`.
