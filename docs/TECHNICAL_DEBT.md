# Technical debt and deployment readiness

This register records decisions through [RELEASE 01C.2](MAINTENANCE.md). No entry
authorizes implementation, publication or deployment. Follow [repository governance](../AGENTS.md).
Keep IDs stable. When an item changes, record the decision, evidence and checkpoint.

**Accepted** means the current exception or limitation is understood. **Deferred** means
work remains open. **Revalidate** identifies a check due at the stated trigger. A trigger
does not grant permission to change files. Completed checks apply only to the recorded
checkpoint and environment. Pending decisions require Project Owner confirmation.

## Engineering exceptions and deferred work

| ID | Finding and location | Classification | Reason | Revalidation trigger | Recommended action |
|---|---|---|---|---|---|
| TD-01 | Native `<img>` in `src/app/api/og/generate/route.tsx` | Accepted | The single `@next/next/no-img-element` warning concerns server-rendered ImageResponse markup. Changing the renderer risks compatibility. | Next.js upgrade or OG renderer change | Verify generated image output and reassess the native element. Keep the warning visible. |
| TD-02 | Four moderate findings in `package-lock.json` at 03B and 01B.1 | Remediated 2026-12-13 | @humanfs/node and ajv affected development dependencies. mdast-util-to-hast and yaml were in the production tree. The 01B.1.1 audit at `794858d` reported zero findings after compatible updates. | Advisory change, dependency update or authorized security review | Reassess current advisories and reachability. Keep the dated audit as historical evidence. |
| TD-03 | CV Button in `src/app/page.tsx` | Revalidate | Once UI 1.8.5 forwards the typed `prefetch: false` spread to Next Link without declaring it on Button. This behavior may change. | Once UI, typed routes, Next.js or CTA changes | Check the installed contract, unsolicited requests, keyboard focus and intentional PDF access. Preserve other prefetch behavior. |
| TD-04 | `src/components/RouteGuard.tsx` and `src/app/layout.tsx` | Deferred | The initial spinner precedes route checks. Footer movement contributed 0.0527 CLS on home and detail. Causation is unproven. | Authorized layout or authentication work | Compare public-route initialization and shifts. Verify protected, disabled and unauthenticated states before changing rendering. |
| TD-05 | Project cover in `src/app/work/projects/[slug]/page.tsx` | Deferred | A 1920 px candidate served a 1024 px display width. Article movement contributed 0.0164 CLS. Attribution to the cover is uncertain. | Responsive image review | Measure candidate selection and reserved aspect ratio on desktop and mobile before adjusting sizes. |
| TD-06 | `src/app/layout.tsx`, `src/components/Providers.tsx`, BackgroundLoader, BackgroundClient and `src/resources/once-ui.config.ts` | Deferred | Each sampled route transferred 299.0 KiB JS and 51.8 KiB fonts. Costs of providers, hydration and effects were not isolated. | Evidence of a runtime bottleneck | Attribute costs before changing loading or client boundaries. Preserve typography and visual effects. |
| TD-07 | `src/components/HeadingLink.tsx`, its SCSS module and `src/components/index.ts` | Deferred | MDX uses Once UI directly. The local export has a different API, interaction and styling. | Component API review | Confirm consumers and compare copy, anchor, focus and touch behavior before removing the export. |
| TD-08 | `src/components/blog/Posts.tsx` and `src/components/work/Projects.tsx` | Deferred | Similar selection logic differs in range handling and can sort cached arrays in place. | Content selection changes | Test exclusions, ordering, range boundaries and cache effects before sharing logic. |
| TD-09 | `src/components/breakpoints.scss`, `src/resources/custom.css` and ThemeToggle re-export in `src/components/index.ts` | Deferred | Reusable design and API extension points have limited immediate cleanup value. | Design-system or public export review | Check intended customization and external consumers before removal. |
| TD-10 | `OnceUIConfig` in `src/types/config.types.ts`, `typeRoots` in `tsconfig.json` and Sass settings in `next.config.mjs` | Deferred | The exported contract may support extensions. Changing type discovery or Sass behavior has uncertain benefit. | Relevant framework or compiler migration | Recheck consumers, ambient types and compiler behavior. Preserve the closed 04D decision unless new evidence emerges. |
| TD-11 | Historical assets and avatar metadata in Git history and distributed copies | Accepted residual risk | In 01C.2 the owner accepted that historical copies may retain GPS metadata. Working-tree cleanup did not erase history. Deleted URLs may have external users. | New privacy request or redistribution | Preserve existing Git history. Do not expose sensitive values or claim historical removal. Any historical remediation requires a separate explicit owner decision. |

## Deployment-readiness requirements

These decisions belong to the Project Owner. Earlier local checks do not establish release acceptance.

| ID | Finding and location | Classification | Reason | Revalidation trigger | Recommended action |
|---|---|---|---|---|---|
| DR-01 | `baseURL` in `src/resources/once-ui.config.ts` | Aligned locally | At `fd6c796`, the approved origin `https://josejuarez-portafolio.vercel.app` replaced the demonstration domain. Local metadata and feed URLs passed review. | Domain change or first deployment | Owner confirmed domain assignment in 01C.2. Verify hosted URLs after the candidate deploys. |
| DR-02 | `protectedRoutes` and `src/components/RouteGuard.tsx` | Verified locally | The obsolete template entry was removed at `fd6c796`. All ten intended pages were public. Authentication infrastructure remains intact. | Route, access policy or deployment protection change | Verify anonymous direct access on the host and preserve unrelated endpoint controls. |
| DR-03 | `schema` and `sameAs` in `src/resources/once-ui.config.ts`, re-exported by `src/resources/index.ts` | Aligned locally | At `fd6c796`, personal defaults and verified LinkedIn replaced template identity values. Page components independently emitted WebSite, WebPage, BlogPosting and TechArticle data with Person authors. | Identity, schema component or origin change | Recheck rendered identity and links. Exported defaults alone do not establish rendered metadata. |
| DR-04 | Integrated presentation, navigation, content and public access | Owner accepted | Earlier checks covered individual phases. RELEASE 01C.1 closed integrated preview acceptance at `fd6c796` with 16/16 passed and no reported defects or observations. | Material changes to the accepted candidate | Repeat affected acceptance checks and record the owner’s decision. |
| DR-05 | Vercel hosting and release verification | Hosting confirmed by owner, candidate deployment and smoke tests pending | In 01C.2 the owner confirmed Vercel is connected to `Josejuarezcrstb/portfolio`, production branch `main`, public access at `https://josejuarez-portafolio.vercel.app/` and a previous successful deployment available for rollback. Recovery has not been exercised here. | Before any merge to `main` and after deployment | Confirm the release SHA and recovery target. Require explicit merge approval covering possible automatic production deployment and explicit deployment authorization before merging. Verify hosted routes, MDX, CV, assets and metadata after deployment. |
