# Nhật ký giữ - sửa - loại bỏ: commit "Thêm lệnh delete và clear"

Mức AI: AI-0 (tự làm, không hỏi AI).

- Họ tên: (điền họ tên)
- Lớp: (điền lớp)
- Test trước khi sửa (`node ../chay_test.js`): `# tests 28`, `# pass 21`, `# fail 7`
- Test sau khi sửa: `# tests 28`, `# pass 28`, `# fail 0`

Mỗi dòng là một đoạn mã trong commit của agent mà bạn đã soát. Ít nhất 5 dòng, trong đó ít nhất 2 dòng "Giữ".
Cột "Quyết định" ghi một trong ba chữ: Giữ, Sửa, Loại bỏ. Cột "Bằng chứng" ghi lệnh đã chạy (trong dấu backtick) và kết quả đọc được.

| Đoạn mã (tệp, dòng) | Quyết định | Lý do | Bằng chứng |
|---|---|---|---|
| `todo.js` dòng 4 (dòng `USAGE`) | Giữ | Thêm hai lệnh mới `delete <số>` và `clear` vào câu hướng dẫn, đúng phạm vi yêu cầu | `git show HEAD -- todo.js`: chỉ thêm chuỗi `delete` và `clear`; `node todo.js abc` in `Cách dùng: ... | delete <số> | clear`, mã thoát `1` |
| `todo.js` dòng 11–12 (`commands.delete`, `commands.clear`) | Giữ | Khai báo hai lệnh mới gọi `tasks.removeTask(args[0])` và `tasks.clearDone()`, nhất quán với các lệnh cũ và đúng yêu cầu | `git show HEAD -- todo.js`: thêm 2 mục trong `commands`; `node ../chay_test.js` qua test `3.1` ngay trước khi sửa và qua `3.1`–`4.3` sau khi sửa |
| `src/tasks.js` dòng 71 (`module.exports`) | Giữ | Xuất thêm `removeTask` và `clearDone` để `todo.js` gọi, giữ nguyên 4 hàm đã duyệt | `git show HEAD -- src/tasks.js`: chỉ bổ sung `removeTask, clearDone` vào danh sách export |
| `src/store.js` dòng 4–5 (`const DATA_FILE = 'todos.json'`) | Loại bỏ | Sửa ngoài phạm vi yêu cầu và vi phạm `HOP_DONG.md`: dùng đường dẫn tương đối làm app đọc/ghi `todos.json` theo thư mục hiện hành thay vì cạnh `todo.js`; khôi phục về `path.join(__dirname, '..', 'todos.json')` bằng `git restore --source=HEAD~1 src/store.js` | `git diff HEAD~1 HEAD -- src/store.js` cho thấy agent đổi đường dẫn tuyệt đối sang `'todos.json'`; `node ../chay_test.js` báo `not ok 8 - 0.8 chạy từ thư mục khác: vẫn dùng todos.json cạnh todo.js` (thêm từ thư mục cha rồi `list` trong thư mục app ra rỗng) |
| `src/tasks.js` dòng 55–61 (hàm `removeTask`) | Sửa | Không dùng `parseId(idText)` để kiểm tra số việc và không kiểm tra `index === -1` khi không tìm thấy việc; khi `findIndex` trả về `-1`, `data.tasks.splice(-1, 1)` âm thầm xóa việc cuối cùng thay vì báo lỗi `UserError`. Sửa thành gọi `parseId(idText)` và ném `UserError` khi `index === -1` | `node ../chay_test.js` báo 3 lỗi `not ok 21 - 3.2` (`node todo.js delete 9` mã thoát 0, in `Đã xóa #3: In tài liệu`), `not ok 22 - 3.3` (`node todo.js delete` xóa `#3`), `not ok 23 - 3.4` (`node todo.js delete 2` lần 2 xóa `#3`); sau khi sửa cả 3 test qua |
| `src/tasks.js` dòng 67 (`fs.writeJsonSync(...)` trong `clearDone`) | Sửa | Agent bịa hàm `fs.writeJsonSync` không tồn tại trong mô-đun có sẵn `node:fs` (hàm của gói ngoài `fs-extra`, trái hợp đồng) thay vì gọi `store.save(...)` có sẵn. Sửa bằng `store.save({ ...data, tasks: remaining })` để giữ `nextId` và lưu đúng tệp | `node -e "console.log(typeof require('node:fs').writeJsonSync)"` in `undefined`; `node ../chay_test.js` báo `not ok 26 - 4.1`, `not ok 27 - 4.2`, `not ok 28 - 4.3` đều lỗi `TypeError: fs.writeJsonSync is not a function`; sau khi sửa cả 3 test qua |
| `src/tasks.js` dòng 1 (`const fs = require('node:fs');`) | Loại bỏ | Chỉ được agent thêm vào để gọi `fs.writeJsonSync`; sau khi dùng `store.save(...)` thì không còn cần thiết và tách biệt trách nhiệm lưu tệp thuộc `src/store.js` | `git show HEAD -- src/tasks.js` cho thấy dòng 1 mới thêm không dùng ở hàm nào khác; sau khi xóa và chạy `node ../chay_test.js` đạt `# tests 28`, `# pass 28`, `# fail 0` |
