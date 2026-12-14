# Portfolio development governance

## Authority and scope

The Project Owner decides scope, implementation acceptance, publication, merging and deployment.
The implementation agent inspects, implements and validates within the authorized scope.
An external review, a recommendation or a register entry does not authorize changes.
Task-specific approval applies within these rules. Changes to governance require separate
explicit authorization. If instructions materially conflict, identify the conflict and ask
the Project Owner to resolve it before proceeding with the affected work.

## Start each task

1. Read this file and the existing [Once UI development rules](.agents).
2. Identify the branch, HEAD, upstream and working-tree state. Use `git status -sb`,
   `git rev-parse HEAD` and the relevant upstream reference. Verify remote synchronization
   when required. Report discrepancies before relying on an approved baseline.
3. Confirm the task identifier, acceptance criteria, authorized files and actions, and
   exclusions. Honor existing authorization without asking for it again.
4. Inspect only relevant source, configuration, direct consumers and installed contracts.
   Check [exceptions and deferred work](docs/TECHNICAL_DEBT.md) for applicable constraints.
   Consult the [maintenance record](docs/MAINTENANCE.md) only when historical evidence is
   relevant. Verify current versions, branch names and checkpoints independently.

Use **MAINTENANCE** for technical optimization, dependency, tooling or governance work,
**FIX** for an identified defect, **FEATURE** for a functional enhancement and **CONTENT**
for professional information, articles, projects or portfolio copy. Give each task a distinct
scope and measurable acceptance criteria. Keep unrelated work separate unless explicitly approved.

## Workflow and authorization

1. Establish the baseline, including unrelated changes that must survive the task.
2. Diagnose the requirement and identify the evidence supporting action.
3. Define the smallest proposed scope, risks and validation plan.
4. Confirm the Project Owner has authorized implementation.
5. Implement the smallest appropriate change within that scope.
6. Validate proportionally to the regression risk.
7. Report actual changes, results and limitations for acceptance.
8. Obtain checkpoint authorization for the exact change set.
9. Commit only when authorized. Push only when authorized, to the specified destination.
10. Obtain separate authorization for merging and for deployment. Confirm publication
    authority before making any other external release.

A read-only diagnostic ends with its findings. It needs no implementation or release
checkpoint when no files change. Acceptance of findings alone does not grant permission
to implement them.

## Architecture and quality

Preserve the Next.js App Router, TypeScript, React, MDX and Once UI architecture.
Follow [.agents](.agents) for component selection, layout, tokens, responsive behavior,
accessibility and design. Prefer existing semantic primitives and supported framework APIs.
Check barrel exports, dynamic imports, MDX mappings, configuration switches and framework
entry points before declaring code unused. Preserve routes, metadata, accessibility,
responsive layouts, authentication and content unless the task explicitly changes them.

Avoid speculative abstractions, duplicate implementations, new dependencies and architectural
migrations. Check the installed component types and runtime behavior before introducing
compatibility workarounds. Document any approved exception and its revalidation trigger.

Use npm and the existing `package-lock.json`. For an authorized clean installation use
`npm ci`. Resolve approved dependency changes through npm and inspect the resulting lockfile
for unrelated version, integrity and classification changes. Keep unrelated formatting out
of the diff. Preserve ESLint rules, TypeScript strictness, security controls and validation
requirements. Never weaken checks to make a run pass. Suppressing a warning or error requires
explicit justification and Project Owner approval. Preserve accepted exceptions and revisit
them when affected dependencies or behavior change.

## Validation levels

Choose the minimum sufficient level for the actual risk and respect task-specific limits.
If adequate assurance needs work outside those limits, report the gap and request expanded scope.

- **V1 — Static.** Verify Git scope, including untracked files, and inspect the diff for
  unintended changes and whitespace issues. Check references, configuration consistency,
  documentation accuracy and internal links. Use deterministic asset, metadata or syntax
  comparisons where relevant.
- **V2 — Functional.** Run relevant lint, type and production checks. Prefer one local
  `npm run ci` when all three are needed. Use `npm run format:check` for a non-writing
  formatting check where applicable. Verify dependency compatibility, route inventories,
  generated outputs and targeted runtime interactions according to the task.
- **V3 — Visual and responsive.** Check affected views at relevant desktop and mobile
  sizes. Verify layout, keyboard and pointer interaction, focus, accessibility and responsive
  behavior. Record any outstanding Project Owner visual acceptance.

Apply additional risk-specific validation for authentication, security and architectural
changes. Include affected failure paths and access boundaries. Never claim a browser,
hosted CI or deployment check based on a local build alone.

## Efficient execution

Reuse relevant evidence and valid build artifacts after checking that they match the
baseline. Avoid repeated repository-wide inspections and successful checks unless a material
change invalidates the result. Prefer focused browser checks over exhaustive screenshots.
Do not install extra tools without justification and authorization. Avoid speculative
Lighthouse runs and bundle analysis. Keep temporary measurement artifacts outside the repository.

On failure, isolate the cause. By default, make at most one evidence-supported correction
attempt within scope and repeat only affected validation. Stop and report persistent blockers
or required out-of-scope changes. Efficiency never overrides necessary security, correctness
or regression checks.

## Git and release discipline

Use authorized development branches. Preserve unrelated staged, unstaged and untracked
work. Never commit directly to `main` without explicit authorization. Stage only approved
paths, using literal path handling for dynamic route names. Inspect the staged diff,
file statuses and statistics against the approved scope before committing. Use a descriptive
Conventional Commit message. Verify the resulting SHA, parent, branch and final status.
After an authorized push, confirm the upstream state.

Keep changes traceable to their task and parent checkpoint so they can be reviewed and
rolled back. Do not force-push, rewrite history or delete branches without explicit authorization.

## Public repository safeguards

Keep employer and client information confidential. Never add proprietary code, internal
architecture, private business rules or datasets, credentials, private screenshots or
restricted documentation. Use independently developed examples and appropriately licensed
public or synthetic data. Avoid exposing secrets, environment values or unnecessary personal
metadata in files, logs, issues or reports. Preserve [license](LICENSE) and attribution
requirements. Represent professional experience and project status accurately. Do not present
planned work, unverified results or unsupported professional claims as completed achievements.
Historical Git privacy remediation requires its own explicit authorization.

## Reporting

Keep reports concise. Identify authorized scope, actual modifications, validation performed
and results, blockers, limitations, unverified assumptions, deferred work and final Git status.
Separate deterministic comparisons, measured outcomes and expected benefits. Include units,
measurement conditions and variability for performance claims. State what remains unverified
and which decision, if any, requires Project Owner approval.
