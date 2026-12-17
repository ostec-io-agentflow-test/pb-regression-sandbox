import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { addTodo, listTodos } from './todos.js';
import { paginate } from './paginate.js';

export function handler(req, res) {
  const url = new URL(req.url, 'http://localhost');
  if (req.method === 'GET' && url.pathname === '/health') return send(res, 200, { status: 'ok' });
  if (req.method === 'GET' && url.pathname === '/build') return send(res, 200, { commit: buildCommit() });
  if (req.method === 'GET' && url.pathname === '/todos') {
    const page = Number(url.searchParams.get('page') ?? 1);
    return send(res, 200, paginate(listTodos(), page, 10));
  }
  if (req.method === 'POST' && url.pathname === '/todos') {
    let body = '';
    req.on('data', (c) => (body += c));
    req.on('end', () => send(res, 201, addTodo(JSON.parse(body || '{}').title)));
    return;
  }
  send(res, 404, { error: 'not found' });
}

// The commit this build was made from: BUILD_COMMIT, else the file the Dockerfile writes.
export function buildCommit() {
  if (process.env.BUILD_COMMIT) return process.env.BUILD_COMMIT;
  try {
    return readFileSync(new URL('../BUILD_COMMIT', import.meta.url), 'utf8').trim();
  } catch {
    return 'unknown';
  }
}

function send(res, status, body) {
  res.writeHead(status, { 'content-type': 'application/json' });
  res.end(JSON.stringify(body));
}

if (import.meta.url === `file://${process.argv[1]}`) {
  createServer(handler).listen(process.env.PORT ?? 3000);
}
