# Vulnerability inventory

> **INTENTIONALLY VULNERABLE.** Every third-party pin in this repo was chosen *because* it is affected
> by published advisories. This file is the ground truth for checking FOSSA fossabot's findings and
> upgrade PRs. Do not deploy anything from this repository.

Advisories were verified on 2026-12-16 against the GitHub Advisory Database
(`gh api "/advisories?ecosystem=npm&affects=<pkg>@<version>"`), then filtered so that only advisories
whose vulnerable range actually contains the pinned version are listed. Withdrawn advisories are excluded.

## Summary by package

| Workspace | Package | Advisories (C/H/M/L) | Highest fixed version needed | Vulnerable API reached | Calling file |
|---|---|---|---|---|---|
| packages/cli | `minimist@1.2.5` | 1 (1/0/0/0) | 1.2.6 | `minimist(argv)` | `packages/cli/src/args/parseArgs.js` |
| packages/cli | `yargs-parser@13.1.1` | 1 (0/0/1/0) | 13.1.2 | `yargsParser(argv, {dot-notation})` | `packages/cli/src/args/globals.js` |
| packages/cli | `semver@5.7.1` | 2 (0/1/1/0) | 5.7.3 | `semver.validRange` / `semver.satisfies` / `semver.coerce` (Range parsing) | `packages/cli/src/engineCheck.js` |
| packages/cli | `decode-uri-component@0.2.0` | 3 (0/2/1/0) | 0.5.1 | `decodeUriComponent(value)` | `packages/cli/src/args/sources.js` |
| packages/core | `semver@7.3.7` | 2 (0/1/1/0) | 7.8.6 | `semver.satisfies` / `semver.coerce` / `semver.inc` (Range parsing) | `packages/core/src/version/compat.js` |
| packages/core | `json5@2.2.1` | 1 (0/1/0/0) | 2.2.2 | `JSON5.parse` | `packages/core/src/config/parsers/json5Parser.js` |
| packages/core | `js-yaml@3.13.0` | 6 (0/4/2/0) | 3.15.2 | `yaml.load` (full schema) | `packages/core/src/config/parsers/yamlParser.js` |
| packages/core | `ini@1.3.5` | 1 (0/1/0/0) | 1.3.6 | `ini.parse` | `packages/core/src/config/parsers/iniParser.js` |
| packages/core | `set-value@3.0.2` | 1 (0/1/0/0) | 3.0.3 | `set(obj, userKey, value)` | `packages/core/src/config/applyOverrides.js` |
| packages/core | `shell-quote@1.7.2` | 3 (2/1/0/0) | 1.9.0 | `shellQuote.parse` / `shellQuote.quote` | `packages/core/src/exec/strategies.js` |
| packages/core | `cross-spawn@7.0.3` | 3 (1/2/0/0) | 7.1.1 | `spawn(file, args, opts)` | `packages/core/src/exec/runCommand.js` |
| packages/plugins | `tar@6.1.0` | 31 (1/26/4/0) | 8.0.2 | `tar.x({ file, cwd, onentry })` | `packages/plugins/src/archive/tarPlugin.js` |
| packages/plugins | `adm-zip@0.5.1` | 7 (0/5/2/0) | 0.6.1 | `new AdmZip(file).extractAllTo(dest, true)` | `packages/plugins/src/archive/zipPlugin.js` |
| packages/plugins | `node-fetch@2.6.0` | 2 (0/1/0/1) | 2.6.7 | `fetch(url, { headers, follow, size })` | `packages/plugins/src/fetch/nodeFetchStrategy.js` |
| packages/plugins | `follow-redirects@1.15.4` | 2 (0/0/2/0) | 1.16.0 | `https.get` / `http.get` with headers + redirects | `packages/plugins/src/fetch/redirectStrategy.js` |
| packages/plugins | `undici@5.28.2` | 21 (0/5/9/7) | 6.29.1 | `undici.request` (maxRedirections) / `undici.fetch` (integrity) | `packages/plugins/src/fetch/undiciStrategy.js` |
| packages/plugins | `xml2js@0.4.23` | 1 (0/0/1/0) | 0.5.0 | `xml2js.parseString` | `packages/plugins/src/manifest/xmlManifest.js` |
| packages/plugins | `protobufjs@6.11.2` | 15 (2/6/6/1) | 7.6.6 | `protobuf.parse(source)` (option handling -> util.setProperty) | `packages/plugins/src/manifest/protoManifest.js` |
| packages/plugins | `simple-git@3.15.0` | 7 (3/4/0/0) | 4.0.1 | `git.log(userOptions)` / `git.clone(remote, dest, userOptions)` / `git.fetch(userOptions)` | `packages/plugins/src/vcs/gitPlugin.js` |
| packages/shared | `glob-parent@5.1.1` | 1 (0/1/0/0) | 5.1.2 | `globParent(pattern)` | `packages/shared/src/fs/globRoot.js` |
| packages/shared | `ip@1.1.8` | 2 (0/1/0/1) | 1.1.9 (one advisory has **no** patched version) | `ip.isPublic(address)` | `packages/shared/src/net/ipGuard.js` |
| root (devDependencies, hoisted; used by packages/shared) | `tmp@0.2.1` | 2 (0/1/0/1) | 0.2.6 | `tmp.dirSync({ tmpdir, prefix, postfix })` | `packages/shared/src/fs/outputDir.js` |
| root (devDependencies, hoisted; used by packages/shared) | `word-wrap@1.2.3` | 1 (0/0/1/0) | 1.2.4 | `wrap(text, { width, indent })` | `packages/shared/src/text/wrapText.js` |

23 vulnerable pins (22 distinct packages; `semver` appears twice), 116 matching advisories in total.

## Advisories per package

### `minimist@1.2.5` (packages/cli)

Reached via `minimist(argv)` in `packages/cli/src/args/parseArgs.js`.

| GHSA | CVE | Severity | Affected range | First patched | Summary |
|---|---|---|---|---|---|
| GHSA-xvch-5gv4-984h | CVE-2021-44906 | critical | `>= 1.0.0, < 1.2.6` | 1.2.6 | Prototype Pollution in minimist |

### `yargs-parser@13.1.1` (packages/cli)

Reached via `yargsParser(argv, {dot-notation})` in `packages/cli/src/args/globals.js`.

| GHSA | CVE | Severity | Affected range | First patched | Summary |
|---|---|---|---|---|---|
| GHSA-p9pc-299p-vxgp | CVE-2020-7608 | medium | `>= 6.0.0, < 13.1.2` | 13.1.2 | yargs-parser Vulnerable to Prototype Pollution |

### `semver@5.7.1` (packages/cli)

Reached via `semver.validRange` / `semver.satisfies` / `semver.coerce` (Range parsing) in `packages/cli/src/engineCheck.js`.

| GHSA | CVE | Severity | Affected range | First patched | Summary |
|---|---|---|---|---|---|
| GHSA-c2qf-rxjj-qqgw | CVE-2022-25883 | high | `>= 2.0.0-alpha, < 5.7.2` | 5.7.2 | semver vulnerable to Regular Expression Denial of Service |
| GHSA-rfgr-cjwv-66j6 | CVE-2026-137201 | medium | `< 5.7.3` | 5.7.3 | node-semver has Regular Expression Denial of Service (ReDoS) in range parsing |

### `decode-uri-component@0.2.0` (packages/cli)

Reached via `decodeUriComponent(value)` in `packages/cli/src/args/sources.js`.

| GHSA | CVE | Severity | Affected range | First patched | Summary |
|---|---|---|---|---|---|
| GHSA-qr28-fpjm-wq7f | CVE-2026-118664 | high | `<= 0.5.0` | 0.5.1 | decode-uri-component vulnerable to denial of service via quadratic replacement of percent-encoded runs |
| GHSA-w573-4hg7-7wgq | CVE-2022-38900 | high | `< 0.2.1` | 0.2.1 | decode-uri-component vulnerable to Denial of Service (DoS) |
| GHSA-vcc3-ghjq-m6fr | CVE-2026-45822 | medium | `<= 0.4.2` | 0.5.0 | decode-uri-component: Denial of service via exponential decoding of malformed percent-encoded input |

### `semver@7.3.7` (packages/core)

Reached via `semver.satisfies` / `semver.coerce` / `semver.inc` (Range parsing) in `packages/core/src/version/compat.js`.

| GHSA | CVE | Severity | Affected range | First patched | Summary |
|---|---|---|---|---|---|
| GHSA-c2qf-rxjj-qqgw | CVE-2022-25883 | high | `>= 7.0.0, < 7.5.2` | 7.5.2 | semver vulnerable to Regular Expression Denial of Service |
| GHSA-rfgr-cjwv-66j6 | CVE-2026-137201 | medium | `>= 7.0.0, < 7.8.6` | 7.8.6 | node-semver has Regular Expression Denial of Service (ReDoS) in range parsing |

### `json5@2.2.1` (packages/core)

Reached via `JSON5.parse` in `packages/core/src/config/parsers/json5Parser.js`.

| GHSA | CVE | Severity | Affected range | First patched | Summary |
|---|---|---|---|---|---|
| GHSA-9c47-m6qq-7p4h | CVE-2022-46175 | high | `>= 2.0.0, < 2.2.2` | 2.2.2 | Prototype Pollution in JSON5 via Parse Method |

### `js-yaml@3.13.0` (packages/core)

Reached via `yaml.load` (full schema) in `packages/core/src/config/parsers/yamlParser.js`.

| GHSA | CVE | Severity | Affected range | First patched | Summary |
|---|---|---|---|---|---|
| GHSA-2883-xcg3-v3hh | CVE-2026-84375 | high | `>= 3.0.0, < 3.15.2` | 3.15.2 | js-yaml: maxTotalMergeKeys does not limit CPU use for empty merge sources |
| GHSA-5p4m-2wfm-xmqj | - | high | `>= 3.0.0, < 3.15.1` | 3.15.1 | JS-YAML: Quadratic CPU consumption in !!omap resolution (3.x and 4.x) — CVE-2026-59870 fix not backported |
| GHSA-52cp-r559-cp3m | CVE-2026-59869 | high | `>= 3.0.0, < 3.15.0` | 3.15.0 | js-yaml: YAML merge-key chains can force quadratic CPU consumption |
| GHSA-8j8c-7jfh-h6hx | - | high | `< 3.13.1` | 3.13.1 | Code Injection in js-yaml |
| GHSA-h67p-54hq-rp68 | CVE-2026-53550 | medium | `< 3.15.0` | 3.15.0 | JS-YAML: Quadratic-complexity DoS in merge key handling via repeated aliases |
| GHSA-mh29-5h37-fv8m | CVE-2025-64718 | medium | `< 3.14.2` | 3.14.2 | js-yaml has prototype pollution in merge (<<) |

### `ini@1.3.5` (packages/core)

Reached via `ini.parse` in `packages/core/src/config/parsers/iniParser.js`.

| GHSA | CVE | Severity | Affected range | First patched | Summary |
|---|---|---|---|---|---|
| GHSA-qqgx-2p2h-9c37 | CVE-2020-7788 | high | `< 1.3.6` | 1.3.6 | ini before 1.3.6 vulnerable to Prototype Pollution via ini.parse |

### `set-value@3.0.2` (packages/core)

Reached via `set(obj, userKey, value)` in `packages/core/src/config/applyOverrides.js`.

| GHSA | CVE | Severity | Affected range | First patched | Summary |
|---|---|---|---|---|---|
| GHSA-4jqc-8m5r-9rpr | CVE-2021-23440 | high | `>= 3.0.0, < 3.0.3` | 3.0.3 | Prototype Pollution in set-value |

### `shell-quote@1.7.2` (packages/core)

Reached via `shellQuote.parse` / `shellQuote.quote` in `packages/core/src/exec/strategies.js`.

| GHSA | CVE | Severity | Affected range | First patched | Summary |
|---|---|---|---|---|---|
| GHSA-w7jw-789q-3m8p | CVE-2026-9277 | critical | `>= 1.1.0, <= 1.8.3` | 1.8.4 | shell-quote quote() does not escape newlines in object .op values |
| GHSA-g4rg-993r-mgx7 | CVE-2021-42740 | critical | `>= 1.6.3, <= 1.7.2` | 1.7.3 | Improper Neutralization of Special Elements used in a Command in Shell-quote |
| GHSA-395f-4hp3-45gv | CVE-2026-13311 | high | `<= 1.8.4` | 1.9.0 | shell-quote: Quadratic-complexity Denial of Service in `parse()` (CWE-407) |

### `cross-spawn@7.0.3` (packages/core)

Reached via `spawn(file, args, opts)` in `packages/core/src/exec/runCommand.js`.

| GHSA | CVE | Severity | Affected range | First patched | Summary |
|---|---|---|---|---|---|
| GHSA-ghv9-86vm-4v8m | CVE-2026-137199 | critical | `>= 7.0.0, < 7.1.0` | 7.1.0 | cross-spawn: Command injection on Windows when spawning batch files |
| GHSA-w3gc-668g-rf8f | CVE-2026-137197 | high | `>= 7.0.0, < 7.1.1` | 7.1.1 | cross-spawn: Command injection on Windows when the command is not a plain program name or path |
| GHSA-3xgq-45jj-v275 | CVE-2024-21538 | high | `>= 7.0.0, < 7.0.5` | 7.0.5 | Regular Expression Denial of Service (ReDoS) in cross-spawn |

### `tar@6.1.0` (packages/plugins)

Reached via `tar.x({ file, cwd, onentry })` in `packages/plugins/src/archive/tarPlugin.js`.

| GHSA | CVE | Severity | Affected range | First patched | Summary |
|---|---|---|---|---|---|
| GHSA-23hp-3jrh-7fpw | CVE-2026-59873 | critical | `<= 7.5.18` | 7.5.19 | node-tar: Decompression/parse DoS via unlimited input |
| GHSA-5qxq-cgm8-6j7r | CVE-2026-140119 | high | `< 8.0.0` | 8.0.0 | node-tar async extract: deep symlink linkpath reaches quadratic getDirs, causing uncatchable heap-exhaustion DoS |
| GHSA-343g-5v7x-x325 | CVE-2026-140118 | high | `< 8.0.0` | 8.0.0 | node-tar: Uncapped linkpath drives quadratic getDirs in async path reservation causing uncatchable OOM DoS |
| GHSA-9239-v992-p74f | CVE-2026-140229 | high | `< 8.0.0` | 8.0.0 | node-tar: Denial of service via unbounded memory allocation bypassing maxDecompressionRatio |
| GHSA-xm6h-2993-3ch9 | CVE-2026-140230 | high | `< 8.0.0` | 8.0.0 | node-tar PathReservations.getDirs() quadratic memory amplification via unbounded symlink linkpath depth — uncatchable OOM process kill |
| GHSA-9hmx-4f52-v64x | CVE-2026-140231 | high | `< 8.0.0` | 8.0.0 | node-tar: Decompression within the ratio limit is buffered in memory without backpressure, and zero-size entries queue without bound |
| GHSA-wpwg-r92p-fjjh | CVE-2026-140234 | high | `< 8.0.0` | 8.0.0 | node-tar: Incomplete NUL-byte truncation in ustar, GNU, and PAX names causes name differentials and async crashes |
| GHSA-qv2w-fc3h-pm27 | CVE-2026-140236 | high | `< 8.0.0` | 8.0.0 | node-tar: Archive framing differential from PAX size still being applied to GNU/PAX meta entries via ReadEntry and related size/precedence inconsistencies |
| GHSA-mpg7-vg3p-wc3m | CVE-2026-140238 | high | `< 8.0.0` | 8.0.0 | node-tar: Newline injection in PAX extended-header records enables entry-attribute forgery (path overwrite → npm postinstall RCE on Windows) |
| GHSA-ffhw-4r4q-5cwv | CVE-2026-140239 | high | `< 8.0.0` | 8.0.0 | node-tar: Global PAX extended header injects attacker-controlled linkpath into tar.Parser entries, bypassing strict-mode validation |
| GHSA-7c32-79xj-j3jp | CVE-2026-140240 | high | `< 8.0.2` | 8.0.2 | node-tar: A small archive exhausts memory or CPU through path-reservation bookkeeping |
| GHSA-mhqm-9wj8-w7r4 | CVE-2026-140244 | high | `< 8.0.0` | 8.0.0 | node-tar: Symlink containment bypass via nested symlink + '..' (lexical linkpath check) |
| GHSA-hqgx-p3r3-2cfg | CVE-2026-140246 | high | `< 8.0.0` | 8.0.0 | node-tar: SymbolicLink extraction escapes the extraction directory on non-Windows hosts via a backslash separator differential |
| GHSA-gvrf-jx37-rjv5 | CVE-2026-140247 | high | `< 8.0.0` | 8.0.0 | node-tar: Symlink linkpath escape check is lexical: '..' after an in-archive symlink creates symlinks outside the extraction directory |
| GHSA-r292-9mhp-454m | CVE-2026-73566 | high | `<= 7.5.20` | 7.5.21 | node-tar: Uncontrolled recursion in mapHas/filesFilter allows uncatchable stack-overflow DoS via crafted long-path tar with member selection |
| GHSA-8x88-c5mf-7j5w | CVE-2026-59874 | high | `<= 7.5.17` | 7.5.18 | node-tar: Negative tar entry size causes infinite loop in archive replace |
| GHSA-9ppj-qmqm-q256 | CVE-2026-31802 | high | `<= 7.5.10` | 7.5.11 | node-tar Symlink Path Traversal via Drive-Relative Linkpath |
| GHSA-qffp-2rhf-9h96 | CVE-2026-29786 | high | `<= 7.5.9` | 7.5.10 | tar has Hardlink Path Traversal via Drive-Relative Linkpath |
| GHSA-83g3-92jg-28cx | CVE-2026-26960 | high | `< 7.5.8` | 7.5.8 | Arbitrary File Read/Write via Hardlink Target Escape Through Symlink Chain in node-tar Extraction |
| GHSA-34x7-hfp2-rc4v | CVE-2026-24842 | high | `< 7.5.7` | 7.5.7 | node-tar Vulnerable to Arbitrary File Creation/Overwrite via Hardlink Path Traversal |
| GHSA-r6q2-hw4h-h46w | CVE-2026-23950 | high | `<= 7.5.3` | 7.5.4 | Race Condition in node-tar Path Reservations via Unicode Ligature Collisions on macOS APFS |
| GHSA-8qq5-rm4j-mr97 | CVE-2026-23745 | high | `<= 7.5.2` | 7.5.3 | node-tar is Vulnerable to Arbitrary File Overwrite and Symlink Poisoning via Insufficient Path Sanitization |
| GHSA-9r2w-394v-53qc | CVE-2021-37701 | high | `>= 6.0.0, < 6.1.7` | 6.1.7 | Arbitrary File Creation/Overwrite via insufficient symlink protection due to directory cache poisoning using symbolic links |
| GHSA-qq89-hq3f-393p | CVE-2021-37712 | high | `>= 6.0.0, < 6.1.9` | 6.1.9 | Arbitrary File Creation/Overwrite via insufficient symlink protection due to directory cache poisoning using symbolic links |
| GHSA-5955-9wpr-37jh | CVE-2021-37713 | high | `>= 6.0.0, < 6.1.9` | 6.1.9 | Arbitrary File Creation/Overwrite on Windows via insufficient relative path sanitization |
| GHSA-3jfq-g458-7qm9 | CVE-2021-32804 | high | `>= 6.0.0, < 6.1.1` | 6.1.1 | Arbitrary File Creation/Overwrite due to insufficient absolute path sanitization |
| GHSA-r628-mhmh-qjhw | CVE-2021-32803 | high | `>= 6.0.0, < 6.1.2` | 6.1.2 | Arbitrary File Creation/Overwrite via insufficient symlink protection due to directory cache poisoning |
| GHSA-w8wr-v893-vjvp | CVE-2026-59871 | medium | `<= 7.5.17` | 7.5.18 | node-tar: Process crash via PAX numeric path type confusion |
| GHSA-gvwx-54wh-qm9j | CVE-2026-59875 | medium | `<= 7.5.16` | 7.5.17 | node-tar: Uncaught Exception DoS via NUL byte in PAX path/linkpath records |
| GHSA-vmf3-w455-68vh | CVE-2026-53655 | medium | `<= 7.5.15` | 7.5.16 | node-tar applies PAX size override to intermediary GNU long-name/long-link headers, causing tar parser interpretation differential (file smuggling) |
| GHSA-f5x3-32g6-xq36 | CVE-2024-28863 | medium | `< 6.2.1` | 6.2.1 | Denial of service while parsing a tar file due to lack of folders count validation |

### `adm-zip@0.5.1` (packages/plugins)

Reached via `new AdmZip(file).extractAllTo(dest, true)` in `packages/plugins/src/archive/zipPlugin.js`.

| GHSA | CVE | Severity | Affected range | First patched | Summary |
|---|---|---|---|---|---|
| GHSA-8238-w5pm-2374 | - | high | `<= 0.6.0` | 0.6.1 | adm-zip: Unhandled error event in async DEFLATE decompression crashes Node.js process (DoS) |
| GHSA-rcw4-f5rp-g42v | - | high | `<= 0.6.0` | 0.6.1 | adm-zip: Decompression-bomb protection (fix for CVE-2026-39244) can be bypassed by declaring uncompressed size as 0 |
| GHSA-j5f4-cc29-5x44 | CVE-2026-102282 | high | `<= 0.6.0` | 0.6.1 | adm-zip extraction preserves SUID/SGID bits from untrusted ZIPs -> local privilege escalation |
| GHSA-7q85-xj36-vmfc | CVE-2026-77301 | high | `< 0.6.1` | 0.6.1 | adm-zip: Uncontrolled memory allocation via the declared uncompressed size (DoS) |
| GHSA-xcpc-8h2w-3j85 | CVE-2026-39244 | high | `< 0.6.0` | 0.6.0 | adm-zip: Crafted ZIP file triggers 4GB memory allocation |
| GHSA-p634-w6r4-rjp2 | - | medium | `<= 0.6.0` | 0.6.1 | adm-zip: Duplicate ZIP entry names: getEntry() and extractAllTo() resolve to different content |
| GHSA-c6fg-446q-cg94 | - | medium | `<= 0.6.0` | 0.6.1 | adm-zip: getDataAsync() bypasses the maxOutputLength size guard enforced by the synchronous getData() path |

### `node-fetch@2.6.0` (packages/plugins)

Reached via `fetch(url, { headers, follow, size })` in `packages/plugins/src/fetch/nodeFetchStrategy.js`.

| GHSA | CVE | Severity | Affected range | First patched | Summary |
|---|---|---|---|---|---|
| GHSA-r683-j2x4-v87g | CVE-2022-0235 | high | `< 2.6.7` | 2.6.7 | node-fetch forwards secure headers to untrusted sites |
| GHSA-w7rc-rwvf-8q5r | CVE-2020-15168 | low | `>= 2.0.0, < 2.6.1` | 2.6.1 | The `size` option isn't honored after following a redirect in node-fetch |

### `follow-redirects@1.15.4` (packages/plugins)

Reached via `https.get` / `http.get` with headers + redirects in `packages/plugins/src/fetch/redirectStrategy.js`.

| GHSA | CVE | Severity | Affected range | First patched | Summary |
|---|---|---|---|---|---|
| GHSA-r4q5-vmmm-2653 | CVE-2026-40895 | medium | `<= 1.15.11` | 1.16.0 | follow-redirects leaks Custom Authentication Headers to Cross-Domain Redirect Targets |
| GHSA-cxjh-pqwp-8mfp | CVE-2024-28849 | medium | `<= 1.15.5` | 1.15.6 | follow-redirects' Proxy-Authorization header kept across hosts |

### `undici@5.28.2` (packages/plugins)

Reached via `undici.request` (maxRedirections) / `undici.fetch` (integrity) in `packages/plugins/src/fetch/undiciStrategy.js`.

| GHSA | CVE | Severity | Affected range | First patched | Summary |
|---|---|---|---|---|---|
| GHSA-2m5v-pch6-74hx | CVE-2026-109383 | high | `>= 4.0.0, < 6.29.1` | 6.29.1 | undici vulnerable to TLS certificate validation bypass via dropped tls options in Agent |
| GHSA-qrxm-fqhp-jwvm | CVE-2026-87018 | high | `>= 4.2.1, < 6.29.1` | 6.29.1 | undici vulnerable to Denial of Service via TLS 1.2 certificate-changing renegotiation |
| GHSA-vxpw-j846-p89q | CVE-2026-12151 | high | `< 6.27.0` | 6.27.0 | undici WebSocket client vulnerable to denial of service via fragment count bypass |
| GHSA-vrm6-8vpv-qv8q | CVE-2026-1526 | high | `< 6.24.0` | 6.24.0 | Undici has Unbounded Memory Consumption in WebSocket permessage-deflate Decompression |
| GHSA-v9p9-hfj2-hcw8 | CVE-2026-2229 | high | `< 6.24.0` | 6.24.0 | Undici has Unhandled Exception in WebSocket Client Due to Invalid server_max_window_bits Validation |
| GHSA-9fm3-97px-rjf6 | CVE-2026-109932 | medium | `>= 5.15.0, < 6.29.1` | 6.29.1 | undici WebSocket client vulnerable to Denial of Service via unbounded automatic PONG buffering |
| GHSA-m8rv-5g2x-5cg5 | CVE-2026-15157 | medium | `< 6.28.0` | 6.28.0 | undici vulnerable to CRLF Injection via blob-like body 'type' property |
| GHSA-v3r7-h72x-cjcm | CVE-2026-16729 | medium | `< 6.28.0` | 6.28.0 | undici vulnerable to cookie attribute injection via unsanitized domain and unparsed setCookie fields |
| GHSA-8xcm-r25x-g524 | CVE-2026-16728 | medium | `< 6.28.0` | 6.28.0 | undici vulnerable to downstream response desynchronization via retry interceptor |
| GHSA-p88m-4jfj-68fv | CVE-2026-9679 | medium | `< 6.27.0` | 6.27.0 | undici vulnerable to HTTP header injection via Set-Cookie percent-decoding |
| GHSA-4992-7rv2-5pvq | CVE-2026-1527 | medium | `< 6.24.0` | 6.24.0 | Undici has CRLF Injection in undici via `upgrade` option |
| GHSA-2mjp-6q6p-2qxm | CVE-2026-1525 | medium | `< 6.24.0` | 6.24.0 | Undici has an HTTP Request/Response Smuggling issue |
| GHSA-g9mf-h72j-4rw9 | CVE-2026-22036 | medium | `< 6.23.0` | 6.23.0 | Undici has an unbounded decompression chain in HTTP responses on Node.js Fetch API via Content-Encoding leads to resource exhaustion |
| GHSA-c76h-2ccp-4975 | CVE-2025-22150 | medium | `>= 4.5.0, < 5.28.5` | 5.28.5 | Use of Insufficiently Random Values in undici |
| GHSA-r53p-7pc4-xj5r | CVE-2026-18540 | low | `< 6.28.1` | 6.28.1 | undici vulnerable to downstream response splitting via retry interceptor |
| GHSA-g8m3-5g58-fq7m | CVE-2026-11525 | low | `< 6.27.0` | 6.27.0 | undici vulnerable to Set-Cookie SameSite attribute downgrade via permissive substring matching |
| GHSA-35p6-xmwp-9g52 | CVE-2026-6733 | low | `< 6.27.0` | 6.27.0 | undici vulnerable to HTTP response queue poisoning via keep-alive socket reuse |
| GHSA-cxrh-j4jr-qwg3 | CVE-2025-47279 | low | `< 5.29.0` | 5.29.0 | undici Denial of Service attack via bad certificate data |
| GHSA-9qxr-qj54-h672 | CVE-2024-30261 | low | `< 5.28.4` | 5.28.4 | Undici's fetch with integrity option is too lax when algorithm is specified but hash value is in incorrect |
| GHSA-m4v8-wqvr-p9f7 | CVE-2024-30260 | low | `< 5.28.4` | 5.28.4 | Undici's Proxy-Authorization header not cleared on cross-origin redirect for dispatch, request, stream, pipeline |
| GHSA-3787-6prv-h9w3 | CVE-2024-24758 | low | `<= 5.28.2` | 5.28.3 | Undici proxy-authorization header not cleared on cross-origin redirect in fetch |

### `xml2js@0.4.23` (packages/plugins)

Reached via `xml2js.parseString` in `packages/plugins/src/manifest/xmlManifest.js`.

| GHSA | CVE | Severity | Affected range | First patched | Summary |
|---|---|---|---|---|---|
| GHSA-776f-qx25-q3cc | CVE-2023-0842 | medium | `< 0.5.0` | 0.5.0 | xml2js is vulnerable to prototype pollution |

### `protobufjs@6.11.2` (packages/plugins)

Reached via `protobuf.parse(source)` (option handling -> util.setProperty) in `packages/plugins/src/manifest/protoManifest.js`.

| GHSA | CVE | Severity | Affected range | First patched | Summary |
|---|---|---|---|---|---|
| GHSA-xq3m-2v4x-88gg | CVE-2026-41242 | critical | `< 6.11.6` | 6.11.6 | protobufjs has an arbitrary code execution issue |
| GHSA-h755-8qp9-cq85 | CVE-2023-36665 | critical | `>= 6.10.0, < 6.11.4` | 6.11.4 | protobufjs Prototype Pollution vulnerability |
| GHSA-wcpc-wj8m-hjx6 | CVE-2026-48712 | high | `<= 7.6.0` | 7.6.1 | protobufjs: Denial of service through unbounded Any expansion during JSON conversion |
| GHSA-66ff-xgx4-vchm | CVE-2026-44293 | high | `<= 7.5.5` | 7.5.6 | protobuf.js: Code injection through bytes field defaults in generated toObject code |
| GHSA-75px-5xx7-5xc7 | CVE-2026-44291 | high | `<= 7.5.5` | 7.5.6 | protobuf.js: Code generation gadget after prototype pollution |
| GHSA-jvwf-75h9-cwgg | CVE-2026-44290 | high | `<= 7.5.5` | 7.5.6 | protobuf.js: Process-wide denial of service through unsafe option paths |
| GHSA-685m-2w69-288q | CVE-2026-44289 | high | `<= 7.5.5` | 7.5.6 | protobuf.js: Denial of service through unbounded protobuf recursion |
| GHSA-g954-5hwp-pp24 | CVE-2022-25878 | high | `>= 6.11.0, < 6.11.3` | 6.11.3 | Prototype Pollution in protobufjs |
| GHSA-vr58-973w-rrxh | CVE-2026-137194 | medium | `<= 7.6.5` | 7.6.6 | protobufjs: Unbounded recursion in Any.fromObject conversion |
| GHSA-f38q-mgvj-vph7 | CVE-2026-54269 | medium | `<= 7.6.2` | 7.6.3 | protobufjs : Schema-derived names can shadow runtime-significant properties |
| GHSA-jggg-4jg4-v7c6 | CVE-2026-45740 | medium | `<= 7.5.7` | 7.5.8 | protobufjs: Denial of Service via unbounded recursive JSON descriptor expansion |
| GHSA-2pr8-phx7-x9h3 | CVE-2026-44294 | medium | `<= 7.5.5` | 7.5.6 | protobuf.js: Denial of service from crafted field names in generated code |
| GHSA-fx83-v9x8-x52w | CVE-2026-44292 | medium | `<= 7.5.5` | 7.5.6 | protobuf.js: Prototype injection in generated message constructors |
| GHSA-q6x5-8v7m-xcrf | CVE-2026-44288 | medium | `<= 7.5.5` | 7.5.6 | protobufjs has overlong UTF-8 decoding |
| GHSA-85hq-9rm8-3w8q | CVE-2026-137193 | low | `<= 7.6.5` | 7.6.6 | protobufjs: Malformed protobuf input can be decoded across field and message boundaries |

### `simple-git@3.15.0` (packages/plugins)

Reached via `git.log(userOptions)` / `git.clone(remote, dest, userOptions)` / `git.fetch(userOptions)` in `packages/plugins/src/vcs/gitPlugin.js`.

| GHSA | CVE | Severity | Affected range | First patched | Summary |
|---|---|---|---|---|---|
| GHSA-x6jw-m9v5-85vh | CVE-2026-102828 | critical | `>= 3.15.0, < 4.0.1` | 4.0.1 | simple-git unsafe-operation guard does not block trailer command configuration |
| GHSA-r275-fr43-pm7q | CVE-2026-28292 | critical | `>= 3.15.0, < 3.32.3` | 3.32.3 | simple-git has blockUnsafeOperationsPlugin bypass via case-insensitive protocol.allow config key enables RCE |
| GHSA-9w5j-4mwv-2wj8 | CVE-2022-25860 | critical | `< 3.16.0` | 3.16.0 | Remote code execution in simple-git |
| GHSA-g4wm-2vf7-vfgr | CVE-2026-102826 | high | `<= 3.36.0` | 4.0.0 | simple-git allows command execution through unblocked Git configuration includes |
| GHSA-858h-whjf-mvg5 | CVE-2026-102827 | high | `<= 3.36.0` | 4.0.0 | simple-git: unsafe-operations plugin bypass via git long-option abbreviation (--receive-p/--exe) -> command execution (residual of CVE-2026-28291) |
| GHSA-hffm-xvc3-vprc | CVE-2026-6951 | high | `< 3.36.0` | 3.36.0 | simple-git is vulnerable to Remote Code Execution |
| GHSA-jcxm-m3jx-f287 | CVE-2026-28291 | high | `< 3.32.0` | 3.32.0 | simple-git Affected by Command Execution via Option-Parsing Bypass |

### `glob-parent@5.1.1` (packages/shared)

Reached via `globParent(pattern)` in `packages/shared/src/fs/globRoot.js`.

| GHSA | CVE | Severity | Affected range | First patched | Summary |
|---|---|---|---|---|---|
| GHSA-ww39-953v-wcq6 | CVE-2020-28469 | high | `>= 4.0.0, < 5.1.2` | 5.1.2 | glob-parent vulnerable to Regular Expression Denial of Service in enclosure regex |

### `ip@1.1.8` (packages/shared)

Reached via `ip.isPublic(address)` in `packages/shared/src/net/ipGuard.js`.

| GHSA | CVE | Severity | Affected range | First patched | Summary |
|---|---|---|---|---|---|
| GHSA-2p57-rm9w-gvfp | CVE-2024-29415 | high | `<= 2.0.1` | **none** | ip SSRF improper categorization in isPublic |
| GHSA-78xj-cgh5-2h22 | CVE-2023-42282 | low | `< 1.1.9` | 1.1.9 | NPM IP package incorrectly identifies some private IP addresses as public |

### `tmp@0.2.1` (root (devDependencies, hoisted; used by packages/shared))

Reached via `tmp.dirSync({ tmpdir, prefix, postfix })` in `packages/shared/src/fs/outputDir.js`.

| GHSA | CVE | Severity | Affected range | First patched | Summary |
|---|---|---|---|---|---|
| GHSA-ph9p-34f9-6g65 | CVE-2026-44705 | high | `< 0.2.6` | 0.2.6 | tmp has Path Traversal via unsanitized prefix/postfix that enables directory escape |
| GHSA-52f5-9888-hmc6 | CVE-2025-54798 | low | `<= 0.2.3` | 0.2.4 | tmp allows arbitrary temporary file / directory write via symbolic link `dir` parameter |

### `word-wrap@1.2.3` (root (devDependencies, hoisted; used by packages/shared))

Reached via `wrap(text, { width, indent })` in `packages/shared/src/text/wrapText.js`.

| GHSA | CVE | Severity | Affected range | First patched | Summary |
|---|---|---|---|---|---|
| GHSA-j8xg-fqg3-53r7 | CVE-2023-26115 | medium | `< 1.2.4` | 1.2.4 | word-wrap vulnerable to Regular Expression Denial of Service |

## `npm audit --package-lock-only` (run 2026-12-16)

npm groups advisories per *package*, so its counts are package counts, not advisory counts.

| Severity | Packages |
|---|---|
| critical | 6 |
| high | 13 |
| moderate | 6 |
| low | 0 |
| info | 0 |
| **total** | **25** |

Transitive packages that npm audit also flags (not pinned directly): `@fastify/busboy` (high, via undici), `glob` (moderate, via tmp), `rimraf` (moderate, via tmp).

Packages where npm reports the fix as a semver-major bump: `adm-zip` -> 0.6.1, `decode-uri-component` -> 0.5.1, `protobufjs` -> 8.8.1, `tar` -> 7.5.24, `xml2js` -> 0.6.2. `ip` has no fix available.

## Candidates evaluated but not used

- `ansi-regex@5.0.0` (CVE-2021-3807) and `async@2.6.3` (CVE-2021-43138) are confirmed vulnerable but were left out to keep the dependency count near the 15-20 target.
