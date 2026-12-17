import { test } from 'node:test';
import assert from 'node:assert/strict';
import { handler } from '../src/server.js';

function call(method, path) {
  return new Promise((resolve) => {
    const res = {
      writeHead(status) { this.status = status; },
      end(body) { resolve({ status: this.status, body: JSON.parse(body) }); },
    };
    handler({ method, url: path }, res);
  });
}

test('health answers ok', async () => {
  assert.deepEqual(await call('GET', '/health'), { status: 200, body: { status: 'ok' } });
});

test('build reports the commit it was built from', async () => {
  process.env.BUILD_COMMIT = 'abc123';
  assert.deepEqual(await call('GET', '/build'), { status: 200, body: { commit: 'abc123' } });
  delete process.env.BUILD_COMMIT;
});
