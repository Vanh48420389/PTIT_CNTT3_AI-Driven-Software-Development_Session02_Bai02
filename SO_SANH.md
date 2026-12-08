# So sánh Vibe coding (`todo-vibe`) và Plan mode (`todo-plan`)

Lệnh lấy số liệu: `node kiem_tra.mjs so-sanh todo-vibe todo-plan`

| Tiêu chí (đo được) | Lấy từ | Vibe coding (`todo-vibe`) | Plan mode (`todo-plan`) |
|---|---|---|---|
| Số chỗ hỏng | Số dòng Sửa và Quay lui trong nhật ký | 5 | 0 |
| Số lần quay lui | Bảng số liệu | 0 | 0 |
| Số tệp bị đổi, cộng bốn lần | `kiem_tra.mjs so-sanh` | 8 (`2 + 2 + 2 + 2`) | 8 (`2 + 2 + 2 + 2`) |
| Số test qua ngay sau khi agent xong, từng lần | Bảng số liệu | Lần 0: 7/8; Lần 1: 11/12; Lần 2: 17/19; Lần 3: 25/25 | Lần 0: 8/8; Lần 1: 12/12; Lần 2: 19/19; Lần 3: 25/25 |
| Số lượt gửi cho agent | Bảng số liệu | 8 (`2 + 2 + 2 + 2`) | 6 (`1 + 1 + 2 + 2`) |

## Kết luận

1. Trong lần chạy này, chế độ lập kế hoạch giúp giảm số chỗ hỏng phải sửa sau khi viết mã từ 5 xuống 0, vì các điều kiện biên như tên chỉ gồm khoảng trắng, ngày không có thật, múi giờ và số việc lẫn chữ đều được rà soát trước khi sửa tệp.
2. Nhờ bắt lỗi ở điểm dừng kế hoạch, tỷ lệ test qua ngay sau khi agent viết mã ở `todo-plan` đạt tuyệt đối ngay từ đầu (8/8, 12/12, 19/19, 25/25), cao hơn so với `todo-vibe` ở ba lần đầu (7/8, 11/12, 17/19).
3. Tổng số lượt gửi cho agent ở `todo-plan` là 6 lượt (ít hơn 2 lượt so với 8 lượt của `todo-vibe`), trong khi cả hai nhánh đều giữ phạm vi thay đổi gọn với 8 lượt tệp đổi cộng dồn qua bốn lần và 0 lần quay lui.
4. Tuy nhiên, kết quả của agent không cố định giữa các lần chạy nên 1 lần so sánh duy nhất với chênh lệch 5 chỗ hỏng ở trên chưa đủ để kết luận chung cho mọi bài toán hoặc mọi lần chạy sau.
