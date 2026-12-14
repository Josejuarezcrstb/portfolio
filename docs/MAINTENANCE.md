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

## Release 01 preparation through 01C.1

The 01–05C measurements above remain historical baselines. MAINTENANCE 06 added governance,
this record and the debt register at `ee2c47956b2c1426047a79ddd34af474d660a4b9`.

| Phase | Evidence and outcome |
|---|---|
| RELEASE 01A | Read-only review reconciled 12 maintenance commits against the original main baseline. The cumulative diff covered 71 files. No unintended professional content changes were identified. |
| RELEASE 01B.1 | On 2026-12-13, npm reported four moderate transitive findings across production and development, matching 03B. No high or critical findings were reported. |
| RELEASE 01B.1.1 | `794858d6eb6bfe62d9a005ca8ce5051b91c99112` updated only the lockfile. Clean installation, tree checks and local CI passed. Rendered article content and structure matched for four blog posts and one project. |
| RELEASE 01B.2 | `fd6c7964f2ad87643dc1211dc35885029fbea588` aligned the production origin, public access and personal metadata. Local CI passed. After correcting the work listing URL, targeted lint, formatting and the final production build passed with unchanged routes. |
| RELEASE 01C.1 | The Project Owner accepted the local production preview of `fd6c796` on 2026-12-14. All 16 manual checks passed with zero reported defects or observations, covering desktop and mobile navigation, themes, content, media, interactions, external links, CV access and public access. |

### Security snapshot

The 01B.1.1 remediation advanced @humanfs/node to 0.16.8, ajv to 6.14.0,
mdast-util-to-hast to 13.2.1 and yaml to 2.8.3. Required development resolutions
included @humanfs/core 0.19.2 and @humanfs/types 0.15.0. Direct dependencies stayed
at 13 production and 10 development. The **2026-12-13 post-remediation npm audit
reported zero vulnerabilities** across both trees. This point-in-time result expires
as evidence of current risk when advisories or dependency resolutions change.

### Configuration acceptance boundary

Local checks verified ten public content pages without password prompts. The former
template route reached missing-content handling. Generated Open Graph, Twitter and
structured-data URLs used `https://josejuarez-portafolio.vercel.app`. The sitemap had
ten content URLs, robots referenced that sitemap and the RSS feed parsed with four
article links. Existing canonical-link behavior was preserved. The accepted native image
warning remained, with zero ESLint errors and no Turbopack tracing warnings.

### RELEASE 01C.2 owner confirmations

The Project Owner confirmed that Vercel is connected to `Josejuarezcrstb/portfolio`,
uses `main` for production and serves the current public deployment at
`https://josejuarez-portafolio.vercel.app/`. A previous successful deployment is
available for rollback. The owner accepted residual historical GPS metadata risk
and requires preservation of existing Git history. No historical removal is claimed.

Merging into `main` may automatically deploy to production. Merge authorization must
explicitly include that consequence and the owner must authorize deployment before
the merge proceeds. At 01C.2, deployment and hosted smoke testing were still
pending. Hosting settings and rollback availability are owner-confirmed. Local checks
did not establish hosted CI results or exercise rollback. See the
[register](TECHNICAL_DEBT.md) for the applicable decisions.

## RELEASE 01D — Production closure

**RELEASE 01 is technically complete and accepted by the Project Owner.**

### RELEASE 01C.3A — Integrated pull request

[PR #1](https://github.com/Josejuarezcrstb/portfolio/pull/1) proposed merging
`maintenance/code-optimization` at `2638d77b3c28daaf927ab2a806181ff39415d27a`
into `main` at `3e625af7470be832657d6fa13fbd40a01d52ab3c`. Both hosted checks
passed (Vercel and Vercel Preview Comments).

### RELEASE 01C.3B — Merge and deployment

The Project Owner explicitly authorized the merge and automatic production deployment.
Merge commit `e539e17beeebd6aaee2d7ed90b28eb693b0e84f0` preserved all 15 individual
commits. Its tree matched the approved candidate. Vercel successfully deployed this
merge as [7TYjCNWk3YLLcgMezcAHAMuw2A2u](https://vercel.com/josejuarezcrstbs-projects/portfolio/7TYjCNWk3YLLcgMezcAHAMuw2A2u)
to [production](https://josejuarez-portafolio.vercel.app/).

The [previous successful deployment](https://portfolio-qwztinuc7-josejuarezcrstbs-projects.vercel.app)
corresponds to the pre-merge `main` commit. It was available for recovery.
No rollback was performed.

### RELEASE 01C.3C — Hosted acceptance

Anonymous HTTPS smoke tests passed for Home, About, Work, Blog, Gallery and one
project and article each. Profile and project images, the CV PDF, metadata, generated
social image, sitemap, robots and RSS checks passed.

Following 16/16 local preview checks, the Project Owner passed 6/6 hosted checks
covering desktop navigation, mobile navigation and responsive layout, buttons, links
and CV download, light/dark switching, theme persistence after refresh and absence
of unexpected application errors in the DevTools Console. The owner reported no
observations or production regressions.
