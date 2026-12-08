import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadCards, parseCards } from '../cards.js';

test('loads the seven String Calculator cards from RULE_CARDS.md, in order', () => {
  const cards = loadCards();
  assert.deepEqual(cards.map((c) => c.number), [1, 2, 3, 4, 5, 6, 7]);
  assert.ok(cards.every((c) => c.title.startsWith('String Calculator: Rule')));
});

test('leaves out Password Validator cards', () => {
  assert.ok(!loadCards().some((c) => c.html.includes('Password')));
});

test('renders bold, code and tables, and does not read asterisks inside code as bold', () => {
  const [card] = parseCards(
    '## String Calculator: Rule 7\n\n**Bold <b>rule</b>.**\n\n| Input | Output |\n|---|---|\n| `add("//[***]\\n1***2")` | `3` |\n',
  );
  assert.match(card.html, /<h2>String Calculator: Rule 7<\/h2>/);
  assert.match(card.html, /<strong>Bold &lt;b&gt;rule&lt;\/b&gt;.<\/strong>/);
  assert.match(card.html, /<th>Input<\/th><th>Output<\/th>/);
  assert.match(card.html, /<td><code>add\(&quot;\/\/\[\*\*\*\]\\n1\*\*\*2&quot;\)<\/code><\/td>/);
});
