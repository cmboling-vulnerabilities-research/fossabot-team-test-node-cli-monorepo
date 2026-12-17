import undici from 'undici';

// undici@5.28.2: request()/fetch() are affected by the Proxy-Authorization
// redirect leak (CVE-2024-24758, CVE-2024-30260), weak multipart boundaries
// (CVE-2025-22150), lax integrity checks (CVE-2024-30261) and more.
export async function fetchBuffer(url, ctx) {
  const { statusCode, body } = await undici.request(url, {
    method: 'GET',
    headers: ctx.config?.fetch?.headers ?? {},
    maxRedirections: 10,
  });
  if (statusCode >= 400) throw new Error(`GET ${url} -> ${statusCode}`);
  return Buffer.from(await body.arrayBuffer());
}

export async function fetchText(url, ctx) {
  const res = await undici.fetch(url, {
    headers: ctx.config?.fetch?.headers ?? {},
    redirect: 'follow',
    integrity: ctx.config?.fetch?.integrity,
  });
  if (!res.ok) throw new Error(`GET ${url} -> ${res.status}`);
  return res.text();
}

export default { fetchBuffer, fetchText };
