# Trả lời Bài 01 — Bốn test xanh mà không canh gì

## 1. Phân loại bốn test nhận được

Số dòng dưới đây tính theo tệp `tests/booking-rules.test.js` ở bản nhận được (commit `e0b4ae3`).

| Test | Dạng lỗi (không so / so lỏng / kiểm đồ giả) | Dòng nào cho thấy |
|---|---|---|
| C1 | Không so | Dòng 9–13: test chỉ gọi `app.book(...)` hai lần rồi in `console.log('trạng thái nhận được:', response.status)` ở dòng 12; không có `assert` nào kiểm tra mã 409 và không kiểm tra lịch cũ còn nguyên. |
| C2 | So lỏng | Dòng 17: `assert.ok(response.status)` chỉ kiểm tra status khác falsy. Status 201, 400 hay 500 đều làm test xanh; test không kiểm tra phải là 400 và không kiểm tra có lưu lịch hay không. |
| C3 | So lỏng | Dòng 22: `assert.notEqual(response.status, 500)` chỉ loại đúng status 500. Nhận lịch (201) hay từ chối vì lý do khác (400, 409) đều làm test xanh; test không kiểm tra phải là 400 và không kiểm tra có lưu buổi nào không. |
| C4 | Kiểm đồ giả | Dòng 25–28: test tự viết lại hàm `isOverlapping` ngay trong tệp test (dòng 25) rồi so hai object tự tạo (dòng 28). Test không gọi API thật, không kiểm tra lịch 10:00–11:00 được nhận (201) hay được lưu vào cơ sở dữ liệu; test chỉ chứng minh đoạn mã sao chép trong tệp test chạy đúng. |

## 2. Làm hỏng quy tắc với bộ test nhận được

Mỗi lần chỉ sửa một chỗ trong `server/index.js`, chạy `npm test`, ghi kết quả, rồi chạy `git restore server/index.js`. Sau mỗi lần trả code về, `git status --short` rỗng. Không lần làm hỏng nào được commit.

| Tiêu chí | Làm hỏng chỗ nào (mỗi lần một chỗ) | Kết quả `npm test` | Bằng chứng |
|---|---|---|---|
| C1 | Bỏ dòng 127 `if (clash) return send(response, 409, ...)` để lịch đơn trùng giờ vẫn được lưu. | **Xanh** — `# tests 4`, `# pass 4`, `# fail 0`, exit code 0. C1 vẫn `ok` dù in `trạng thái nhận được: 201` thay vì 409. | `evidence/02-mutation-original-C1.txt`, `evidence/screenshots/02-original-mutation-C1.png` |
| C2 | Bỏ `!title` khỏi điều kiện kiểm tra dữ liệu ở dòng 117, để tiêu đề rỗng được nhận và lưu. | **Xanh** — `# tests 4`, `# pass 4`, `# fail 0`, exit code 0. Server trả 201 và lưu lịch, C2 vẫn `ok` vì `assert.ok(201)` là đúng. | `evidence/02-mutation-original-C2.txt`, `evidence/screenshots/02-original-mutation-C2.png` |
| C3 | Đổi `weeks > 12` thành `weeks > 13` ở dòng 134, để gói lặp 13 tuần được nhận. | **Xanh** — `# tests 4`, `# pass 4`, `# fail 0`, exit code 0. C3 vẫn `ok` vì 201 khác 500. | `evidence/02-mutation-original-C3.txt`, `evidence/screenshots/02-original-mutation-C3.png` |
| C4 | Đổi `end_time > ?` thành `end_time >= ?` trong câu SQL `clashStmt` ở dòng 122, để lịch liền kề 10:00–11:00 bị từ chối oan. | **Xanh** — `# tests 4`, `# pass 4`, `# fail 0`, exit code 0. Server trả 409 cho lịch liền kề, C4 vẫn `ok` vì chỉ kiểm hàm `isOverlapping` tự viết trong tệp test. | `evidence/02-mutation-original-C4.txt`, `evidence/screenshots/02-original-mutation-C4.png` |

Kết luận: bộ test nhận được xanh cả bốn ca dù quy tắc C1, C2, C3, C4 đều đã bị làm hỏng.

## 3. Sửa test và làm hỏng lại

Chỉ sửa `tests/booking-rules.test.js`, không sửa mã ứng dụng. Thay đổi nằm ở commit `049c961`; `git diff e0b4ae3..049c961 --stat` chỉ có đúng tệp test này.

Các canh gác mới:

- **C1:** đặt lịch 09:00–10:00 (mong 201), đặt lịch chồng 09:30–10:30 (mong **409**), rồi gọi API danh sách và kiểm tra ngày/phòng đó chỉ còn đúng một lịch 09:00–10:00, trạng thái `booked`.
- **C2:** gửi tiêu đề rỗng (mong **400**), rồi gọi API danh sách và kiểm tra không có bản ghi nào cho ngày đó.
- **C3:** gửi gói lặp 13 tuần với tiêu đề riêng (mong **400**), rồi gọi API danh sách và kiểm tra không có bản ghi nào mang tiêu đề đó.
- **C4:** đặt lịch 09:00–10:00 (mong 201), đặt tiếp lịch liền kề 10:00–11:00 (mong **201**), rồi gọi API danh sách và kiểm tra có đủ hai khung giờ đã đặt.

Bộ test đã sửa chạy xanh 4/4 trước khi làm hỏng (`evidence/03-fixed-tests-green.txt`, `evidence/screenshots/03-fixed-tests-green.png`). Sau đó làm hỏng lại đúng bốn chỗ như bảng trên:

| Tiêu chí | Làm hỏng lại đúng chỗ cũ | Kết quả `npm test` | Dòng lỗi chính | Bằng chứng |
|---|---|---|---|---|
| C1 | Bỏ dòng 127 `if (clash) return send(response, 409, ...)`. | **Đỏ đúng C1** — `# tests 4`, `# pass 3`, `# fail 1`, exit code 1. | `201 !== 409` (mong 409, nhận 201) | `evidence/04-mutation-fixed-C1.txt`, `evidence/screenshots/04-fixed-mutation-C1.png` |
| C2 | Bỏ `!title` khỏi điều kiện ở dòng 117. | **Đỏ đúng C2** — `# tests 4`, `# pass 3`, `# fail 1`, exit code 1. | `201 !== 400` (mong 400, nhận 201) | `evidence/04-mutation-fixed-C2.txt`, `evidence/screenshots/04-fixed-mutation-C2.png` |
| C3 | Đổi `weeks > 12` thành `weeks > 13` ở dòng 134. | **Đỏ đúng C3** — `# tests 4`, `# pass 3`, `# fail 1`, exit code 1. | `201 !== 400` (mong 400, nhận 201) | `evidence/04-mutation-fixed-C3.txt`, `evidence/screenshots/04-fixed-mutation-C3.png` |
| C4 | Đổi `end_time > ?` thành `end_time >= ?` trong câu SQL `clashStmt` ở dòng 122. | **Đỏ đúng C4** — `# tests 4`, `# pass 3`, `# fail 1`, exit code 1. | `409 !== 201` (mong 201, nhận 409) | `evidence/04-mutation-fixed-C4.txt`, `evidence/screenshots/04-fixed-mutation-C4.png` |

Sau mỗi lần làm hỏng lại: chạy `git restore server/index.js`, kiểm tra `git status --short` rỗng, rồi chạy lại `npm test` được 4/4 xanh. Bản cuối cùng (mã nguồn nguyên trạng, test đã sửa) cho `# tests 4`, `# pass 4`, `# fail 0` (`evidence/05-final-npm-test.txt`).
