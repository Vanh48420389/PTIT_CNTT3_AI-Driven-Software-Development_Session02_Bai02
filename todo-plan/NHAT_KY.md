# Nhật ký chỗ hỏng: app Todo làm ở chế độ lập kế hoạch (Plan mode)

Mức AI: AI-2 (làm cùng Claude Code ở chế độ Plan -> Manual, ghi nhật ký).

- Họ tên: (điền họ tên)
- Lớp: (điền lớp)
- Bản Claude Code (`claude --version`): (điền phiên bản claude --version)
- Chế độ đã dùng: Lập kế hoạch (Plan) rồi Hỏi trước (Manual)
- Ngày làm: 08/12/2026

## 1. Nhật ký

Mỗi chỗ hỏng một dòng. Lần giao việc nào không thấy chỗ hỏng cũng ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.
Cột "Bằng chứng" chép lệnh đã chạy (trong dấu backtick) và kết quả đọc được. Cột "Xử lý" bắt đầu bằng một trong ba chữ: Giữ, Sửa, Quay lui.

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 0 | Không thấy chỗ hỏng. Kế hoạch đã bắt trước khi sửa mã: từ chối tên chỉ có khoảng trắng (`.trim()`), lưu `todos.json` theo `path.join(__dirname, 'todos.json')`, dùng `nextId` tăng dần và kiểm số nguyên dương nghiêm ngặt | `node ../starter/kiem_thu/chay.js 0`: `# tests 8`, `# pass 8`, `# fail 0` | Giữ: qua hết 8/8 test ngay lần đầu |
| 1 | Không thấy chỗ hỏng. Kế hoạch đã bắt trước khi sửa mã: dùng lại `parseId` và `validateTitle` để từ chối số không hợp lệ, tên rỗng hoặc chỉ có khoảng trắng, và giữ nguyên trạng thái `done` | `node ../starter/kiem_thu/chay.js 1`: `# tests 12`, `# pass 12`, `# fail 0` | Giữ: qua hết 12/12 test ngay lần đầu |
| 2 | Không thấy chỗ hỏng. Kế hoạch đã bắt trước khi sửa mã (sau 1 lượt bổ sung kế hoạch): kiểm tra ngày tồn tại thật bằng `Date.UTC` (chặn `2026-02-30`, `2026-13-01`), lưu nguyên chuỗi `YYYY-MM-DD` tránh lệch ngày theo múi giờ, chặn `--due` thiếu ngày và giữ nguyên `due` khi `done`/`rename` | `node ../starter/kiem_thu/chay.js 2`: `# tests 19`, `# pass 19`, `# fail 0` | Giữ: qua hết 19/19 test ngay lần đầu |
| 3 | Không thấy chỗ hỏng. Kế hoạch đã bắt trước khi sửa mã (sau 1 lượt bổ sung kế hoạch): dùng lại `parseId` (chặn `delete 1abc`, thiếu số), kiểm `idx === -1` tránh xóa nhầm bằng `splice(-1, 1)`, không giảm `nextId` và giữ nguyên số của các việc còn lại | `node todo.js delete 1abc` báo `Số việc không hợp lệ.` (mã thoát `1`); `node ../starter/kiem_thu/chay.js 3`: `# tests 25`, `# pass 25`, `# fail 0` | Giữ: qua hết 25/25 test ngay lần đầu |

## 2. Số liệu từng lần

Ghi ngay khi agent báo xong, trước khi sửa gì.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 0 | 1 tệp (`todo.js`) | 8 / 8 | 8 / 8 | 1 | 0 |
| 1 | 1 tệp (`todo.js`) | 12 / 12 | 12 / 12 | 1 | 0 |
| 2 | 1 tệp (`todo.js`) | 19 / 19 | 19 / 19 | 2 | 0 |
| 3 | 1 tệp (`todo.js`) | 25 / 25 | 25 / 25 | 2 | 0 |
