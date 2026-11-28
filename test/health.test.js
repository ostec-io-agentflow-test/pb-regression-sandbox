import { test } from 'node:test';
import assert from 'node:assert/strict';
import { handler } from '../src/server.js';

test('GET /health returns 200 with status ok', () => {
  const req = {
    method: 'GET',
    url: '/health',
  };
  const res = {
    writeHead: (status, headers) => {
      assert.equal(status, 200);
      assert.deepEqual(headers, { 'content-type': 'application/json' });
    },
    end: (body) => {
      assert.deepEqual(JSON.parse(body), { status: 'ok' });
    },
  };
  handler(req, res);
});
