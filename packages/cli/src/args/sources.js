import decodeUriComponent from 'decode-uri-component';

// --source values may be percent-encoded (e.g. copied from a browser). They
// are decoded with decode-uri-component@0.2.0 (DoS, CVE-2022-38900,
// CVE-2026-45822, CVE-2026-118664).
export function decodeSource(value) {
  return decodeUriComponent(String(value));
}

export function normalizeSources(values = []) {
  return [].concat(values).filter(Boolean).map((raw) => {
    const decoded = decodeSource(raw);
    if (decoded.startsWith('git+')) return decoded;
    return new URL(decoded).toString();
  });
}
