import { test } from 'node:test';
import assert from 'node:assert/strict';
import { handler } from '../src/server.js';

test('GET /health returns 200 with status ok', () => {
  const req = {
    method: 'GET',
    url: '/health',
  };
  let statusCode;
  let headers;
  let responseBody;
  const res = {
    writeHead(status, hdrs) {
      statusCode = status;
      headers = hdrs;
    },
    end(body) {
      responseBody = body;
    },
  };
  handler(req, res);
  assert.equal(statusCode, 200);
  assert.equal(headers['content-type'], 'application/json');
  assert.deepEqual(JSON.parse(responseBody), { status: 'ok' });
});
