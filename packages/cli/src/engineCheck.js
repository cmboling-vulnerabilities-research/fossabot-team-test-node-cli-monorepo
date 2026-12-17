import semver from 'semver';

// The CLI pins its own (older) semver: semver@5.7.1, whose Range parsing is
// vulnerable to ReDoS (CVE-2022-25883, CVE-2026-137201). --engine is user input.
export function checkEngine(range = '>=20', version = process.version) {
  const current = semver.coerce(version);
  if (!semver.validRange(range)) throw new Error(`invalid --engine range: ${range}`);
  return { ok: semver.satisfies(current, range), current: current.version, range };
}
