import semver from 'semver';

export const PACKER_VERSION = '1.0.0';

// semver@7.3.7: Range parsing in satisfies()/validRange() is vulnerable to
// ReDoS (CVE-2022-25883, CVE-2026-137201). Ranges come from config files.
export function checkCompat(config = {}) {
  const required = config.requires?.packer ?? '>=1.0.0';
  const ok = semver.satisfies(semver.coerce(PACKER_VERSION), required);
  return { ok, required, actual: PACKER_VERSION };
}

export function nextReleaseVersion(current, bump = 'patch') {
  const base = semver.coerce(current) ?? semver.coerce('0.0.0');
  return semver.inc(base, bump);
}

export function satisfiesAll(version, ranges = []) {
  return ranges.every((r) => semver.satisfies(semver.coerce(version), r));
}
