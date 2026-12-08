import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createApp } from '../server.js';
import { loadCards } from '../cards.js';
import { Store } from '../store.js';

let server, base;
const token = 'secret-token';

before(async () => {
  const cards = loadCards();
  const store = new Store(join(mkdtempSync(join(tmpdir(), 'kata-server-')), 'progress.json'), { totalCards: cards.length });
  server = createApp({ store, cards, token });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});

after(() => server.close());

async function call(path, { method = 'GET', body, headers = {} } = {}) {
  const res = await fetch(base + path, {
    method,
    headers: { 'content-type': 'application/json', ...headers },
    body: body && JSON.stringify(body),
  });
  return { status: res.status, body: await res.json().catch(() => null) };
}

test('participant flow: register, see card 1 only, unlock card 2 with a hash', async () => {
  const reg = await call('/api/register', { method: 'POST', body: { id: 'alpha', language: 'java' } });
  assert.equal(reg.status, 201);
  assert.deepEqual(reg.body.cards.map((c) => c.number), [1]);

  assert.equal((await call('/api/register', { method: 'POST', body: { id: 'ALPHA', language: 'java' } })).status, 409);

  const me = { 'x-pair-id': 'alpha' };
  assert.equal((await call('/api/submit', { method: 'POST', body: { hash: 'xyz' }, headers: me })).status, 400);
  const ok = await call('/api/submit', { method: 'POST', body: { hash: 'abc1234' }, headers: me });
  assert.equal(ok.status, 200);
  assert.deepEqual(ok.body.cards.map((c) => c.number), [1, 2]);
  assert.equal((await call('/api/submit', { method: 'POST', body: { hash: 'abc1234' }, headers: me })).status, 409);

  assert.equal((await call('/api/me', { headers: { 'x-pair-id': 'nobody' } })).status, 404);
  assert.equal((await call('/api/login', { method: 'POST', body: { id: 'Alpha' } })).body.unlocked, 2);
});

test('admin endpoints need the token and can unlock and relock', async () => {
  assert.equal((await call('/api/admin/pairs')).status, 401);
  assert.equal((await call('/api/admin/pairs', { headers: { authorization: 'Bearer wrong' } })).status, 401);

  const auth = { authorization: `Bearer ${token}` };
  const list = await call('/api/admin/pairs', { headers: auth });
  assert.equal(list.status, 200);
  const alpha = list.body.pairs.find((p) => p.id === 'alpha');
  assert.equal(alpha.online, true);
  assert.equal(alpha.unlocked, 2);

  assert.equal((await call('/api/admin/pairs/alpha/unlock', { method: 'POST', headers: auth })).body.unlocked, 3);
  assert.equal((await call('/api/admin/pairs/alpha/relock', { method: 'POST', headers: auth })).body.unlocked, 2);
  assert.equal((await call('/api/admin/pairs/ghost/unlock', { method: 'POST', headers: auth })).status, 404);
});

test('serves both pages', async () => {
  for (const path of ['/', '/dashboard']) {
    const res = await fetch(base + path);
    assert.equal(res.status, 200);
    assert.match(res.headers.get('content-type'), /text\/html/);
  }
});
