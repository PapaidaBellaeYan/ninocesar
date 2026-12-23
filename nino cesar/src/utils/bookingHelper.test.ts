import test from 'node:test';
import assert from 'node:assert/strict';
import { extractBookingIntent, buildDirectMessageTemplate, getInstagramDirectUrl } from './bookingHelper.ts';

test('getInstagramDirectUrl returns official instagram profile', () => {
  assert.equal(getInstagramDirectUrl(), 'https://www.instagram.com/cantorninocesar');
});

test('extractBookingIntent correctly identifies band format and date', () => {
  const result = extractBookingIntent('Gostaria de saber sobre Nino César e Banda Completa para o congresso em novembro em São Paulo');
  assert.equal(result.mentionsFormat, true);
  assert.equal(result.detectedFormat, 'Banda Completa');
  assert.equal(result.mentionsDate, true);
  assert.equal(result.mentionsLocation, true);
});

test('extractBookingIntent detects solo acoustic format', () => {
  const result = extractBookingIntent('Queremos formato solo para culto especial');
  assert.equal(result.mentionsFormat, true);
  assert.equal(result.detectedFormat, 'Solo / Playback');
});

test('buildDirectMessageTemplate formats clean message for Instagram Direct', () => {
  const template = buildDirectMessageTemplate({
    churchOrEvent: 'Congresso de Jovens',
    city: 'Belo Horizonte/MG',
    date: '15/10/2026',
    format: 'Banda Completa',
  });
  
  assert.match(template, /Cantor Nino César/);
  assert.match(template, /Belo Horizonte\/MG/);
  assert.match(template, /Congresso de Jovens/);
  assert.match(template, /Banda Completa/);
});
