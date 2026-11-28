import { test } from 'node:test';
import assert from 'node:assert/strict';
import { handler } from '../src/server.js';

test('GET /health returns 200 with status ok', () => {
  const req = {
    method: 'GET',
    url: '/health'
  };
  let statusCode;
  let responseBody;
  const res = {
    writeHead(status, headers) {
      statusCode = status;
    },
    end(body) {
      responseBody = JSON.parse(body);
    }
  };

  handler(req, res);

  assert.equal(statusCode, 200);
  assert.deepEqual(responseBody, { status: 'ok' });
});
