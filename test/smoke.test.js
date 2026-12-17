// Smoke tests. Requires `npm install` first (dependencies are intentionally
// vulnerable; only install in a disposable environment).
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const bin = path.join(root, 'packages/cli/bin/fossabot-pack.js');

function cli(...args) {
  const out = fs.mkdtempSync(path.join(os.tmpdir(), 'fossabot-pack-test-'));
  const res = spawnSync(process.execPath, [bin, ...args, '--out', out], { cwd: root, encoding: 'utf8' });
  return { ...res, out };
}

test('help lists every command', () => {
  const res = cli('help');
  assert.equal(res.status, 0, res.stderr);
  for (const name of ['pack', 'extract', 'fetch', 'inspect', 'exec']) assert.match(res.stdout, new RegExp(name));
});

test('template plugin renders placeholders', async () => {
  const { render } = await import('../packages/plugins/src/template/templatePlugin.js');
  assert.equal(render('v{{ version }} {{a.b}}', { version: '1.2.3', a: { b: 'x' } }), 'v1.2.3 x');
});

test('inspect parses the example proto manifest', () => {
  const res = cli('inspect', 'examples/fixtures/artifact.proto', '--json');
  assert.equal(res.status, 0, res.stderr);
  assert.equal(JSON.parse(res.stdout).package, 'fossabot.demo');
});

test('exec runs the harmless default command', () => {
  const res = cli('exec', '--json');
  assert.equal(res.status, 0, res.stderr);
  assert.match(JSON.parse(res.stdout).stdout, /^v\d+/);
});
