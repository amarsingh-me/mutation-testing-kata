import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { networkInterfaces } from 'node:os';
import { fileURLToPath } from 'node:url';
import { timingSafeEqual } from 'node:crypto';
import { loadCards } from './cards.js';
import { Store, StoreError, LANGUAGES } from './store.js';

const ONLINE_WINDOW_MS = 30_000;
const MAX_BODY_BYTES = 10_000;
const PUBLIC_DIR = new URL('./public/', import.meta.url);
const PAGES = { '/': 'index.html', '/dashboard': 'dashboard.html' };

export function createApp({ store, cards, token, now = () => Date.now() }) {
  const cardByNumber = new Map(cards.map((c) => [c.number, c]));

  function participantView(pair) {
    return {
      id: pair.id,
      language: pair.language,
      unlocked: pair.unlocked,
      totalCards: cards.length,
      done: store.isDone(pair),
      submissions: pair.submissions,
      cards: cards.filter((c) => c.number <= pair.unlocked),
    };
  }

  function adminView(pair) {
    return {
      ...pair,
      done: store.isDone(pair),
      online: now() - Date.parse(pair.lastSeen) < ONLINE_WINDOW_MS,
      currentCard: cardByNumber.get(pair.unlocked)?.title,
    };
  }

  function isFacilitator(req) {
    const given = Buffer.from((req.headers.authorization ?? '').replace(/^Bearer\s+/i, ''));
    const expected = Buffer.from(token);
    return given.length === expected.length && timingSafeEqual(given, expected);
  }

  async function route(req, res, url) {
    const { pathname } = url;
    const method = req.method;

    if (method === 'GET' && PAGES[pathname]) {
      const html = readFileSync(new URL(PAGES[pathname], PUBLIC_DIR));
      return send(res, 200, html, 'text/html; charset=utf-8');
    }

    if (method === 'GET' && pathname === '/api/config') {
      return json(res, 200, { languages: LANGUAGES, totalCards: cards.length });
    }
    if (method === 'POST' && pathname === '/api/register') {
      const { id, language } = await readJson(req);
      return json(res, 201, participantView(store.register(id, language)));
    }
    if (method === 'POST' && pathname === '/api/login') {
      const { id } = await readJson(req);
      return json(res, 200, participantView(store.touch(id)));
    }
    if (method === 'GET' && pathname === '/api/me') {
      return json(res, 200, participantView(store.touch(req.headers['x-pair-id'])));
    }
    if (method === 'POST' && pathname === '/api/submit') {
      const { hash } = await readJson(req);
      return json(res, 200, participantView(store.submit(req.headers['x-pair-id'], hash)));
    }

    if (pathname.startsWith('/api/admin/')) {
      if (!isFacilitator(req)) return json(res, 401, { error: 'Wrong or missing facilitator token.' });
      if (method === 'GET' && pathname === '/api/admin/pairs') {
        return json(res, 200, { totalCards: cards.length, pairs: store.list().map(adminView) });
      }
      const action = pathname.match(/^\/api\/admin\/pairs\/([^/]+)\/(unlock|relock)$/);
      if (method === 'POST' && action) {
        const id = decodeURIComponent(action[1]);
        const pair = action[2] === 'unlock' ? store.unlock(id) : store.relock(id);
        return json(res, 200, adminView(pair));
      }
    }

    return json(res, 404, { error: 'Not found.' });
  }

  return createServer(async (req, res) => {
    try {
      await route(req, res, new URL(req.url, 'http://localhost'));
    } catch (err) {
      if (err instanceof StoreError) return json(res, err.status, { error: err.message });
      console.error(err);
      json(res, 500, { error: 'Server error.' });
    }
  });
}

function send(res, status, body, type) {
  res.writeHead(status, { 'content-type': type, 'cache-control': 'no-store' });
  res.end(body);
}

function json(res, status, body) {
  send(res, status, JSON.stringify(body), 'application/json; charset=utf-8');
}

async function readJson(req) {
  let size = 0;
  const chunks = [];
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY_BYTES) throw new StoreError(413, 'Request body too large.');
    chunks.push(chunk);
  }
  try {
    const body = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
    if (body && typeof body === 'object') return body;
  } catch {
    // fall through
  }
  throw new StoreError(400, 'Body must be a JSON object.');
}

function lanAddresses() {
  return Object.values(networkInterfaces())
    .flat()
    .filter((i) => i && i.family === 'IPv4' && !i.internal)
    .map((i) => i.address);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT ?? 3000);
  const dataFile = process.env.DATA_FILE ?? fileURLToPath(new URL('./data/progress.json', import.meta.url));
  const cards = loadCards();
  const store = new Store(dataFile, { totalCards: cards.length });
  const token = process.env.FACILITATOR_TOKEN || store.token;

  createApp({ store, cards, token }).listen(port, '0.0.0.0', () => {
    const hosts = ['localhost', ...lanAddresses()];
    console.log(`Kata progress server: ${cards.length} cards, ${store.list().length} pairs loaded from ${dataFile}`);
    console.log('\nParticipants open:');
    for (const h of hosts) console.log(`  http://${h}:${port}/`);
    console.log('\nFacilitator dashboard (keep this link to yourself):');
    console.log(`  http://localhost:${port}/dashboard?token=${token}\n`);
  });
}
