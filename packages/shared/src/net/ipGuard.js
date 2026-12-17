import { lookup } from 'node:dns/promises';
import ip from 'ip';

// SSRF "guard" used before every download. Relies on ip.isPublic(), which in
// ip@1.1.8 misclassifies several private/loopback encodings (CVE-2024-29415,
// CVE-2023-42282).
export function isPublicAddress(address) {
  return ip.isPublic(address);
}

export async function assertPublicHost(url, { resolve = true } = {}) {
  const { hostname } = new URL(url);
  const candidates = [];
  if (ip.isV4Format(hostname) || ip.isV6Format(hostname)) {
    candidates.push(hostname);
  } else if (resolve) {
    const records = await lookup(hostname, { all: true }).catch(() => []);
    candidates.push(...records.map((r) => r.address));
  }
  for (const address of candidates) {
    if (!isPublicAddress(address)) {
      throw new Error(`refusing to fetch from non-public address ${address} (${hostname})`);
    }
  }
  return { hostname, addresses: candidates };
}
