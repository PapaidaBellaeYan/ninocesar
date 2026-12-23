import test from 'node:test';
import assert from 'node:assert/strict';
import { trackGtagEvent } from './analytics';

test('trackGtagEvent does not throw when window is undefined', () => {
  const originalWindow = (globalThis as { window?: unknown }).window;
  delete (globalThis as { window?: unknown }).window;
  try {
    assert.doesNotThrow(() => trackGtagEvent('click_consultar_agenda'));
  } finally {
    if (originalWindow !== undefined) {
      (globalThis as { window?: unknown }).window = originalWindow;
    }
  }
});

test('trackGtagEvent does not throw when window.gtag is undefined', () => {
  const originalWindow = (globalThis as { window?: unknown }).window;
  (globalThis as { window?: unknown }).window = {};
  try {
    assert.doesNotThrow(() => trackGtagEvent('click_instagram_direct'));
  } finally {
    if (originalWindow !== undefined) {
      (globalThis as { window?: unknown }).window = originalWindow;
    } else {
      delete (globalThis as { window?: unknown }).window;
    }
  }
});

test('trackGtagEvent calls window.gtag with exact event signature', () => {
  const originalWindow = (globalThis as { window?: unknown }).window;
  const calls: unknown[][] = [];
  (globalThis as { window?: unknown }).window = {
    gtag: (...args: unknown[]) => {
      calls.push(args);
    },
  };

  try {
    trackGtagEvent('click_consultar_agenda');
    trackGtagEvent('click_instagram_direct');
    trackGtagEvent('generate_lead');

    assert.deepEqual(calls, [
      ['event', 'click_consultar_agenda'],
      ['event', 'click_instagram_direct'],
      ['event', 'generate_lead'],
    ]);
  } finally {
    if (originalWindow !== undefined) {
      (globalThis as { window?: unknown }).window = originalWindow;
    } else {
      delete (globalThis as { window?: unknown }).window;
    }
  }
});
