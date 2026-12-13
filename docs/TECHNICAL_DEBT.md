# Technical debt and deployment readiness

This register records decisions through [maintenance 05C](MAINTENANCE.md). No entry
authorizes implementation, publication or deployment. Follow [repository governance](../AGENTS.md).
Keep IDs stable. When an item changes, record the decision, evidence and checkpoint.

**Accepted** means the current exception or limitation is understood. **Deferred** means
work remains open. **Revalidate** identifies a check due at the stated trigger. A trigger
does not grant permission to change files.

## Engineering exceptions and deferred work

| ID | Finding and location | Classification | Reason | Revalidation trigger | Recommended action |
|---|---|---|---|---|---|
| TD-01 | Native `<img>` in `src/app/api/og/generate/route.tsx` | Accepted | The single `@next/next/no-img-element` warning concerns server-rendered ImageResponse markup. Changing the renderer risks compatibility. | Next.js upgrade or OG renderer change | Verify generated image output and reassess the native element. Keep the warning visible. |
| TD-02 | Four moderate findings in `package-lock.json` at the 03B audit | Deferred | @humanfs/node and ajv were development findings. mdast-util-to-hast and yaml appeared in the production tree. Exposure was not established. | Authorized dependency review, advisory change or release security review | Check current advisories, paths, reachability and compatible fixes individually. Record the new assessment separately. |
| TD-03 | CV Button in `src/app/page.tsx` | Revalidate | Once UI 1.8.5 forwards the typed `prefetch: false` spread to Next Link without declaring it on Button. This behavior may change. | Once UI, typed routes, Next.js or CTA changes | Check the installed contract, unsolicited requests, keyboard focus and intentional PDF access. Preserve other prefetch behavior. |
| TD-04 | `src/components/RouteGuard.tsx` and `src/app/layout.tsx` | Deferred | The initial spinner precedes route checks. Footer movement contributed 0.0527 CLS on home and detail. Causation is unproven. | Authorized layout or authentication work | Compare public-route initialization and shifts. Verify protected, disabled and unauthenticated states before changing rendering. |
| TD-05 | Project cover in `src/app/work/projects/[slug]/page.tsx` | Deferred | A 1920 px candidate served a 1024 px display width. Article movement contributed 0.0164 CLS. Attribution to the cover is uncertain. | Responsive image review | Measure candidate selection and reserved aspect ratio on desktop and mobile before adjusting sizes. |
| TD-06 | `src/app/layout.tsx`, `src/components/Providers.tsx`, BackgroundLoader, BackgroundClient and `src/resources/once-ui.config.ts` | Deferred | Each sampled route transferred 299.0 KiB JS and 51.8 KiB fonts. Costs of providers, hydration and effects were not isolated. | Evidence of a runtime bottleneck | Attribute costs before changing loading or client boundaries. Preserve typography and visual effects. |
| TD-07 | `src/components/HeadingLink.tsx`, its SCSS module and `src/components/index.ts` | Deferred | MDX uses Once UI directly. The local export has a different API, interaction and styling. | Component API review | Confirm consumers and compare copy, anchor, focus and touch behavior before removing the export. |
| TD-08 | `src/components/blog/Posts.tsx` and `src/components/work/Projects.tsx` | Deferred | Similar selection logic differs in range handling and can sort cached arrays in place. | Content selection changes | Test exclusions, ordering, range boundaries and cache effects before sharing logic. |
| TD-09 | `src/components/breakpoints.scss`, `src/resources/custom.css` and ThemeToggle re-export in `src/components/index.ts` | Deferred | Reusable design and API extension points have limited immediate cleanup value. | Design-system or public export review | Check intended customization and external consumers before removal. |
| TD-10 | `OnceUIConfig` in `src/types/config.types.ts`, `typeRoots` in `tsconfig.json` and Sass settings in `next.config.mjs` | Deferred | The exported contract may support extensions. Changing type discovery or Sass behavior has uncertain benefit. | Relevant framework or compiler migration | Recheck consumers, ambient types and compiler behavior. Preserve the closed 04D decision unless new evidence emerges. |
| TD-11 | Historical assets and avatar metadata in Git history and distributed copies | Accepted | Working-tree cleanup cannot recall old copies or establish historical storage savings. Deleted URLs may still have external users. | Privacy request, redistribution or historical storage review | Assess exposure without printing sensitive values. Obtain separate explicit authorization for historical remediation. |

## Deployment-readiness requirements

These decisions belong to the Project Owner. Earlier local checks do not establish release acceptance.

| ID | Finding and location | Classification | Reason | Revalidation trigger | Recommended action |
|---|---|---|---|---|---|
| DR-01 | `baseURL` in `src/resources/once-ui.config.ts` | Deferred | The demonstration domain affects generated public URLs. The production origin requires confirmation. | Before publication or domain change | Confirm the intended origin and check metadata, social previews, sitemap and RSS URLs. |
| DR-02 | `protectedRoutes` in `src/resources/once-ui.config.ts` and `src/components/RouteGuard.tsx` | Deferred | A template project path remains configured. Intended protection boundaries require owner confirmation. | Before deployment or route changes | Confirm protected paths and validate access with and without authentication, including direct requests. |
| DR-03 | `schema` and `sameAs` in `src/resources/once-ui.config.ts` and `src/resources/index.ts` | Deferred | Template values remain exported. Pages separately render Schema components. | Before publication or structured-data changes | Verify rendered identity and links with the owner before deciding whether to retain, replace or remove the exports. |
| DR-04 | Integrated site, navigation, content, themes and responsive presentation | Revalidate | Prior targeted checks and visual approvals covered individual phases. | Final release candidate | Obtain owner acceptance on relevant desktop and mobile views, keyboard access, CV interaction and content. |
| DR-05 | Release checkpoint, hosting environment and deployed routes | Revalidate | Local CI does not verify hosted automation, runtime asset availability or rollback readiness. | Before deployment and after separately authorized release | Confirm target, release SHA, hosted checks where applicable and rollback plan. After deployment verify public routes, MDX, assets and metadata. Record owner acceptance. |
