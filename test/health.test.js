import { test } from 'node:test';
import assert from 'node:assert/strict';
import { handler } from '../src/server.js';

test('GET /health returns 200 with status ok', () => {
  const req = {
    method: 'GET',
    url: '/health',
  };

  let status;
  let headers;
  let body;

  const res = {
    writeHead(s, h) {
      status = s;
      headers = h;
    },
    end(b) {
      body = b;
    },
  };

  handler(req, res);

  assert.equal(status, 200);
  assert.equal(headers['content-type'], 'application/json');
  assert.deepEqual(JSON.parse(body), { status: 'ok' });
});
