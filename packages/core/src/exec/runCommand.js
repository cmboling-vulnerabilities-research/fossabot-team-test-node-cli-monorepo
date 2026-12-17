import spawn from 'cross-spawn';
import { createLogger } from '@fossabot-test/shared';
import { plan } from './strategies.js';

const log = createLogger('exec');
export const DEFAULT_COMMAND = 'node --version';

// cross-spawn@7.0.3: argument escaping ReDoS (CVE-2024-21538) and Windows
// command injection (CVE-2026-137197, CVE-2026-137199).
export function runCommand(command = DEFAULT_COMMAND, { strategy, env = {}, cwd = process.cwd() } = {}) {
  const { file, args, options } = plan(command, { strategy, env });
  log.info('spawn', { file, args, strategy: strategy ?? 'argv' });
  return new Promise((resolve, reject) => {
    const child = spawn(file, args, { cwd, env: { ...process.env, ...env }, ...options });
    let stdout = '';
    let stderr = '';
    child.stdout?.on('data', (d) => (stdout += d));
    child.stderr?.on('data', (d) => (stderr += d));
    child.on('error', reject);
    child.on('close', (code) => resolve({ code, stdout: stdout.trim(), stderr: stderr.trim() }));
  });
}
