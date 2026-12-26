import test from 'node:test';
import assert from 'node:assert/strict';
import { overlaps } from './slots.mjs';

const slot = { start: 540, end: 600 };

test('partial overlap', () => {
  assert.equal(overlaps(slot, { start: 570, end: 630 }), true);
});

test('one slot contains the other', () => {
  assert.equal(overlaps(slot, { start: 555, end: 565 }), true);
});

test('a gap between slots', () => {
  assert.equal(overlaps(slot, { start: 615, end: 630 }), false);
});

test('back-to-back slots are allowed in either order', () => {
  const next = { start: 600, end: 660 };
  assert.equal(overlaps(slot, next), false);
  assert.equal(overlaps(next, slot), false);
});
