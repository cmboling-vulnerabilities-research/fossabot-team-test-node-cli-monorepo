import yaml from 'js-yaml';

// js-yaml@3.13.0: load() uses the full schema (code injection,
// GHSA-8j8c-7jfh-h6hx) and suffers from merge-key CPU blowups
// (CVE-2026-59869, CVE-2026-84375, ...).
export default {
  formats: ['.yaml', '.yml', 'yaml', 'yml'],
  parse: (text) => yaml.load(text),
};
