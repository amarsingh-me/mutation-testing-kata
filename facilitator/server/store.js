import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { randomBytes } from 'node:crypto';

export const LANGUAGES = ['java', 'python', 'csharp', 'node'];
export const ID_PATTERN = /^[A-Za-z0-9_-]{2,32}$/;
export const HASH_PATTERN = /^[0-9a-f]{7,40}$/;

export class StoreError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

// Progress lives in memory and is written to `file` after every change.
// The write goes to a temp file that is then renamed over the real one,
// so a crash mid-write leaves the previous version intact.
//
// Invariant per pair: one submission per finished card, in card order, and
// unlocked = min(totalCards, submissions.length + 1). A pair is done once it
// has a submission for the last card.
export class Store {
  constructor(file, { totalCards, now = () => new Date() }) {
    this.file = file;
    this.totalCards = totalCards;
    this.now = now;
    this.state = { token: null, pairs: {} };
    if (existsSync(file)) this.state = JSON.parse(readFileSync(file, 'utf8'));
    this.state.pairs ??= {};
    if (!this.state.token) {
      this.state.token = randomBytes(12).toString('hex');
      this.save();
    }
  }

  get token() {
    return this.state.token;
  }

  save() {
    mkdirSync(dirname(this.file), { recursive: true });
    const tmp = `${this.file}.tmp`;
    writeFileSync(tmp, JSON.stringify(this.state, null, 2));
    renameSync(tmp, this.file);
  }

  find(id) {
    if (typeof id !== 'string') return undefined;
    return this.state.pairs[id.trim().toLowerCase()];
  }

  get(id) {
    const pair = this.find(id);
    if (!pair) throw new StoreError(404, 'Unknown pair ID. Register first.');
    return pair;
  }

  register(id, language) {
    id = typeof id === 'string' ? id.trim() : '';
    if (!ID_PATTERN.test(id)) {
      throw new StoreError(400, 'Pair ID must be 2–32 characters: letters, digits, - or _.');
    }
    if (!LANGUAGES.includes(language)) {
      throw new StoreError(400, `Language must be one of: ${LANGUAGES.join(', ')}.`);
    }
    if (this.find(id)) throw new StoreError(409, `Pair ID "${id}" is already taken.`);
    const at = this.now().toISOString();
    const pair = { id, language, registeredAt: at, lastSeen: at, unlocked: 1, submissions: [] };
    this.state.pairs[id.toLowerCase()] = pair;
    this.save();
    return pair;
  }

  // Presence only: kept in memory, persisted with the next real change.
  touch(id) {
    const pair = this.get(id);
    pair.lastSeen = this.now().toISOString();
    return pair;
  }

  isDone(pair) {
    return pair.submissions.length >= this.totalCards;
  }

  hashOwner(hash) {
    for (const pair of Object.values(this.state.pairs)) {
      for (const s of pair.submissions) {
        if (s.hash && (s.hash.startsWith(hash) || hash.startsWith(s.hash))) return pair;
      }
    }
    return undefined;
  }

  submit(id, rawHash) {
    const pair = this.get(id);
    const hash = typeof rawHash === 'string' ? rawHash.trim().toLowerCase() : '';
    if (!HASH_PATTERN.test(hash)) {
      throw new StoreError(400, 'That is not a commit hash. Paste 7–40 hex characters from `git log --oneline`.');
    }
    if (this.isDone(pair)) throw new StoreError(409, 'All cards are already unlocked and done.');
    const owner = this.hashOwner(hash);
    if (owner) {
      throw new StoreError(
        409,
        owner === pair
          ? 'You already used this commit. Commit your green for this rule, then paste the new hash.'
          : 'This commit hash was already submitted by another pair.',
      );
    }
    this.#advance(pair, { card: pair.unlocked, hash, at: this.now().toISOString() });
    return pair;
  }

  // Facilitator override: mark the current card done without a hash.
  unlock(id) {
    const pair = this.get(id);
    if (this.isDone(pair)) throw new StoreError(409, 'This pair has finished every card.');
    this.#advance(pair, { card: pair.unlocked, hash: null, manual: true, at: this.now().toISOString() });
    return pair;
  }

  // Facilitator override: undo the latest submission, so its hash can be sent again.
  relock(id) {
    const pair = this.get(id);
    if (pair.submissions.length === 0) throw new StoreError(409, 'This pair is already on card 1.');
    pair.submissions.pop();
    this.#sync(pair);
    this.save();
    return pair;
  }

  list() {
    return Object.values(this.state.pairs);
  }

  #advance(pair, submission) {
    pair.submissions.push(submission);
    pair.lastSeen = submission.at;
    this.#sync(pair);
    this.save();
  }

  #sync(pair) {
    pair.unlocked = Math.min(this.totalCards, pair.submissions.length + 1);
  }
}
