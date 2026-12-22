import assert from 'node:assert/strict';
import { test } from 'node:test';
import { paginate } from './paginate.js';

test('returns the first 0-based page', () => {
  assert.deepEqual(paginate([1, 2, 3, 4, 5], 0, 2), [1, 2]);
});

test('returns the final partial page', () => {
  assert.deepEqual(paginate([1, 2, 3, 4, 5], 2, 2), [5]);
});
