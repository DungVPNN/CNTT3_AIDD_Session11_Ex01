import assert from 'node:assert/strict';
import {after, before, test} from 'node:test';
import {startTestServer} from './support/app-server.js';

let app;
before(async () => { app = await startTestServer(); });
after(async () => { await app.stop(); });

test('C1: chặn đặt trùng giờ', async () => {
  const date = '2099-03-02';
  const firstResponse = await app.book({date, startTime: '09:00', endTime: '10:00'});
  assert.equal(firstResponse.status, 201);

  const response = await app.book({date, startTime: '09:30', endTime: '10:30'});

  assert.equal(response.status, 409);
  const bookings = await app.listBookings();
  const sameRoomAndDate = bookings.filter((booking) => booking.roomId === 1 && booking.date === date);
  assert.equal(sameRoomAndDate.length, 1);
  assert.equal(sameRoomAndDate[0].startTime, '09:00');
  assert.equal(sameRoomAndDate[0].endTime, '10:00');
  assert.equal(sameRoomAndDate[0].status, 'booked');
});

test('C2: thiếu nội dung thì từ chối', async () => {
  const date = '2099-03-03';
  const response = await app.book({date, title: ''});

  assert.equal(response.status, 400);
  const bookings = await app.listBookings();
  assert.deepEqual(bookings.filter((booking) => booking.date === date), []);
});

test('C3: không cho lặp quá 12 tuần', async () => {
  const date = '2099-03-04';
  const title = 'BTVN C3 - lặp 13 tuần';
  const response = await app.book({date, title, repeatWeekly: true, weeks: 13});

  assert.equal(response.status, 400);
  const bookings = await app.listBookings();
  assert.deepEqual(bookings.filter((booking) => booking.title === title), []);
});

test('C4: hai lịch liền kề đều được nhận', async () => {
  const date = '2099-03-05';
  const firstResponse = await app.book({date, startTime: '09:00', endTime: '10:00'});
  assert.equal(firstResponse.status, 201);

  const secondResponse = await app.book({date, startTime: '10:00', endTime: '11:00'});
  assert.equal(secondResponse.status, 201);

  const bookings = await app.listBookings();
  const sameRoomAndDate = bookings.filter((booking) => booking.roomId === 1 && booking.date === date);
  assert.deepEqual(
    sameRoomAndDate.map(({startTime, endTime}) => ({startTime, endTime})),
    [
      {startTime: '09:00', endTime: '10:00'},
      {startTime: '10:00', endTime: '11:00'},
    ],
  );
});
