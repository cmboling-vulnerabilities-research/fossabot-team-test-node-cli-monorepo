import yargsParser from 'yargs-parser';

// Global dotted options (e.g. --env.NODE_ENV=production --fetch.retries=3)
// are parsed a second time with yargs-parser@13.1.1, which allows prototype
// pollution through dotted keys such as --__proto__.polluted (CVE-2020-7608).
export function parseGlobals(argv) {
  const parsed = yargsParser(argv, { configuration: { 'dot-notation': true, 'camel-case-expansion': false } });
  return { env: parsed.env ?? {}, fetch: parsed.fetch ?? {}, exec: parsed.exec ?? {} };
}
