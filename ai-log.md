# Nhật ký giao việc

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào và quyết gì |
|---|---|---|---|
| 1 | `Chạy npm test, commit lại bản nhận được.` | Chạy `npm test`: 4 test, 4 pass, 0 fail. Tạo commit gốc `e0b4ae3` ("chore: initial received state") trên nhánh `main`. | Đọc dòng tổng kết `# tests 4`, `# pass 4`, `# fail 0`; xem `git log` thấy commit gốc và `git status --short` rỗng. Quyết: nhận `e0b4ae3` làm mốc bản nhận được. |
| 2 | `Với từng test trong tests/booking-rules.test.js, ghi vào bảng. Dòng C1 là gợi ý dạng.` | Đọc bốn test, đối chiếu `docs/criteria.md`, phân loại C1 **không so**, C2 **so lỏng**, C3 **so lỏng**, C4 **kiểm đồ giả**; ghi bảng và dẫn dòng vào `answers.md`. | Đối chiếu từng dòng 9–28 của tệp test gốc: C1 chỉ có `console.log`; C2 dùng `assert.ok(response.status)`; C3 dùng `assert.notEqual(response.status, 500)`; C4 chỉ gọi hàm `isOverlapping` tự viết trong tệp test. Quyết: giữ nguyên phân loại. |
| 3 | `Giao agent làm hỏng quy tắc của từng tiêu chí (mỗi lần một chỗ), chạy test, ghi xanh hay đỏ, rồi trả code về. git status phải sạch.` | Làm hỏng lần lượt C1 (bỏ chặn trùng giờ), C2 (bỏ `!title`), C3 (nới 12 thành 13 tuần), C4 (đổi `end_time > ?` thành `>= ?`). Cả bốn lần bộ test gốc đều xanh 4/4. Sau mỗi lần đều `git restore server/index.js`; `git status --short` rỗng, không commit lần làm hỏng nào. | Xem từng tệp `evidence/02-mutation-original-C1..C4.txt` và ảnh tương ứng: lần nào cũng `# tests 4`, `# pass 4`, `# fail 0`, exit code 0. Riêng C1 còn in `trạng thái nhận được: 201` dù đáng lẽ 409. Kiểm `git status --short` sau từng lần restore đều rỗng. Quyết: xác nhận bộ test gốc không canh được cả bốn quy tắc. |
| 4 | `Giao agent sửa test, không sửa code.` và `Làm hỏng lại đúng bốn chỗ đó: lần này mỗi chỗ phải có test đỏ.` | Chỉ sửa `tests/booking-rules.test.js` (commit `049c961`): C1 kiểm 409 và lịch cũ còn nguyên; C2 kiểm 400 và không lưu; C3 kiểm 400 và không lưu buổi nào; C4 gọi API thật, kiểm cả hai lịch liền kề nhận 201 và được lưu. `npm test` xanh 4/4. Làm hỏng lại bốn chỗ cũ: mỗi lần đúng một test tương ứng đỏ (3 pass, 1 fail), ba test còn lại xanh; sau đó restore và `git status` sạch. | Kiểm `git diff e0b4ae3..049c961 --stat` chỉ có 1 tệp là `tests/booking-rules.test.js`. Đọc bốn tệp `evidence/04-mutation-fixed-C1..C4.txt`: lỗi lần lượt là `201 !== 409`, `201 !== 400`, `201 !== 400`, `409 !== 201`, mỗi tệp đúng một test `not ok`. Chạy lại `npm test`: 4/4 xanh. Quyết: chấp nhận bộ test đã sửa. |
| 5 | `lam bai 1 cho toi ex1` | Hoàn thiện Bài 01 trong `ex01/app`: bảng phân loại và hai bảng làm hỏng trong `answers.md`, nhật ký này, `evidence/` gồm log chạy test thật và 10 ảnh chụp màn hình; chạy xác nhận cuối 4/4 xanh rồi commit. | Đối chiếu yêu cầu nộp bài: có mã, tài liệu, bảng, `ai-log.md`, `evidence/`; không có `node_modules`, `.env`, mật khẩu hay khóa API; `git status` sạch sau commit. Quyết: sẵn sàng đẩy lên GitHub. |

## 2. Kết quả test

| Mốc | Lệnh | Dòng tổng kết (tests, pass, fail) | Dòng lỗi chính | Commit |
|---|---|---|---|---|
| Trước khi làm | `npm test` | `# tests 4` · `# pass 4` · `# fail 0` | Không có | `e0b4ae3` |
| Đỏ — C1 (bộ test đã sửa, làm hỏng C1) | `npm test` | `# tests 4` · `# pass 3` · `# fail 1` | `201 !== 409` (mong 409, nhận 201) | `049c961` (chỉ commit tệp test; lần làm hỏng không commit) |
| Đỏ — C2 (bộ test đã sửa, làm hỏng C2) | `npm test` | `# tests 4` · `# pass 3` · `# fail 1` | `201 !== 400` (mong 400, nhận 201) | `049c961` (chỉ commit tệp test; lần làm hỏng không commit) |
| Đỏ — C3 (bộ test đã sửa, làm hỏng C3) | `npm test` | `# tests 4` · `# pass 3` · `# fail 1` | `201 !== 400` (mong 400, nhận 201) | `049c961` (chỉ commit tệp test; lần làm hỏng không commit) |
| Đỏ — C4 (bộ test đã sửa, làm hỏng C4) | `npm test` | `# tests 4` · `# pass 3` · `# fail 1` | `409 !== 201` (mong 201, nhận 409) | `049c961` (chỉ commit tệp test; lần làm hỏng không commit) |
| Xanh — bộ test đã sửa, mã nguồn nguyên trạng | `npm test` | `# tests 4` · `# pass 4` · `# fail 0` | Không có | `049c961` |
| Xanh — xác nhận cuối trước khi commit tài liệu | `npm test` | `# tests 4` · `# pass 4` · `# fail 0` | Không có | `049c961` |

## 3. Thử làm hỏng

| Làm hỏng chỗ nào | Test đỏ hay xanh | Mình làm gì tiếp |
|---|---|---|
| **Vòng 1 — bộ test nhận được, C1:** xóa dòng 127 `if (clash) return send(response, 409, ...)` trong `server/index.js` để lịch đơn trùng giờ vẫn được lưu. | **Xanh** — 4/4 pass, 0 fail; C1 vẫn `ok` dù in `trạng thái nhận được: 201`. | `git restore server/index.js`, kiểm `git status --short` rỗng. Ghi nhận test C1 không bắt được lỗi; chuyển sang sửa test. |
| **Vòng 1 — bộ test nhận được, C2:** bỏ `!title` khỏi điều kiện kiểm tra dữ liệu ở dòng 117. | **Xanh** — 4/4 pass, 0 fail; server nhận tiêu đề rỗng (201) nhưng C2 vẫn `ok` vì `assert.ok(201)` là đúng. | `git restore server/index.js`, kiểm `git status --short` rỗng. Ghi nhận C2 chỉ so lỏng; chuyển sang sửa test. |
| **Vòng 1 — bộ test nhận được, C3:** đổi `weeks > 12` thành `weeks > 13` ở dòng 134. | **Xanh** — 4/4 pass, 0 fail; server nhận gói 13 tuần (201) nhưng C3 vẫn `ok` vì 201 khác 500. | `git restore server/index.js`, kiểm `git status --short` rỗng. Ghi nhận C3 chỉ so lỏng; chuyển sang sửa test. |
| **Vòng 1 — bộ test nhận được, C4:** đổi `end_time > ?` thành `end_time >= ?` trong câu SQL `clashStmt` ở dòng 122 để lịch liền kề bị từ chối oan (409). | **Xanh** — 4/4 pass, 0 fail; C4 vẫn `ok` vì chỉ kiểm hàm `isOverlapping` tự viết trong tệp test. | `git restore server/index.js`, kiểm `git status --short` rỗng. Ghi nhận C4 kiểm đồ giả; chuyển sang sửa test. |
| **Vòng 2 — bộ test đã sửa, C1:** bỏ dòng 127 `if (clash) return send(response, 409, ...)`. | **Đỏ đúng C1** — 3 pass, 1 fail; `not ok 1 - C1`, lỗi `201 !== 409`; C2, C3, C4 vẫn xanh. | `git restore server/index.js`, kiểm `git status --short` rỗng. Xác nhận test C1 đã canh đúng quy tắc. |
| **Vòng 2 — bộ test đã sửa, C2:** bỏ `!title` khỏi điều kiện ở dòng 117. | **Đỏ đúng C2** — 3 pass, 1 fail; `not ok 2 - C2`, lỗi `201 !== 400`; C1, C3, C4 vẫn xanh. | `git restore server/index.js`, kiểm `git status --short` rỗng. Xác nhận test C2 đã canh đúng quy tắc. |
| **Vòng 2 — bộ test đã sửa, C3:** đổi `weeks > 12` thành `weeks > 13` ở dòng 134. | **Đỏ đúng C3** — 3 pass, 1 fail; `not ok 3 - C3`, lỗi `201 !== 400`; C1, C2, C4 vẫn xanh. | `git restore server/index.js`, kiểm `git status --short` rỗng. Xác nhận test C3 đã canh đúng quy tắc. |
| **Vòng 2 — bộ test đã sửa, C4:** đổi `end_time > ?` thành `end_time >= ?` trong câu SQL `clashStmt` ở dòng 122. | **Đỏ đúng C4** — 3 pass, 1 fail; `not ok 4 - C4`, lỗi `409 !== 201`; C1, C2, C3 vẫn xanh. | `git restore server/index.js`, kiểm `git status --short` rỗng. Chạy lại `npm test` được 4/4 xanh; xác nhận test C4 đã canh đúng quy tắc. |

## 4. Một chỗ agent làm lệch hoặc làm thiếu

- Lệch gì: Bộ test agent bàn giao ban đầu không canh quy tắc thật. Rõ nhất là C4: agent không gọi API mà viết lại hàm `isOverlapping` ngay trong tệp test rồi kiểm hai object tự tạo. Ba test còn lại cũng thiếu canh gác: C1 không có `assert`, C2 chỉ dùng `assert.ok(response.status)`, C3 chỉ dùng `assert.notEqual(response.status, 500)`.
- Phát hiện bằng cách nào: Đọc `tests/booking-rules.test.js` đối chiếu từng dòng với `docs/criteria.md`, rồi làm hỏng riêng từng tiêu chí trong `server/index.js` và chạy `npm test`. Cả bốn lần làm hỏng, bộ test gốc vẫn xanh 4/4 (các tệp `evidence/02-mutation-original-C1..C4.txt`).
- Đã xử lý và kiểm lại ra sao: Chỉ sửa `tests/booking-rules.test.js`, không sửa mã ứng dụng (commit `049c961`). Bốn test mới gọi API thật, so sánh chặt mã trạng thái và kiểm tra dữ liệu trong danh sách sau khi gọi. Làm hỏng lại đúng bốn chỗ cũ: mỗi lần đúng test tương ứng đỏ, 3 test còn lại xanh (các tệp `evidence/04-mutation-fixed-C1..C4.txt`). Sau mỗi lần trả code về, `git status --short` rỗng; chạy lại `npm test` được 4/4 xanh.

## 5. Giải thích bằng lời của mình

- Test nào canh quy tắc, nó gửi gì và mong gì?
  - **C1:** gửi `POST /api/bookings` đặt trước phòng 1 ngày `2099-03-02` từ 09:00–10:00 (mong 201), rồi gửi lịch chồng 09:30–10:30 cùng phòng, cùng ngày (mong **409**). Sau đó gọi `GET /api/bookings` và mong ngày/phòng đó chỉ còn đúng một lịch 09:00–10:00, trạng thái `booked` — tức lịch cũ còn nguyên.
  - **C2:** gửi lịch ngày `2099-03-03` với `title: ''` (mong **400**), rồi gọi `GET /api/bookings` và mong không có bản ghi nào cho ngày đó — tức không lưu.
  - **C3:** gửi lịch ngày `2099-03-04`, `repeatWeekly: true`, `weeks: 13`, tiêu đề riêng `BTVN C3 - lặp 13 tuần` (mong **400**), rồi gọi `GET /api/bookings` và mong không có bản ghi nào mang tiêu đề đó — tức không lưu buổi nào.
  - **C4:** gửi lịch 09:00–10:00 ngày `2099-03-05` (mong 201), rồi gửi lịch liền kề 10:00–11:00 cùng phòng, cùng ngày (mong **201**). Sau đó gọi `GET /api/bookings` và mong có đủ hai khung giờ đã đặt.
- Bộ test còn chưa canh điều gì?
  - **C1:** mới thử lịch mới bắt đầu bên trong và kết thúc sau lịch cũ; chưa thử lịch mới nằm trọn trong lịch cũ, lịch mới bao trùm lịch cũ, trùng khít giờ, chồng từ phía trước, khác phòng, khác ngày, hoặc đặt lại đúng khung giờ của lịch đã hủy.
  - **C2:** mới thử `title: ''`; chưa thử tiêu đề chỉ có khoảng trắng, thiếu hẳn `title`, thiếu `roomId`/`owner`/`date`/`startTime`/`endTime`, ngày sai định dạng, giờ kết thúc không sau giờ bắt đầu, hoặc phòng không tồn tại.
  - **C3:** mới thử đúng `weeks: 13`; chưa thử các biên hợp lệ `weeks: 2`, `weeks: 12`, các giá trị `1`, `0`, số âm, số không nguyên, hay trường hợp lặp hằng tuần bị trùng một phần và cách xử lý `skipConflicts`/hoàn tác giao dịch.
  - **C4:** mới thử đúng cặp liền kề 09:00–10:00 và 10:00–11:00; chưa thử các cặp liền kề khác, ca đặt lịch sau khi đã có nhiều lịch, hay các quy tắc giao diện trong `AGENTS.md`.
  - Ngoài bốn tiêu chí C1–C4, bộ test chưa canh hủy lịch (đổi trạng thái, mở lại khung giờ), đặt phòng không trùng giờ bình thường, dữ liệu trả về của API phòng, hay luồng giao diện.
