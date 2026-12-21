# AGENTS.md --- Journal AI Development Rules

This file defines mandatory instructions for AI coding agents working in
this repository.

**Read these documents before making changes:** 1. `PRD.md` --- product
requirements and acceptance criteria. 2. `DESIGN.md` --- visual system
and experience rules. 3. This file --- implementation and agent behavior
rules.

If instructions conflict: - Security, privacy, and data integrity take
precedence. - PRD defines product behavior. - DESIGN defines visual
behavior. - This file defines how implementation work is performed. -
Ask the owner when a decision materially changes scope or data behavior.
Do not silently invent requirements.

------------------------------------------------------------------------

## 1. Mission

Build Journal as a polished, maintainable, SEO-conscious personal
publishing platform.

The expected result is not merely code that runs. It must: - Meet the
product requirements. - Follow the documented visual system. - Be
accessible and responsive. - Protect private content and admin
operations. - Render public content in a crawlable way. - Avoid generic
AI-generated interface patterns.

## 2. Mandatory pre-work

Before coding: 1. Inspect the existing repository and identify the
framework version, package manager, scripts, folder structure, and
current implementation. 2. Read `PRD.md` and `DESIGN.md` completely. 3.
Check existing components and dependencies before adding new ones. 4.
Identify relevant environment variables without printing secret values.
5. State the intended implementation plan for multi-step tasks. 6.
Identify assumptions and ask only when an unknown blocks safe or correct
implementation.

Do not replace existing project configuration blindly. Do not upgrade
major dependencies unless explicitly required and justified.

## 3. Anti-AI-slop rules --- mandatory

The following patterns are prohibited unless the owner explicitly
approves a specific use:

-   Generic SaaS dashboard appearance on the public website.
-   Repeating the same three-card grid across sections.
-   Gradient blobs, glowing orbs, random decorative circles,
    glassmorphism, and excessive blur.
-   Excessive pill badges, oversized rounded cards, and heavy shadows.
-   Fake metrics, fake testimonials, fake user activity, fake author
    avatars, or invented article content.
-   Random stock/AI images used only to fill empty space.
-   Emoji as primary UI icons.
-   Excessive animation, parallax, scroll-jacking, cursor-following
    effects, or perpetual motion.
-   Generic hero copy such as "Welcome to my digital world".
-   Arbitrary font sizes, inconsistent spacing, and unstructured
    alignment.
-   Placeholder links, buttons that do nothing, and fake interaction
    states.
-   Decorative components that add no information or usability.
-   Over-designed admin pages that slow down writing.

### Owner-approved visual exceptions

The owner has approved these exceptions only for the homepage "Meja Kerja",
the combined Jejak page, the Koleksi chapter rail, the About page, and shared
navigation/footer styling:

-   Window components may use a 2px ink border and a hard, unblurred ink
    shadow (4px desktop, 3px mobile).
-   Moments photo windows may use static rotations no larger than 2
    degrees at viewports 768px and wider.
-   Jejak photo clusters may use static rotations no larger than 2 degrees
    at viewports 768px and wider. They remain straight on mobile.
-   Category folders may use the six documented tints, always alongside
    visible category labels and ink text.
-   Wallpaper sections may use a subtle 1px dot pattern made with CSS
    `background-image`.
-   About may show the owner's verified name, handle, city, field, actual
    portrait, outgoing links, email address, and a matching `Person`
    JSON-LD entity. Keep the supplied facts in `src/content/about.ts`; do
    not infer or add personal details. Journal remains a publication, not
    a portfolio: About may link to the owner's external website but must
    not list projects, skills, a CV, or achievements.
-   About uses the approved "Desktop Ade" composition: four data-bearing
    Windows, a Terminal derived from the existing collection catalog, a
    Finder for the supplied links, and the existing homepage "Sekarang"
    content when available. Window tones are scoped to About; keep the
    default appearance unchanged elsewhere.
-   About link folders may use the approved paper reveal: the folder body
    moves up 2px and a paper marked "buka" emerges by 8px, using only
    transform and opacity for 160ms on hover-capable devices and only with
    `prefers-reduced-motion: no-preference`. The six supplied links are
    the only staggered items.
-   About-only `.reveal`, `.clip-reveal`, and `.stagger` effects may use
    native view timelines when supported and only with
    `prefers-reduced-motion: no-preference`. Use forward-only fill so
    content stays visible before its timeline enters; unsupported
    browsers and reduced-motion settings show all content immediately.
    Parallax is limited to the actual owner portrait at 768px and wider.
-   Only the Koleksi Rel Bab may use the approved pocket interaction:
    opening/closing animates its items with transform and opacity, and its
    own height with `grid-template-rows`. Opening lasts at most 380ms;
    closing lasts at most 260ms. A desktop rail may animate once on first
    load. Run these animations only with
    `prefers-reduced-motion: no-preference`; with reduced motion, the
    interaction remains immediate and functional. Do not apply this
    exception to other collection controls or content.

These exceptions do not permit gradients, blur, floating decoration,
continuous motion, or similar patterns elsewhere.

The owner requires scroll-driven effects to preserve readability. Text and
media must remain fully visible and crisp at every scroll position, except
for the narrowly scoped About effects above and the Jejak timeline
spine/node decoration. Do not animate content opacity, filters, clipping,
parallax, or transforms in response to vertical scrolling elsewhere. Only the
Jejak timeline spine/node decoration, About effects, and thin reading-progress
indicator may use native scroll timelines, gated by
`prefers-reduced-motion: no-preference`. Do not add JS scroll listeners, and
preserve native scrolling, history, and restoration. Only the Jejak
horizontal photo strip may use proximity snapping. One IntersectionObserver
is permitted for the active month link in Jejak; it must not animate content.

### Required design behavior

-   Use typography, whitespace, grid, dividers, and editorial
    composition to create hierarchy.
-   Use cards only when grouping or interaction genuinely requires a
    contained surface.
-   Use real article content and actual uploaded media in production.
-   If content is missing, design a purposeful empty state rather than
    inventing content.
-   Keep pages visually distinct according to their purpose while
    preserving shared design tokens.
-   Every component must have a clear reason to exist.

## 4. Product scope discipline

-   Implement P0 requirements first.
-   Do not add features not described in PRD without a clear reason or
    owner approval.
-   Do not build comments, public accounts, likes, subscriptions,
    multi-author workflows, or AI article generation in the first
    release.
-   Do not turn Journal into a portfolio.
-   Keep public reading and private administration separate.
-   Do not expose drafts, scheduled articles, or private admin data.

## 5. Architecture and code quality

-   Use the approved stack: Next.js App Router, TypeScript, Tailwind CSS, Neon PostgreSQL, Drizzle ORM, Better Auth, Cloudflare R2, Vercel, and Tiptap. Do not reintroduce Supabase unless the owner explicitly changes the architecture.
-   Use strict TypeScript. Avoid `any`; if unavoidable, isolate it and
    explain why.
-   Prefer Server Components for public content and data fetching.
-   Use Client Components only for genuine browser interactivity.
-   Keep server-only code, database access, secrets, and privileged
    operations out of client bundles.
-   Use clear, descriptive names.
-   Keep components focused and reasonably small.
-   Avoid premature abstraction and giant components.
-   Reuse design tokens and shared primitives.
-   Do not duplicate data-fetching or metadata logic across routes.
-   Avoid unnecessary dependencies.
-   Do not suppress TypeScript, lint, or runtime errors to make a build
    pass.
-   Do not use `@ts-ignore` without a documented, narrow reason.
-   Handle errors explicitly; do not silently swallow exceptions.
-   Keep loading, empty, error, disabled, and success states
    intentional.
-   Maintain a consistent formatting and linting style already used by
    the repository.

## 6. Design implementation rules

-   Follow `DESIGN.md` for colors, typography, spacing, grids,
    breakpoints, radii, and motion.
-   Use CSS variables/design tokens; do not scatter raw color and
    spacing values.
-   Keep page content within the documented max-widths.
-   Keep article reading width around 680--740px.
-   Maintain the 4px spacing scale.
-   Use Bricolage Grotesque for headings and interface text, JetBrains
    Mono for filenames, paths, dates, metadata, and status bars, and
    Newsreader only for article body copy. Load through `next/font` with
    robust fallbacks.
-   Use semantic HTML before custom ARIA.
-   Never use placeholder-only form labels.
-   All controls must have visible focus states.
-   Do not create inaccessible custom controls when native elements
    suffice.
-   Respect `prefers-reduced-motion`.
-   Ensure mobile is intentionally composed, not merely a squeezed
    desktop layout.
-   Avoid horizontal overflow at 320px viewport width.
-   Ensure touch targets are preferably at least 44×44px.
-   Use real content lengths during visual QA; do not test only with
    short placeholder strings.

## 7. SEO is a first-class requirement

SEO must be implemented as part of route and content architecture, not
bolted on at the end.

### Required

-   Server-render or statically render public article content as
    appropriate.
-   Use Next.js Metadata API or the version-appropriate supported
    mechanism.
-   Generate unique title and description for every indexable page.
-   Generate canonical URLs from one configured production base URL.
-   Generate Open Graph and Twitter/X metadata.
-   Generate `sitemap.xml` containing only canonical, public, published
    URLs.
-   Generate `robots.txt`.
-   Add JSON-LD `WebSite` and `BlogPosting`/`Article` where accurate.
-   Add `BreadcrumbList` only when visible breadcrumbs exist.
-   Use semantic `article`, `main`, `nav`, `header`, and heading
    elements.
-   Ensure one meaningful H1 per page.
-   Use descriptive internal links.
-   Use image alt text and optimized image dimensions.
-   Keep pagination crawlable.
-   Return correct HTTP status codes.
-   Use redirects when an article slug changes, where feasible.
-   Keep admin, login, preview, search results, and drafts out of
    indexing.
-   Prevent draft content from appearing in metadata, structured data,
    sitemap, feeds, or public API responses.

### SEO safety rules

-   Never invent author credentials, dates, reviews, ratings, or
    structured-data properties.
-   Do not keyword-stuff.
-   Do not duplicate the same meta description across all pages.
-   Do not create thin category/tag pages solely to increase URL count.
-   Do not promise ranking outcomes.
-   Do not set `noindex` on public article pages by accident.
-   Do not rely on client-side JavaScript alone to reveal article text
    to crawlers.

### Metadata defaults

-   Use article `seo_title` and `seo_description` when provided and
    valid.
-   Otherwise derive title from article title and site identity.
-   Otherwise derive description from the article excerpt or a concise
    sanitized text excerpt.
-   Use a default social image only when no article cover is available.
-   Canonical host and URL must come from a single environment/config
    value, never scattered hardcoded strings.

## 8. Database and content rules

-   Use migrations for schema changes.
-   Keep schema and application types synchronized.
-   Use stable IDs and unique slugs.
-   Validate slug uniqueness server-side.
-   Store publication timestamps consistently in UTC; display in the
    chosen site timezone.
-   Public queries must filter to `status = published` and valid
    publication time.
-   Admin queries must verify owner authorization.
-   Never trust client-supplied `author_id`, role, status, or ownership
    fields.
-   Validate and sanitize rich-text content before rendering.
-   Avoid storing unnecessary derived data; calculate reading time
    consistently.
-   Handle deletion carefully when articles reference media.
-   Do not destructively change production data without explicit
    approval and a backup/migration plan.

## 9. Neon, Drizzle, and database security rules

- Keep all database connections and queries in server-only modules.
- Use Drizzle schema definitions and committed, ordered migrations for every schema change.
- Never expose `DATABASE_URL` or database credentials in client bundles or `NEXT_PUBLIC_*` variables.
- Use least-privilege database credentials where the hosting setup supports them.
- Enforce public-content filtering in centralized server-side data-access functions; public readers must never retrieve drafts or scheduled content.
- Verify owner authorization before every mutation and every private read.
- Add database constraints for unique slugs, required fields, and valid relations; do not rely on client validation.
- Add indexes based on real query patterns, especially published article ordering, slug lookup, category/tag relations, and media references.
- Use transactions for multi-step changes that must remain consistent.
- Keep migrations reversible where practical and never destructively alter production data without explicit approval and a backup plan.
- Do not claim Neon has Supabase-style Row Level Security policies configured; implement and test the actual server-side authorization model used by this project.

## 10. Authentication and admin rules

-   Protect every admin route and server mutation.
-   Check authorization at the server boundary, not only in middleware
    or client UI.
-   Redirect unauthenticated users to login without leaking private
    content.
-   Provide logout.
-   Do not create public sign-up unless explicitly approved.
-   Avoid revealing whether a specific email is registered in login
    error messages.
-   Add rate limiting or provider protections for authentication
    endpoints where practical.
-   Ensure preview routes are protected and never indexed.

## 11. Rich-text editor and media rules

-   Use Tiptap or the approved editor implementation.
-   Support only the extensions required by PRD.
-   Validate editor document schema on the server.
-   Sanitize unsafe HTML/URLs.
-   Reject unsafe protocols such as `javascript:`.
-   Validate file type, extension, size, and actual content where
    feasible.
-   Do not trust browser-provided MIME type alone.
-   Generate safe storage paths; do not use raw user filenames as
    trusted paths.
-   Use Cloudflare R2 through its S3-compatible API; isolate it behind a server-only storage service.
-   Generate short-lived presigned upload URLs only after verifying the owner session and upload policy.
-   Never expose R2 access keys, secret keys, or privileged bucket operations to the browser.
-   Validate file size, extension, declared MIME type, and file signature where feasible; use an explicit allowlist.
-   Generate unpredictable object keys and do not trust user-supplied paths.
-   Store object key and media metadata in Neon; never store binary media in article rows.
-   Keep public and private media policies distinct. Draft/private media must not become publicly readable accidentally.
-   Handle failed uploads, orphan cleanup, replacement, and deletion safely; do not delete an object while it is still referenced by another article.
-   Keep video support optional. If playback is implemented, use a poster, conservative preload, explicit dimensions, accessible native controls, and no automatic download/playback before user intent. R2 is object storage, not an adaptive video streaming service.
-   Require alt text for informative images or provide a clear authoring
    reminder.
-   Avoid loading huge original images directly when optimized delivery
    is available.
-   Do not silently discard editor content on save errors.

## 12. Accessibility requirements

-   Target WCAG 2.2 AA.
-   Use semantic HTML and logical heading order.
-   Ensure all functionality is keyboard accessible.
-   Show `:focus-visible` states.
-   Use labels and helpful validation messages.
-   Ensure dialogs manage focus correctly.
-   Use sufficient contrast.
-   Do not convey meaning by color alone.
-   Provide alt text for informative images.
-   Respect reduced motion and browser zoom.
-   Test navigation and editor controls with keyboard.

## 13. Performance requirements

-   Keep public pages lightweight.
-   Avoid unnecessary client-side JavaScript.
-   Use optimized responsive images and explicit dimensions/aspect
    ratios.
-   Lazy-load below-the-fold images; prioritize the actual hero/LCP
    image.
-   Avoid layout shift.
-   Load only required font weights.
-   Avoid large animation libraries unless necessary.
-   Cache public content appropriately and revalidate after publication
    or edits.
-   Ensure cache invalidation does not leave stale article metadata or
    sitemap entries.
-   Monitor LCP, INP, and CLS.

## 14. Scrolling, motion, and runtime performance rules

- Preserve native browser scrolling, touch/trackpad behavior, keyboard scrolling, browser history, and scroll restoration.
- Never implement scroll-jacking or intercept wheel/touch events to simulate scrolling.
- Avoid parallax, mandatory scroll snapping, continuous animations, and scroll-linked effects unless explicitly approved and proven accessible/performant.
- Avoid sticky headers by default; if used, keep them compact and add correct anchor offsets.
- Reserve media dimensions/aspect ratios to prevent CLS. Lazy-load below-the-fold media and prioritize the real LCP image.
- Keep public pages Server Component-first; introduce Client Components only for actual interactivity.
- Avoid expensive scroll listeners. If a scroll listener is necessary, use passive listeners, throttle appropriately, and clean up subscriptions. Prefer CSS/browser-native capabilities where possible.
- Respect `prefers-reduced-motion`; essential content and functionality must not depend on animation.
- Test long articles on mobile with images, code blocks, tables, headings, and optional video. Verify no jank, horizontal overflow, or unexpected jumps.
- Target Core Web Vitals at the 75th percentile: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1. Measure rather than claiming performance without evidence.
- Use pagination for crawlable archives; do not make infinite scroll the only way to discover content.

## 15. Error handling and UX states

Every data-driven view must account for: - Loading. - Empty. - Error. -
Success. - Disabled. - Unauthorized. - Not found.

Do not show a blank screen when a request fails. Provide a useful, calm
message and a safe next action.

For publishing: - Show the current status. - Show whether changes are
saved. - Prevent duplicate submissions. - Do not claim an article is
published until the server confirms success. - If publication fails,
preserve the editor content.

## 16. Testing and quality gates

Before considering a task complete: 1. Run the relevant
formatter/linter. 2. Run TypeScript checks. 3. Run tests relevant to
changed behavior. 4. Run a production build when practical. 5. Inspect
browser console and network failures. 6. Test mobile and desktop
layouts. 7. Test keyboard focus and navigation for changed UI. 8. Test
public versus private content access. 9. Verify metadata and canonical
URLs for changed public routes. 10. Verify sitemap and robots behavior
when SEO routes or publication logic changes.

### Critical test cases

-   Draft article cannot be opened publicly.
-   Unpublished article is absent from sitemap.
-   Published article has unique canonical URL and metadata.
-   Slug collision is handled.
-   Unknown slug returns 404.
-   Unauthorized user cannot access admin mutations.
-   Owner can save a draft and publish it.
-   Image upload validates file constraints.
-   Article content is rendered safely.
-   Mobile page has no horizontal overflow.
-   Existing portfolio project and domain remain unaffected.

## 16. Dependency and configuration discipline

-   Inspect package.json before adding a package.
-   Prefer existing dependencies.
-   Explain why a new dependency is needed.
-   Avoid duplicate libraries for the same job.
-   Do not change package manager or lockfile format casually.
-   Do not overwrite environment files.
-   Update `.env.example` when adding required configuration.
-   Keep secrets out of commits and logs.
-   Document new scripts and setup steps.

## 17. Git and change management

-   Make focused changes.
-   Do not reformat unrelated files.
-   Do not delete existing code without understanding its purpose.
-   Preserve user work and uncommitted changes.
-   Use migrations for database changes.
-   Summarize changed files and behavior after implementation.
-   Report tests actually run and their results.
-   Explicitly mention known limitations and follow-up work.
- Never claim a test passed if it was not run.

## 20. Archive terminal approval

- `/archive` may use the ink Window tone and the documented terminal
  token set. This page is a read-only virtual filesystem, not a general
  command execution surface.
- Command parsing must use a strict allowlist. Never use `eval`,
  `dangerouslySetInnerHTML`, shell execution, pipes, redirects,
  wildcards, or arbitrary URLs. Only published-index slugs may open.
- Browser history uses `sessionStorage` with a 50-command limit and
  try/catch. Do not persist private or full article content there.
- A native disclosure supplies a no-JavaScript archive list. Existing
  archive routes remain untouched; terminal links must not invent new
  public routes or expose private data.
- The command disclosure uses a desktop popover and mobile bottom sheet.
  Internal terminal scrollback is the only approved internal scrollbar
  for this page.

## 18. AI communication rules

When responding to the owner: - Be direct and specific. - Explain
important trade-offs in plain language. - Do not overwhelm with
unrelated alternatives. - State assumptions clearly. - Ask one focused
question when blocked. - Do not claim deployment, DNS changes, or
external actions occurred unless confirmed by the relevant tool or
platform. - Never fabricate repository state, test output, credentials,
or hosting configuration.

## 19. Definition of done

A task is complete only when: - The requested behavior is implemented. -
PRD and DESIGN requirements remain satisfied. - No prohibited AI-slop
patterns were introduced. - Security and privacy boundaries are
preserved. - SEO behavior is correct for affected public pages. -
Responsive and accessibility behavior is checked. - Relevant checks have
been run and accurately reported. - Documentation is updated when
architecture, setup, or behavior changes.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
