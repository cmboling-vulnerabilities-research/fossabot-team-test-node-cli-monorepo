import fetch from 'node-fetch';

// node-fetch@2.6.0 forwards configured headers (e.g. Authorization) across
// cross-origin redirects (CVE-2022-0235) and ignores `size` after a redirect
// (CVE-2020-15168).
async function get(url, ctx) {
  const res = await fetch(url, {
    headers: ctx.config?.fetch?.headers ?? {},
    follow: 10,
    size: ctx.config?.fetch?.maxBytes ?? 0,
  });
  if (!res.ok) throw new Error(`GET ${url} -> ${res.status}`);
  return res;
}

export async function fetchBuffer(url, ctx) {
  return (await get(url, ctx)).buffer();
}

export async function fetchText(url, ctx) {
  return (await get(url, ctx)).text();
}

export default { fetchBuffer, fetchText };
