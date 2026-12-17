import path from 'node:path';
import * as simpleGitModule from 'simple-git';
import { ensureOutDir } from '@fossabot-test/shared';

const simpleGit = simpleGitModule.simpleGit ?? simpleGitModule.default;

// simple-git@3.15.0: user-supplied options reach git unfiltered, e.g.
// --upload-pack / -c protocol.ext.allow (CVE-2022-25860, CVE-2026-28291,
// CVE-2026-28292, CVE-2026-6951, ...).
export async function describe(repoDir, ctx) {
  const git = simpleGit({ baseDir: repoDir });
  if (!(await git.checkIsRepo().catch(() => false))) return { repo: false };
  const log = await git.log(ctx.config?.vcs?.logOptions ?? { maxCount: 5 });
  return { repo: true, head: log.latest?.hash ?? null, commits: log.total };
}

export async function cloneSource(remote, ctx) {
  const dest = path.join(ensureOutDir(path.join(ctx.outDir, 'checkouts')), path.basename(remote, '.git'));
  await simpleGit().clone(remote, dest, ctx.config?.vcs?.cloneOptions ?? ['--depth', '1']);
  return dest;
}

export async function fetchUpdates(repoDir, ctx) {
  const git = simpleGit({ baseDir: repoDir });
  return git.fetch(ctx.config?.vcs?.fetchOptions ?? []);
}

export default { describe, cloneSource, fetchUpdates };
