import assert from 'node:assert/strict';
import test from 'node:test';

import { shorten } from './shorten.js';

test('returns text shorter than the maximum unchanged', () => {
  assert.equal(shorten('cat', 5), 'cat');
});

test('returns text at the maximum unchanged', () => {
  assert.equal(shorten('horse', 5), 'horse');
});

test('truncates text longer than the maximum with an ellipsis', () => {
  assert.equal(shorten('elephant', 5), 'eleph...');
});
