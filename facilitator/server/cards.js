import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export const DEFAULT_CARDS_FILE = fileURLToPath(new URL('../RULE_CARDS.md', import.meta.url));

const CARD_HEADING = /^## String Calculator: Rule (\d+)\b(.*)$/;

export function loadCards(file = DEFAULT_CARDS_FILE) {
  return parseCards(readFileSync(file, 'utf8'));
}

// Returns the String Calculator cards in rule order: [{ number, title, html }].
export function parseCards(markdown) {
  const cards = [];
  for (const section of markdown.split(/^---\s*$/m)) {
    const lines = section.trim().split('\n');
    const match = lines[0]?.match(CARD_HEADING);
    if (!match) continue;
    cards.push({
      number: Number(match[1]),
      title: lines[0].slice(3).trim(),
      html: renderMarkdown(lines),
    });
  }
  return cards.sort((a, b) => a.number - b.number);
}

export function escapeHtml(text) {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

// `code` spans first, so asterisks inside code (e.g. `//[***]`) are never read as bold.
function renderInline(text) {
  return text
    .split(/(`[^`]*`)/)
    .map((part) =>
      part.startsWith('`') && part.endsWith('`') && part.length >= 2
        ? `<code>${escapeHtml(part.slice(1, -1))}</code>`
        : escapeHtml(part).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>'),
    )
    .join('');
}

function tableCells(line) {
  return line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((cell) => cell.trim());
}

function renderTable(rows) {
  const [header, , ...body] = rows; // second row is the |---|---| separator
  const th = tableCells(header).map((c) => `<th>${renderInline(c)}</th>`).join('');
  const trs = body
    .map((row) => `<tr>${tableCells(row).map((c) => `<td>${renderInline(c)}</td>`).join('')}</tr>`)
    .join('');
  return `<table><thead><tr>${th}</tr></thead><tbody>${trs}</tbody></table>`;
}

// Covers the subset RULE_CARDS.md uses: ## headings, paragraphs, **bold**, `code`, pipe tables.
function renderMarkdown(lines) {
  const out = [];
  let table = [];
  const flushTable = () => {
    if (table.length) out.push(renderTable(table));
    table = [];
  };
  for (const raw of lines) {
    const line = raw.trim();
    if (line.startsWith('|')) {
      table.push(line);
      continue;
    }
    flushTable();
    if (!line) continue;
    if (line.startsWith('## ')) out.push(`<h2>${renderInline(line.slice(3))}</h2>`);
    else out.push(`<p>${renderInline(line)}</p>`);
  }
  flushTable();
  return out.join('\n');
}
