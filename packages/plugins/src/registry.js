import { createRegistry } from '@fossabot-test/shared';

// String-keyed plugin registry. Every entry is loaded lazily with a dynamic
// import(), so the concrete module behind a key is only known at runtime.
export const pluginRegistry = createRegistry('plugins', {
  'archive:auto': () => import('./archive/dispatch.js'),
  'archive:tar': () => import('./archive/tarPlugin.js'),
  'archive:zip': () => import('./archive/zipPlugin.js'),
  fetch: () => import('./fetch/index.js'),
  'fetch:node-fetch': () => import('./fetch/nodeFetchStrategy.js'),
  'fetch:follow-redirects': () => import('./fetch/redirectStrategy.js'),
  'fetch:undici': () => import('./fetch/undiciStrategy.js'),
  'manifest:xml': () => import('./manifest/xmlManifest.js'),
  'manifest:proto': () => import('./manifest/protoManifest.js'),
  'vcs:git': () => import('./vcs/gitPlugin.js'),
  'template:command': () => import('./template/templatePlugin.js'),
  'config:remote-include': () => import('./config/remoteIncludePlugin.js'),
});

// Maps a file name to the registry key that handles it.
export function keyForFile(file) {
  const lower = file.toLowerCase();
  if (/\.(tgz|tar\.gz|tar)$/.test(lower)) return 'archive:tar';
  if (lower.endsWith('.zip')) return 'archive:zip';
  if (lower.endsWith('.xml')) return 'manifest:xml';
  if (lower.endsWith('.proto')) return 'manifest:proto';
  return null;
}
