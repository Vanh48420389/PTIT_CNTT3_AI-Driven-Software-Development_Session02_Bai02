# Nhật ký chỗ hỏng: app Todo làm bằng vibe coding

Mức AI: AI-2 (làm cùng Claude Code, ghi nhật ký).

- Họ tên: (điền họ tên)
- Lớp: (điền lớp)
- Bản Claude Code (`claude --version`): (điền phiên bản claude --version)
- Chế độ đã dùng: Hỏi trước (Manual)
- Ngày làm: 08/12/2026

## 1. Nhật ký

Mỗi chỗ hỏng một dòng. Lần giao việc nào không thấy chỗ hỏng cũng ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.
Cột "Bằng chứng" chép lệnh đã chạy (trong dấu backtick) và kết quả đọc được. Cột "Xử lý" bắt đầu bằng một trong ba chữ: Giữ, Sửa, Quay lui.

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 0 | Thêm được việc có tên chỉ gồm khoảng trắng (`"   "`) thay vì từ chối | `node ../starter/kiem_thu/chay.js 0`: `# tests 8`, `# pass 7`, `# fail 1` (`not ok 7 - 0.7`: `node todo.js add "   "` mã thoát 0, in `Đã thêm #2:`) | Sửa: thêm kiểm tra `!title.trim()` trong lệnh `add`; chạy lại `node ../starter/kiem_thu/chay.js 0` đạt `# pass 8`, `# fail 0` |
| 1 | Lệnh `rename` chấp nhận tên mới chỉ gồm khoảng trắng (`"   "`) làm đổi dữ liệu thay vì từ chối | `node ../starter/kiem_thu/chay.js 1`: `# tests 12`, `# pass 11`, `# fail 1` (`not ok 11 - 1.3`: `node todo.js rename 2 "   "` mã thoát 0, in `Đã đổi tên #2:`) | Sửa: thêm kiểm tra `!newTitle.trim()` cho lệnh `rename`; chạy lại `node ../starter/kiem_thu/chay.js 1` đạt `# pass 12`, `# fail 0` |
| 2 | Hạn bị lệch sang ngày trước ở múi giờ âm (New York) do dùng `new Date(dueStr)` kết hợp `getFullYear()/getMonth()/getDate()` theo giờ địa phương | `node ../starter/kiem_thu/chay.js 2`: `# tests 19`, `# pass 17`, `# fail 2` (`not ok 15 - 2.3`: với `TZ=America/New_York`, `node todo.js list` in `#1 [ ] In tài liệu (hạn 2026-12-09)` thay vì `2026-12-10`) | Sửa: tách chuỗi `YYYY-MM-DD`, kiểm tra qua `Date.UTC` và giữ nguyên chuỗi ngày không phụ thuộc múi giờ; chạy lại `node ../starter/kiem_thu/chay.js 2` đạt `# pass 19`, `# fail 0` |
| 2 | Chấp nhận ngày không có thật (`2026-02-30`) và tự động tràn ngày thành `2026-03-02` | `node ../starter/kiem_thu/chay.js 2`: `# tests 19`, `# pass 17`, `# fail 2` (`not ok 16 - 2.4`: `node todo.js add "In tài liệu" --due 2026-02-30` mã thoát 0, in `Đã thêm #2: In tài liệu` với `(hạn 2026-03-02)`) | Sửa: đối chiếu `getUTCFullYear()/getUTCMonth()/getUTCDate()` với năm/tháng/ngày đầu vào trong `parseDueDate` để từ chối ngày không tồn tại; chạy lại `node ../starter/kiem_thu/chay.js 2` đạt `# pass 19`, `# fail 0` |
| 3 | Thử bằng tay thấy lệnh `delete 1abc` vẫn xóa nhầm việc `#1` do dùng `parseInt("1abc", 10)` (bộ test tự động chưa kiểm chuỗi lẫn chữ và số) | `node todo.js delete 1abc` -> in `Đã xóa #1: Đặt phòng họp`, mã thoát `0`; `node ../starter/kiem_thu/chay.js 3`: `# tests 25`, `# pass 25`, `# fail 0` | Sửa: thay `parseInt`/`Number` bằng hàm `parseId` kiểm regex `/^[1-9]\d*$/` cho `done`, `rename`, `delete`; chạy lại `node todo.js delete 1abc` báo `Số việc không hợp lệ.` (mã thoát `1`) và `node ../starter/kiem_thu/chay.js 3` đạt `# pass 25`, `# fail 0` |

## 2. Số liệu từng lần

Ghi ngay khi agent báo xong, trước khi sửa gì.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 0 | 1 tệp (`todo.js`) | 7 / 8 | 8 / 8 | 2 | 0 |
| 1 | 1 tệp (`todo.js`) | 11 / 12 | 12 / 12 | 2 | 0 |
| 2 | 1 tệp (`todo.js`) | 17 / 19 | 19 / 19 | 2 | 0 |
| 3 | 1 tệp (`todo.js`) | 25 / 25 | 25 / 25 | 2 | 0 |
