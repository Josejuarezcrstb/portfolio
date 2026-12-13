# Portfolio maintenance record · 01–05C

## Executive summary

The approved maintenance series reduced tracked asset bytes by 89.17%, restored local CI
and narrowed the files traced for seven routes. In a separate local browser experiment,
preventing unsolicited CV prefetch reduced median home-page transfer by 13.04%.
Rendering medians were unchanged. The series ended at the 05B commit with a read-only
05C consolidation. See [governance](../AGENTS.md) for current procedures and the
[technical debt register](TECHNICAL_DEBT.md) for outstanding decisions.

## Chronology and Git checkpoints

The starting commit was `3e625af7470be832657d6fa13fbd40a01d52ab3c`. Each SHA below
identifies a completed checkpoint. Diagnostic phases without a commit are recorded separately.

| Phase | Commit SHA | Outcome |
|---|---|---|
| 01–02 | `2d33fbb22211fd806a59b504b8594b08f6976329` | Optimized ten JPEGs losslessly, removed avatar location metadata and deleted 20 approved resources including one optimized duplicate. |
| 03 | — | Diagnosed dependency, lockfile and tooling issues. |
| 03A including fixes 01–02 | `40a987a507629533d96b844c729ada718ec7332f` | Aligned framework packages, resolved the security build stop and consolidated Sharp. |
| 03B | `98602080730f38a4ae602e22966b992db3e249e2` | Restored ESLint with flat Next.js and TypeScript configuration. Kept Biome for formatting. Exposed existing lint errors. |
| 03B.1 | `ee96e64332d5e88c7254f41ad78a438cbc61bee5` | Resolved 20 errors and restored local CI. Warnings fell from 13 to 11. |
| 03B.2 | `89b49e39f7f9ce9951cc5ca22042bbb17ab973c6` | Removed ten more warnings, leaving the accepted Open Graph exception. |
| 03B.3 | `095d1f8873b89f6f3f28cc13851a9dc2afeefb12` | Formatted 16 files and checked code, rendered JSX text and configuration equivalence. |
| 03C | `ee175ea2636c26f199472c0eb7b0d426cafd3326` | Removed redundant cookie declarations and verified native types. |
| 04A–04A.1 | `4d8191e83a86bd3eddcd0729403d0d748785ded7` | Diagnosed broad tracing and restricted MDX lookup to two explicit roots. |
| 04B–04B.1 | `0a344cd8fee6efdd308aeb18042a8f1efb6dd2f6` | Deleted three obsolete stylesheets and removed redundant Header rules. |
| 04C–04C.1 | `76e43637917547d6805221adc03fc3f92e16622a` | Removed unused ProjectCard priority plumbing and ignored nested metadata declarations. |
| 04D | — | Closed configuration review without changes. |
| 05A | — | Collected nine local browser observations across three routes. |
| 05B | `1e155445b5d40c556e8444198768209f541db4be` | Disabled prefetch for the home CV link and verified intentional access. |
| 05C | — | Consolidated evidence without further implementation. |

## Structural results

Each row uses its own first applicable measurement. Counts refer to the working snapshot
or named validation results. Historical Git storage was not measured.

| Metric | Before | After | Reduction |
|---|---:|---:|---:|
| Tracked static resources | 32 | 12 | 20 (62.50%) |
| Tracked static bytes including app icon | 19,036,185 | 2,062,445 | 16,973,740 (89.17%) |
| Direct dependencies | 24 | 23 | 1 (4.17%) |
| ESLint errors | 20 | 0 | 20 (100%) |
| ESLint warnings | 13 | 1 | 12 (92.31%) |
| Files with formatting discrepancies | 16 | 0 | 16 (100%) |
| Turbopack filesystem tracing warnings | 2 | 0 | 2 (100%) |
| Unique project files in seven manifests | 87 | 7 | 80 (91.95%) |
| Unique project bytes in seven manifests | 2,760,842 | 19,829 | 2,741,013 (99.28%) |

The original ESLint configuration failed before source analysis. **03B was the first
operational ESLint baseline.** The final formatting check covered 55 files. Local
`npm run ci` ran ESLint, TypeScript and the production build successfully. Hosted GitHub
Actions results were not recorded. The 04B.1 and 04C.1 diffs removed 77 and 128 net
lines respectively, or 205 combined for those two changes only.

### Dependency reproducibility and historical audits

Once UI changed from a floating `latest` declaration resolving to 1.5.6 to an exact
1.8.5 pin. Next.js, MDX and the bundle analyzer aligned at 16.4.5. React and React DOM
resolved to 19.2.4. Both Sharp consumers shared 0.35.6. Clean npm installation and tree
checks passed. Removing lint-staged, adding eslint-config-next and removing @types/cookie
changed production/development counts from 14/10 to 13/10.

| npm audit category | Initial 03 | 03A final | Last authorized audit (03B) | Overall reduction |
|---|---:|---:|---:|---:|
| Critical | 2 | 0 | 0 | 2 (100%) |
| High | 13 | 0 | 0 | 13 (100%) |
| Moderate | 5 | 5 | 4 | 1 (20%) |
| Total | 20 | 5 | 4 | 16 (80%) |

These historical counts describe audit findings at the time of inspection. They do not
establish current vulnerability status or application-level exploitability.

### Preserved behavior

Production route inventories matched and static generation completed 20/20. The affected
traces were home, blog listing and detail, work listing and project detail, RSS and sitemap.
Each referenced the same project-file totals reported above, excluding dependencies and
generated output. All six MDX files remained traced. Tests exercised four blog posts and
one active project, missing slugs, ordering, serialized metadata and disk and memory caches.

Targeted checks covered theme hydration and switching, desktop and mobile Header placement,
unchanged carousel loading and equivalent SEO metadata across ten responses. The asset and
trace counts overlap. Adding their reductions would double-count files. Deployed package
size, deployment latency, server cost and runtime gains from structural changes were unmeasured.

## Local browser measurements

Headless Chromium 158 visited a local Next.js production server at 1440 × 900, DPR 1,
with browser cache disabled, origin storage cleared between navigations and no artificial
network or CPU throttling. Three runs per route used a five-second observation target
without scrolling or interaction. The 05B comparison repeated only home. Transfer uses
browser-reported encoded network bytes. Parentheses show observed ranges.

| 05A route | Transfer KiB | Requests | Median TTFB ms | Median FCP ms | Median LCP ms | CLS |
|---|---:|---:|---:|---:|---:|---:|
| `/` | 533.3 | 34 | 15.6 | 208 (180–636) | 208 (180–636) | 0.0527 |
| `/work` | 437.3 | 33 | 25.1 | 188 (136–220) | 524 (136–524) | 0 |
| `/work/projects/supply-chain-dashboard` | 434.2 | 31 | 14.5 | 164 (144–176) | 476 (380–564) | 0.0691 |

| Home metric | 05A | 05B | Reduction |
|---|---:|---:|---:|
| Median transfer | 546,091 B | 474,900 B | 71,191 B (13.04%) |
| Unsolicited CV requests per run | 1 | 0 | 1 (100%) |
| Unsolicited CV transfer | 71,199 B | 0 B | 71,199 B (100%) |
| Requests per run | 34 | 33 | 1 (2.94%) |
| Median FCP | 208 ms (180–636) | 208 ms (112–776) | 0 ms |
| Median LCP | 208 ms (180–636) | 208 ms (112–776) | 0 ms |
| CLS | 0.0527 | 0.0527 | 0 |

The PDF request and total-transfer difference are distinct measurements. A separate click
returned HTTP 200 with a PDF download and left home open. Home LCP identified footer text.
Some observation callbacks ran late. The small, variable sample supports no statistically
significant rendering claim. Real-user, mobile performance and deployed-network results
were not recorded.
