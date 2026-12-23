import test from 'node:test';
import assert from 'node:assert/strict';
import {
  toDateKey,
  getDemoReservedDates,
  getMonthGrid,
  shiftMonth,
  formatDateLongPT,
  formatDateShortPT,
  validatePreReservation,
  buildReservationInquiryText,
} from './calendarHelper';

test('getMonthGrid marks past dates disabled, reserved dates occupied, and future dates available', () => {
  const today = new Date(2026, 11, 22); // Dec 22, 2026
  const reserved = new Set([toDateKey(2026, 11, 26)]);
  const grid = getMonthGrid(2026, 11, today, reserved);

  const day21 = grid.find((c) => c?.day === 21);
  const day22 = grid.find((c) => c?.day === 22);
  const day26 = grid.find((c) => c?.day === 26);
  const day28 = grid.find((c) => c?.day === 28);

  assert.equal(day21?.status, 'past');
  assert.equal(day22?.status, 'available');
  assert.equal(day22?.isToday, true);
  assert.equal(day26?.status, 'reserved');
  assert.equal(day28?.status, 'available');
});

test('getDemoReservedDates returns 4 dates in current month and 3 in next month', () => {
  const today = new Date(2026, 11, 22); // Dec 22, 2026 (9 days remain)
  const reserved = getDemoReservedDates(today);

  const decKeys = Array.from(reserved).filter((k) => k.startsWith('2026-12-'));
  const janKeys = Array.from(reserved).filter((k) => k.startsWith('2027-01-'));

  assert.equal(decKeys.length, 4);
  assert.equal(janKeys.length, 3);
  assert.ok(decKeys.every((k) => k > '2026-12-22'));
});

test('shiftMonth navigates across year boundaries properly', () => {
  assert.deepEqual(shiftMonth(2026, 11, 1), { year: 2027, monthIndex: 0 });
  assert.deepEqual(shiftMonth(2026, 0, -1), { year: 2025, monthIndex: 11 });
});

test('formatDateLongPT and formatDateShortPT format Portuguese dates accurately', () => {
  assert.equal(formatDateLongPT('2026-12-25'), '25 de dezembro de 2026');
  assert.equal(formatDateShortPT('2026-12-25'), '25/12/2026');
});

test('validatePreReservation catches missing or invalid fields', () => {
  const errors = validatePreReservation({
    dateKey: '2026-12-28',
    nameOrEvent: '',
    cityState: 'S',
    format: 'Banda Completa',
    period: 'Noite',
    whatsapp: '123',
  });

  assert.ok(errors.nameOrEvent);
  assert.ok(errors.cityState);
  assert.ok(errors.whatsapp);
});

test('buildReservationInquiryText generates formal executive message without pentecostal jargon', () => {
  const text = buildReservationInquiryText({
    dateKey: '2026-12-28',
    nameOrEvent: 'Igreja Batista Central',
    cityState: 'São Paulo/SP',
    format: 'Banda Completa',
    period: 'Noite',
    whatsapp: '(11) 99999-8888',
  });

  assert.match(text, /28\/12\/2026/);
  assert.match(text, /Igreja Batista Central/);
  assert.match(text, /São Paulo\/SP/);
  assert.match(text, /Banda Completa/);
  assert.match(text, /Noite/);
  assert.doesNotMatch(text, /a paz|bênção|glória|aleluia/i);
});
