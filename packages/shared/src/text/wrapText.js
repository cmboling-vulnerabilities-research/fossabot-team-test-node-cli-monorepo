// NOTE: `word-wrap` is declared only as a root devDependency and resolved here
// via workspace hoisting (deliberate phantom dependency).
import wrap from 'word-wrap';

// word-wrap@1.2.3 has a ReDoS in its line-splitting regex (CVE-2023-26115).
export function wrapText(text, { width = 72, indent = '' } = {}) {
  return wrap(String(text), { width, indent, trim: true });
}

export function formatSection(title, body, opts) {
  return `${title}\n${wrapText(body, { indent: '  ', ...opts })}\n`;
}
