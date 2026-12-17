import followRedirects from 'follow-redirects';

const { http, https } = followRedirects;

// follow-redirects@1.15.4 keeps Proxy-Authorization / custom auth headers when
// redirecting to another host (CVE-2024-28849, CVE-2026-40895).
export function fetchBuffer(url, ctx) {
  const client = url.startsWith('https:') ? https : http;
  return new Promise((resolve, reject) => {
    const req = client.get(url, { headers: ctx.config?.fetch?.headers ?? {}, maxRedirects: 10 }, (res) => {
      if (res.statusCode >= 400) {
        res.resume();
        reject(new Error(`GET ${url} -> ${res.statusCode}`));
        return;
      }
      const chunks = [];
      res.on('data', (c) => chunks.push(c));
      res.on('end', () => resolve(Buffer.concat(chunks)));
      res.on('error', reject);
    });
    req.on('error', reject);
  });
}

export async function fetchText(url, ctx) {
  return (await fetchBuffer(url, ctx)).toString('utf8');
}

export default { fetchBuffer, fetchText };
