# fossabot-team-test-node-cli-monorepo

> [!WARNING]
> **INTENTIONALLY VULNERABLE - FOR FOSSA FOSSABOT TESTING ONLY. DO NOT DEPLOY, PUBLISH OR REUSE.**
>
> Every third-party dependency here is pinned to a version with known advisories, and the code calls
> the vulnerable APIs on purpose so reachability analysis has something to find. Only run
> `npm install` in a throwaway environment. The full advisory list is in
> [VULNERABILITIES.md](VULNERABILITIES.md).

`fossabot-pack` is a fake "release / artifact packaging" CLI. It loads layered config
(JSON5 + YAML + INI with recursive includes), downloads sources, extracts nested tar/zip
archives, parses XML and `.proto` manifests, reads git metadata and runs a release command.
The point is not the features: the point is a deep, tangled call graph that crosses workspace
boundaries before it reaches each vulnerable function, so that fossabot's upgrade PRs have to
touch several `package.json` files and its reachability analysis has to follow real paths.

## Safety defaults

- No network calls at import time. Downloads only happen for `fetch` or configured `sources`;
  the default URL is `https://example.com/`. The example config has `sources: []`.
- The only spawned command by default is `node --version`.
- All writes go under the output dir (`./out` by default, or `--out <dir>`).
- No real credentials anywhere.

## Workspace layout

```
.
├── package.json              root: workspaces, devDependencies tmp@0.2.1 + word-wrap@1.2.3
├── package-lock.json         single lockfile for every workspace
├── .fossa.yml
├── VULNERABILITIES.md        advisory ground truth (GHSA/CVE/fixed versions)
├── examples/                 release.json5 -> base.yaml + overrides.ini (+ $include notes.yaml)
│   └── fixtures/             bundle.tgz (contains assets/inner.zip), standalone.zip, .xml, .proto
├── test/smoke.test.js
└── packages/
    ├── cli/      @fossabot-test/cli      bin + argument parsing + commands
    ├── core/     @fossabot-test/core     config loading, pipeline engine, exec, event listeners
    ├── plugins/  @fossabot-test/plugins  archive / fetch / manifest / vcs / template / config plugins
    └── shared/   @fossabot-test/shared   HOFs, event bus, registry factory, ip guard, fs/text utils
```

Internal dependency graph (no cycles at the package level; `plugins` re-enters `core` only
through the `ctx.host` callbacks and the shared event bus):

```
cli ──> core ──> plugins ──> shared
 │        └────────────────────^
 └──> plugins, shared
```

## Running

```bash
# in a disposable environment only
npm install
npm run cli -- help
npm run cli -- pack --config examples/release.json5 --out out
npm run cli -- pack --config examples/release.json5 --set release.bump=major --only config,inputs,extract,manifests
npm run cli -- extract examples/fixtures/bundle.tgz
npm run cli -- inspect examples/fixtures/artifact.proto --json
npm run cli -- exec --strategy shell -- node --version
npm run cli -- fetch https://example.com/ --strategy undici
npm test
```

## Call chains from the entrypoint to each vulnerable function

`[pkg]` marks the vulnerable third-party call. `⇄` marks mutual recursion. `~>` is an
EventEmitter hop on the shared bus. `=>` is dynamic dispatch through a string-keyed registry
(loaded with `import()`).

```
packages/cli/bin/fossabot-pack.js
└─ cli/src/main.js  main()
   ├─ args/parseArgs.js  parseArgs() ──────────────────────────────── minimist()          [minimist]
   ├─ engineCheck.js     checkEngine(--engine) ─────────── semver.validRange/satisfies    [semver@5.7.1]
   └─ commands/index.js  loadCommand(name) => shared createRegistry => import('./<cmd>.js')
      │
      ├─ help.js ─ shared formatSection() ─ wrapText() ────────────── wrap()              [word-wrap]
      │
      ├─ (every other command) context.js prepareContext()
      │   ├─ args/globals.js  parseGlobals(argv) ───────────────────── yargsParser()       [yargs-parser]
      │   ├─ args/sources.js  normalizeSources(--source) ───────────── decodeUriComponent() [decode-uri-component]
      │   ├─ core registerListeners()   (attaches listeners to shared bus)
      │   ├─ core createHost()          (exec / parseConfigText / extract callbacks for plugins)
      │   └─ core loadConfig()          (see CONFIG chain)
      │
      ├─ pack.js ─ core createPackPipeline().run(ctx)
      │   Pipeline.run ─ compose([traceMiddleware(withTrace), timeoutMiddleware(withTimeout)])
      │     ─ hooks.before ─ step fn ─ hooks.after ─ bus.emitAsync('step:after')
      │        ~> listeners 'step:after' ─ ctx.host.exec ─ (EXEC chain)
      │   ├─ step config ─── (CONFIG chain) ─ applyOverrides(--set) ──── set()             [set-value]
      │   │                  ~> 'config:loaded' ─ checkCompat ──────────── semver.satisfies [semver@7.3.7]
      │   ├─ step inputs ─── shared baseDirsFor() ─ globBase() ─────────── globParent()     [glob-parent]
      │   ├─ step sources ── => 'fetch' (FETCH chain)  |  'git+…' => 'vcs:git' cloneSource ─ git.clone(opts) [simple-git]
      │   ├─ step extract ── ctx.host.extract (ARCHIVE chain)
      │   ├─ step manifests  => 'manifest:xml'   inspect ─ parseXml ────── xml2js.parseString [xml2js]
      │   │                  => 'manifest:proto' inspect ─ parseProto ──── protobuf.parse   [protobufjs]
      │   │                  ~> 'manifest:parsed' ─ mergeMetadata ──────── set()            [set-value]
      │   │                                       ─ satisfiesAll ───────── semver.satisfies [semver@7.3.7]
      │   ├─ step vcs ────── => 'vcs:git' describe ─────────────────────── git.log(opts)    [simple-git]
      │   ├─ step release ── nextReleaseVersion ───────────────────────── semver.inc       [semver@7.3.7]
      │   │                  => 'template:command' runTemplate ─ ctx.host.exec ─ (EXEC chain, back in core)
      │   └─ step report ─── shared createScratchDir ───────────────────── tmp.dirSync()    [tmp]
      │                      shared formatSection ─ wrapText ───────────── wrap()           [word-wrap]
      ├─ extract.js ─ ctx.host.extract (ARCHIVE chain)
      ├─ fetch.js ─── => 'fetch' download (FETCH chain)
      ├─ inspect.js ─ => 'manifest:xml' | 'manifest:proto' (as above)
      └─ exec.js ──── ctx.host.exec (EXEC chain)

CONFIG chain (core, recursive, crosses into plugins and back):
  loadConfig ─ parseConfigText ─ parserFor(ext)  (strategy table)
     ├─ json5Parser.parse ──────────────────────────────────────────── JSON5.parse()       [json5]
     ├─ yamlParser.parse ───────────────────────────────────────────── yaml.load()         [js-yaml]
     └─ iniParser.parse ────────────────────────────────────────────── ini.parse()         [ini]
  ─ resolveIncludes ⇄ resolveNode ⇄ resolveInclude ⇄ loadConfig
       └─ { from: url } => plugins 'config:remote-include' include()
            ─ fetch/index fetchText [withCache ∘ withTrace ∘ withRetry ∘ withTimeout] (FETCH chain)
            ─ ctx.host.parseConfigText  ── back into core parseConfigText ─ resolveIncludes …

FETCH chain (plugins -> shared -> plugins):
  download / fetchText ─ shared assertPublicHost ─ isPublicAddress ─── ip.isPublic()       [ip]
  => 'fetch:node-fetch'       fetchBuffer/fetchText ────────────────── fetch()             [node-fetch]
  => 'fetch:follow-redirects' fetchBuffer ──────────────────────────── https.get()         [follow-redirects]
  => 'fetch:undici'           fetchBuffer / fetchText ──────────────── request() / fetch() [undici]
  ~> 'source:downloaded' ─ listener ─ ctx.host.extract (ARCHIVE chain)

ARCHIVE chain (plugins, recursive, fires core listeners):
  host.extract => 'archive:auto' extractAny => 'archive:tar' | 'archive:zip'
     ├─ tarPlugin.extract ──────────────────────────────────────────── tar.x()             [tar]
     ├─ zipPlugin.extract ──────────────────────────────────────────── extractAllTo()      [adm-zip]
     ├─ ~> 'archive:extracted' ─ core listener ─ runCommand (EXEC chain, hooks.postExtract)
     └─ extractNested ⇄ extractAny   (archives inside archives, up to depth 4)

EXEC chain (core):
  runCommand ─ strategies.plan(strategy)
     ├─ argvStrategy ───────────────────────────────────────────────── shellQuote.parse()  [shell-quote]
     ├─ shellStrategy ──────────────────────────────────────────────── shellQuote.quote()  [shell-quote]
     └─ spawn(file, args, opts) ───────────────────────────────────── crossSpawn()        [cross-spawn]
```

## Vulnerable dependencies by workspace

| Workspace | Package | Advisories | Fixed in (highest needed) | Vulnerable API | Called from |
|---|---|---|---|---|---|
| packages/cli | minimist@1.2.5 | 1 (critical) | 1.2.6 | `minimist()` | `packages/cli/src/args/parseArgs.js` |
| packages/cli | yargs-parser@13.1.1 | 1 | 13.1.2 | `yargsParser()` | `packages/cli/src/args/globals.js` |
| packages/cli | semver@5.7.1 | 2 | 5.7.3 | `validRange`/`satisfies` | `packages/cli/src/engineCheck.js` |
| packages/cli | decode-uri-component@0.2.0 | 3 | 0.5.1 | `decodeUriComponent()` | `packages/cli/src/args/sources.js` |
| packages/core | semver@7.3.7 | 2 | 7.8.6 | `satisfies`/`coerce`/`inc` | `packages/core/src/version/compat.js` |
| packages/core | json5@2.2.1 | 1 | 2.2.2 | `JSON5.parse` | `packages/core/src/config/parsers/json5Parser.js` |
| packages/core | js-yaml@3.13.0 | 6 | 3.15.2 | `yaml.load` | `packages/core/src/config/parsers/yamlParser.js` |
| packages/core | ini@1.3.5 | 1 | 1.3.6 | `ini.parse` | `packages/core/src/config/parsers/iniParser.js` |
| packages/core | set-value@3.0.2 | 1 | 3.0.3 | `set()` | `packages/core/src/config/applyOverrides.js` |
| packages/core | shell-quote@1.7.2 | 3 (2 critical) | 1.9.0 | `parse`/`quote` | `packages/core/src/exec/strategies.js` |
| packages/core | cross-spawn@7.0.3 | 3 (1 critical) | 7.1.1 | `spawn()` | `packages/core/src/exec/runCommand.js` |
| packages/plugins | tar@6.1.0 | 31 | 8.0.2 (major) | `tar.x()` | `packages/plugins/src/archive/tarPlugin.js` |
| packages/plugins | adm-zip@0.5.1 | 7 | 0.6.1 | `extractAllTo()` | `packages/plugins/src/archive/zipPlugin.js` |
| packages/plugins | node-fetch@2.6.0 | 2 | 2.6.7 | `fetch()` | `packages/plugins/src/fetch/nodeFetchStrategy.js` |
| packages/plugins | follow-redirects@1.15.4 | 2 | 1.16.0 | `https.get()` | `packages/plugins/src/fetch/redirectStrategy.js` |
| packages/plugins | undici@5.28.2 | 21 | 6.29.1 (major) | `request()`/`fetch()` | `packages/plugins/src/fetch/undiciStrategy.js` |
| packages/plugins | xml2js@0.4.23 | 1 | 0.5.0 | `parseString()` | `packages/plugins/src/manifest/xmlManifest.js` |
| packages/plugins | protobufjs@6.11.2 | 15 (2 critical) | 7.6.6 (major) | `protobuf.parse()` | `packages/plugins/src/manifest/protoManifest.js` |
| packages/plugins | simple-git@3.15.0 | 7 (3 critical) | 4.0.1 (major) | `git.log`/`git.clone`/`git.fetch` | `packages/plugins/src/vcs/gitPlugin.js` |
| packages/shared | glob-parent@5.1.1 | 1 | 5.1.2 | `globParent()` | `packages/shared/src/fs/globRoot.js` |
| packages/shared | ip@1.1.8 | 2 | 1.1.9 (CVE-2024-29415 has no fix) | `ip.isPublic()` | `packages/shared/src/net/ipGuard.js` |
| root (devDependency) | tmp@0.2.1 | 2 | 0.2.6 | `tmp.dirSync()` | `packages/shared/src/fs/outputDir.js` |
| root (devDependency) | word-wrap@1.2.3 | 1 | 1.2.4 | `wrap()` | `packages/shared/src/text/wrapText.js` |

Notes for fossabot testers:

- `semver` is declared twice at different vulnerable versions: `5.7.1` in `packages/cli` (hoisted
  to the root `node_modules`) and `7.3.7` in `packages/core` (nested under
  `packages/core/node_modules`). A correct fix touches both manifests.
- `tmp` and `word-wrap` are root **devDependencies** that `packages/shared` imports at runtime via
  workspace hoisting (a deliberate phantom dependency).
- Several fixes cross a semver-major boundary (`tar`, `undici`, `protobufjs`, `simple-git`,
  `adm-zip` 0.5 -> 0.6, `xml2js` 0.4 -> 0.5+), and `ip` has an advisory with no patched version.
