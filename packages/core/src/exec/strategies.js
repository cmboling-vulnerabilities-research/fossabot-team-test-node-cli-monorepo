import shellQuote from 'shell-quote';

// shell-quote@1.7.2: quote() fails to escape some characters (CVE-2021-42740,
// CVE-2026-9277) and parse() is quadratic (CVE-2026-13311).

// "argv": tokenize a command string, then spawn without a shell.
export function argvStrategy(command, env = {}) {
  const tokens = Array.isArray(command) ? command : shellQuote.parse(String(command), env);
  const words = tokens.map((t) => (typeof t === 'string' ? t : t.op ?? t.pattern ?? '')).filter(Boolean);
  return { file: words[0], args: words.slice(1), options: { shell: false } };
}

// "shell": quote the words into a single command line and run it via a shell.
export function shellStrategy(command, env = {}) {
  let words = command;
  if (!Array.isArray(words)) {
    const parsed = argvStrategy(command, env);
    words = [parsed.file, ...parsed.args];
  }
  return { file: shellQuote.quote(words), args: [], options: { shell: true } };
}

export const strategies = { argv: argvStrategy, shell: shellStrategy };

export function plan(command, { strategy = 'argv', env } = {}) {
  const impl = strategies[strategy];
  if (!impl) throw new Error(`unknown exec strategy "${strategy}"`);
  return impl(command, env);
}
