import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, existsSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Store } from '../store.js';

let file;
const open = () => new Store(file, { totalCards: 3 });
const rejects = (fn, status) => assert.throws(fn, (err) => err.status === status);

beforeEach(() => {
  file = join(mkdtempSync(join(tmpdir(), 'kata-store-')), 'data', 'progress.json');
});

test('a new pair starts on card 1', () => {
  const pair = open().register('alpha', 'java');
  assert.equal(pair.unlocked, 1);
  assert.deepEqual(pair.submissions, []);
});

test('pair IDs are unique regardless of case', () => {
  const store = open();
  store.register('alpha', 'java');
  rejects(() => store.register('ALPHA', 'node'), 409);
  assert.equal(store.get(' Alpha ').id, 'alpha');
});

test('rejects bad IDs and unknown languages', () => {
  const store = open();
  rejects(() => store.register('a', 'java'), 400);
  rejects(() => store.register('has space', 'java'), 400);
  rejects(() => store.register('alpha', 'cobol'), 400);
});

test('a valid hash unlocks the next card; a bad one is rejected', () => {
  const store = open();
  store.register('alpha', 'java');
  rejects(() => store.submit('alpha', 'xyz'), 400);
  rejects(() => store.submit('alpha', 'abc12'), 400);
  const pair = store.submit('alpha', '  ABC1234 ');
  assert.equal(pair.unlocked, 2);
  assert.equal(pair.submissions[0].hash, 'abc1234');
  assert.equal(pair.submissions[0].card, 1);
});

test('a hash cannot be reused, in short or long form, by anyone', () => {
  const store = open();
  store.register('alpha', 'java');
  store.register('beta', 'node');
  store.submit('alpha', 'abc1234');
  rejects(() => store.submit('alpha', 'abc1234'), 409);
  rejects(() => store.submit('alpha', 'abc1234ff'), 409);
  rejects(() => store.submit('beta', 'abc1234'), 409);
});

test('submitting the last card marks the pair done and nothing more unlocks', () => {
  const store = open();
  store.register('alpha', 'java');
  for (const h of ['aaaaaaa', 'bbbbbbb', 'ccccccc']) store.submit('alpha', h);
  const pair = store.get('alpha');
  assert.equal(pair.unlocked, 3);
  assert.ok(store.isDone(pair));
  rejects(() => store.submit('alpha', 'ddddddd'), 409);
  rejects(() => store.unlock('alpha'), 409);
});

test('facilitator unlock skips a card; relock undoes the latest submission and frees its hash', () => {
  const store = open();
  store.register('alpha', 'java');
  store.unlock('alpha');
  assert.equal(store.get('alpha').unlocked, 2);
  assert.equal(store.get('alpha').submissions[0].hash, null);
  store.submit('alpha', 'abc1234');
  store.relock('alpha');
  assert.equal(store.get('alpha').unlocked, 2);
  store.submit('alpha', 'abc1234');
  store.relock('alpha');
  store.relock('alpha');
  rejects(() => store.relock('alpha'), 409);
});

test('progress and the token survive a restart', () => {
  const first = open();
  first.register('alpha', 'python');
  first.submit('alpha', 'abc1234');
  const second = open();
  assert.equal(second.token, first.token);
  assert.equal(second.get('alpha').unlocked, 2);
  assert.equal(second.get('alpha').submissions[0].hash, 'abc1234');
  assert.ok(!existsSync(`${file}.tmp`));
  assert.ok(JSON.parse(readFileSync(file, 'utf8')).pairs.alpha);
});
