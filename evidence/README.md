# Bằng chứng chạy test

Toàn bộ tệp `.txt` là output thật của `npm test` (gộp stdout và stderr), không sửa nội dung. Các ảnh `.png` trong `screenshots/` được chụp từ chính output đó; phần chú thích phía trên mỗi ảnh ghi rõ lần chạy và chỗ mã nguồn được làm hỏng.

| Tệp log | Nội dung | Kết quả |
|---|---|---|
| `01-baseline-original-tests.txt` | Chạy bộ test nhận được trên mã nguồn nguyên trạng (`e0b4ae3`). | 4/4 xanh, exit code 0 |
| `02-mutation-original-C1.txt` | Làm hỏng C1 (bỏ chặn trùng giờ), vẫn dùng bộ test nhận được. | 4/4 xanh giả, exit code 0; C1 in status 201 |
| `02-mutation-original-C2.txt` | Làm hỏng C2 (bỏ `!title`), vẫn dùng bộ test nhận được. | 4/4 xanh giả, exit code 0 |
| `02-mutation-original-C3.txt` | Làm hỏng C3 (cho lặp tới 13 tuần), vẫn dùng bộ test nhận được. | 4/4 xanh giả, exit code 0 |
| `02-mutation-original-C4.txt` | Làm hỏng C4 (đổi `end_time > ?` thành `>= ?`), vẫn dùng bộ test nhận được. | 4/4 xanh giả, exit code 0 |
| `03-fixed-tests-green.txt` | Chạy bộ test đã sửa trên mã nguồn nguyên trạng (`049c961`). | 4/4 xanh, exit code 0 |
| `04-mutation-fixed-C1.txt` | Làm hỏng lại C1 với bộ test đã sửa. | Đỏ đúng C1: 3 pass, 1 fail, `201 !== 409` |
| `04-mutation-fixed-C2.txt` | Làm hỏng lại C2 với bộ test đã sửa. | Đỏ đúng C2: 3 pass, 1 fail, `201 !== 400` |
| `04-mutation-fixed-C3.txt` | Làm hỏng lại C3 với bộ test đã sửa. | Đỏ đúng C3: 3 pass, 1 fail, `201 !== 400` |
| `04-mutation-fixed-C4.txt` | Làm hỏng lại C4 với bộ test đã sửa. | Đỏ đúng C4: 3 pass, 1 fail, `409 !== 201` |
| `05-final-npm-test.txt` | Chạy xác nhận cuối trên mã nguồn nguyên trạng và bộ test đã sửa. | 4/4 xanh, exit code 0 |
| `06-git-history-and-clean-status.txt` | Lịch sử commit, thống kê tệp thay đổi ở commit sửa test, trạng thái git sau các lần trả code về. | Commit sửa test chỉ đụng 1 tệp test; mã nguồn không đổi |

Ảnh chụp màn hình tương ứng nằm trong `screenshots/`:

- `01-baseline-original-tests.png`
- `02-original-mutation-C1.png` … `02-original-mutation-C4.png`
- `03-fixed-tests-green.png`
- `04-fixed-mutation-C1.png` … `04-fixed-mutation-C4.png`
