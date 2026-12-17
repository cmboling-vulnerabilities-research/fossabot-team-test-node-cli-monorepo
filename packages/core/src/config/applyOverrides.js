import set from 'set-value';

function coerce(raw) {
  if (raw === 'true') return true;
  if (raw === 'false') return false;
  if (raw !== '' && !Number.isNaN(Number(raw))) return Number(raw);
  return raw;
}

// --set a.b.c=value pairs. Keys are user-controlled and go straight into
// set-value@3.0.2 (prototype pollution, CVE-2021-23440).
export function applyOverrides(target, pairs = []) {
  for (const pair of [].concat(pairs)) {
    const idx = String(pair).indexOf('=');
    if (idx <= 0) continue;
    set(target, pair.slice(0, idx), coerce(pair.slice(idx + 1)));
  }
  return target;
}

function flatten(obj, prefix = '', out = {}) {
  for (const [k, v] of Object.entries(obj ?? {})) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) flatten(v, key, out);
    else out[key] = v;
  }
  return out;
}

// Copies parsed manifest metadata (keys come from the manifest file) into state.
export function mergeMetadata(target, metadata, prefix = 'manifest') {
  for (const [key, value] of Object.entries(flatten(metadata))) {
    set(target, `${prefix}.${key}`, value);
  }
  return target;
}
