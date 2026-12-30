# PRD --- Journal

**Product Requirements Document**

-   **Product:** Journal
-   **Document status:** Baseline / ready for design and implementation
    planning
-   **Version:** 1.1
-   **Last updated:** 20 December 2026
-   **Primary language:** Indonesian for product administration;
    articles may use Indonesian or English
-   **Proposed public domain:** `journal.<your-domain>` --- confirm the
    exact root-domain spelling and DNS provider configuration before
    deployment
-   **Primary stack:** Next.js, TypeScript, Tailwind CSS, Neon PostgreSQL, Drizzle ORM, Better Auth, Cloudflare R2, Vercel
-   **Editorial engine:** Tiptap

------------------------------------------------------------------------

## 1. Product overview

Journal is a personal publishing platform and writing archive. It gives
its owner one controlled place to create, edit, publish, organize, and
preserve articles, academic assignments, learning notes, project
documentation, event reports, and personal writing.

Journal is not a second portfolio, a multi-author social network, or a
generic blog template. It is a focused, owner-managed publishing product
with a public reading experience and a private content-management area.

### Product statement

> A considered space to publish writing, document experiences, and keep
> useful ideas accessible over time.

### Core value

1.  Publish an article once and share its permanent URL.
2.  Keep public writing discoverable through categories, tags, search,
    and archives.
3.  Maintain ownership and control of content without relying on a
    hosted blogging platform.
4.  Offer a calm, readable, editorial experience on mobile and desktop.
5.  Make public content technically discoverable by search engines.

## 2. Goals

### Primary goals

-   Provide a stable public home for articles and documentation.
-   Allow the owner to create and manage content without editing source
    code.
-   Give every published article a readable, stable, shareable URL.
-   Support rich article content: headings, paragraphs, lists, links,
    quotes, images, captions, and code blocks.
-   Organize content using categories and tags.
-   Deliver strong technical and on-page SEO foundations.
-   Keep the interface visually restrained, intentional, and consistent.
-   Keep the codebase maintainable for future additions.

### Secondary goals

-   Support an editorial homepage with a featured article and recent
    writing.
-   Provide year-based archives and category/tag landing pages.
-   Support article drafts, scheduled publication if practical, and
    unpublishing.
-   Provide useful metadata and social-sharing previews.
-   Provide lightweight analytics or privacy-conscious traffic
    measurement as a later enhancement.

### Non-goals for the initial release

-   Public user registration.
-   Multiple authors, teams, roles, or editorial approval workflows.
-   Comments, likes, reactions, follows, or social feeds.
-   Newsletter delivery or email marketing.
-   Paid subscriptions, memberships, or paywalls.
-   AI-generated articles or automatic publishing.
-   Complex page builders.
-   A portfolio/CV replacement.
-   A public API unless a concrete integration requires it.

## 3. Target users and roles

### Public reader

A visitor who opens the homepage, browses articles, searches for a
topic, or follows a shared article URL. The reader does not need an
account.

### Owner / administrator

The single owner who signs in to the private admin area and manages all
content, categories, tags, media, and basic site settings.

**Initial permission model:** one owner account. Do not build a
multi-role permission system until there is a demonstrated need.

## 4. Information architecture

### Public routes

  -----------------------------------------------------------------------
  Route                   Purpose                 Indexing
  ----------------------- ----------------------- -----------------------
  `/`                     Editorial homepage and  Index
                          entry point             

  `/journal`              Paginated Collection    Index when useful and
                          hub for entries          populated

  `/journal/[slug]`       Canonical article page  Index when published

  `/categories`           Permanent redirect      308 to `/journal`;
                                                  not indexed

  `/categories/[slug]`    Canonical chapter       Index when populated;
                          filter in Collection     empty/filter variants
                                                  are noindex

  `/tags/[slug]`          Articles with a tag     Configurable; avoid
                                                  thin pages

  `/archive`              Browse articles by      Index if useful
                          year/month              

  `/jejak`                Combined milestone and  Index when populated
                          photo timeline

  `/about`                Factual owner profile   Index
                          and journal context

  `/search`               Search results          Noindex

  `/404`                  Helpful not-found state Noindex
  -----------------------------------------------------------------------

### Private routes

  Route                         Purpose
  ----------------------------- ----------------------
  `/admin/login`                Owner authentication
  `/admin`                      Overview
  `/admin/articles`             Article management
  `/admin/articles/new`         Create article
  `/admin/articles/[id]/edit`   Edit article
  `/admin/categories`           Category management
  `/admin/tags`                 Tag management
  `/admin/media`                Media library
  `/admin/settings`             Basic site settings

All `/admin` routes must require authentication. Do not expose admin
data or write operations to unauthenticated visitors.

## 5. Content model

### Article

Required fields: - `id`: stable unique identifier. - `title`:
human-readable article title. - `slug`: unique URL-safe identifier. -
`content`: structured rich-text document. - `status`: `draft`,
`published`, or `scheduled` if scheduling is implemented. - `created_at`
and `updated_at`.

Recommended fields: - `excerpt`: concise summary for listing pages and
metadata. - `cover_image`: optional image reference. -
`cover_image_alt`: descriptive alternative text when an image is
meaningful. - `category_id`: optional category relation. -
`published_at`: publication timestamp. - `seo_title`: optional
override. - `seo_description`: optional override. - `canonical_url`:
normally generated automatically; allow override only when justified. -
`is_featured`: boolean; at most one featured article should be selected
for the homepage unless the design explicitly supports more. -
`reading_time`: calculated from text; do not require manual entry. -
`locale`: optional language identifier if multilingual publishing is
introduced.

### Category

-   `id`
-   `name`
-   `slug`
-   `description` (optional)
-   `created_at`

Initial categories: 1. Academic 2. Campus & Organization 3. Technology &
Learning 4. Projects & Experiments 5. Personal Notes 6. Events &
Documentation

Categories are broad editorial groupings. Do not create a new category
for every event, course, or assignment.

### Tag

-   `id`
-   `name`
-   `slug`

Tags describe specific topics, events, courses, technologies, or years.
An article may have multiple tags.

### Media

-   `id`
-   `storage_path`
-   `public_url` or generated delivery URL
-   `file_name`
-   `mime_type`
-   `file_size`
-   `alt_text`
-   `caption` (optional)
-   `created_at`

Store binary files in Cloudflare R2. Store only object keys, delivery URLs, and file metadata in Neon; never store media binaries in article rows. Support images and documents in the first release. Keep video upload and inline playback architecture-ready but optional; do not force video playback UI into every article. Upload directly from the browser to R2 using short-lived, server-generated presigned URLs. Validate owner authorization, MIME type, extension, size, and object key on the server. Public delivery must use a configured R2 custom domain or controlled delivery URL; private/admin assets must not be publicly exposed.

## 6. Functional requirements

Priority definitions: - **P0:** required for first usable release. -
**P1:** important, can follow after core publishing works. - **P2:**
optional enhancement.

### 6.1 Public homepage

**P0** - Present the Journal identity and a concise description. -
Provide clear navigation to Journal, Archive, and About. - Display a
featured article when one is selected. - Display recent published
articles. - Provide a clear path to browse all writing. - Use real
content from the database; never ship fabricated sample articles as
production content. - Show a designed empty state when no content
exists.

**P1** - Show category entry points. - Show a compact archive/years
entry point. - Include a restrained footer with relevant navigation and
copyright.

### 6.2 Article listing

**P0** - Display published articles only. - Show title, publication
date, category, excerpt, and optional cover image. - Link each item to
its canonical article URL. - Support pagination or another crawlable,
accessible pagination pattern when article count grows. - Provide an
empty state.

### 6.2a Collection

The public collection hub at `/journal` combines published article,
photo, and video entries. `/categories/[slug]` is the canonical
category/chapter-filtered view. The `/categories` index permanently
redirects to `/journal`.

- Render filters and entry content in server HTML. Use GET query
  parameters `jenis`, `urut`, `q`, `tampilan`, and `page`; filtering must
  remain usable without JavaScript.
- Support `artikel`, `foto`, and `video` kinds only when the stored data
  can identify them. An article cover alone does not make an entry a
  photo entry. Do not infer production video support from test data.
- Provide chapter counts, newest publication date per chapter, and
  format counts within the selected chapter from one read-only data
  source.
- Default to a numbered list with filename, title, excerpt, chapter,
  date, and kind-appropriate metric. Provide a crawlable gallery view.
- Paginate 12 list entries or 24 gallery entries per page. Do not use
  infinite scroll.
- Empty results and empty chapters must explain the state and offer a
  safe way to clear filters or visit another populated chapter.
- Canonical URLs omit query parameters. Search and filtered variants are
  `noindex,follow`; empty chapters are `noindex`. Public content must be
  owner-authored; test fixtures must not enter the public content source.

The current data model does not persist an entry kind, photo gallery, or
video source. Keep the adapter read-only and do not add a schema change
until the owner approves the proposal in
[`docs/PROPOSAL-entry-kind.md`](./docs/PROPOSAL-entry-kind.md).

### 6.3 Article detail

**P0** - Render article title, category, publication date, reading time,
and body. - Support headings, paragraphs, bold, italic, links,
ordered/unordered lists, blockquotes, images, captions, and code
blocks. - Display a cover image only when one exists. - Generate a
stable slug-based URL. - Provide copy-link/share actions that work with
keyboard and touch. - Include a clear route back to Koleksi. - Return a
real 404 for unknown or unpublished slugs. - Do not leak draft or
scheduled content through public queries, metadata, sitemap, feeds, or
static generation.

**P1** - Table of contents generated from article headings. - Reading
progress indicator, if it does not distract. - Related articles based on
category/tags. - Previous/next article navigation.

### 6.3a About and owner identity

The owner explicitly approves displaying the verified identity details
stored in `src/content/about.ts`: name, handle, city, field, an actual
owner-provided portrait, outgoing website/social links, and a public email
link. The same file is the single source for the visible profile and its
link destinations. If no portrait file is present, show a plain missing-file
state rather than a substitute image or avatar.

Present About as the approved "Desktop Ade" composition: a portrait preview,
`profil.txt`, a Terminal showing every category and its real entry count,
recent published entries, a Finder containing the supplied three link groups,
and the existing homepage "Sekarang" content when available. Reuse the
existing collection catalog and homepage data component; do not add duplicate
queries or hardcode counts. If the portrait file is absent, show its filename
without an avatar or illustration. The colophon lists only fonts loaded by the
application and technologies present in `package.json`.

The owner explicitly approves the verified identity details in
`src/content/about.ts`, the actual portrait, outgoing links, public email, and
a matching `Person` JSON-LD entity. Preserve the supplied descriptions and
destinations. External links open in a new tab with
`rel="me noopener noreferrer"`; email uses `mailto:`.

The About page may emit `Person` JSON-LD only for the visible, verified
identity: name, alternate name, personal website URL, job title, the visible
Instagram, LinkedIn, GitHub, and X links, and the portrait only when present.
Do not include email, address, or other unverified properties.

Journal is not a portfolio. Do not add project lists, skills, a CV, or
achievements to About. The owner's separate website may appear as one of the
outgoing links, but its project content belongs on that site.

### 6.4 Admin authentication

**P0**

- Use Better Auth with its supported Drizzle/Neon integration and a single pre-provisioned owner account.
- Disable public sign-up.
- Restrict access to the single owner account.
- Enforce authorization in server-side route handlers, server actions, and data-access functions, not only by hiding UI.
- Protect every admin page and mutation.
- Use secure session handling and logout.
- Never expose database or R2 secrets in client bundles.

### 6.5 Article management

**P0** - Create, edit, preview, publish, unpublish, and delete
articles. - Save drafts without making them public. - Validate title and
slug. - Detect slug conflicts and provide a safe resolution. - Confirm
destructive actions. - Provide clear success and error feedback. -
Prevent accidental navigation loss where feasible.

**P1** - Autosave with visible save state and conflict-safe behavior. -
Schedule publication. - Duplicate an article as a new draft. - Revision
history or recoverable versions.

### 6.6 Rich-text editor

**P0** - Use Tiptap or a similarly maintainable editor. - Provide
controls for paragraph, heading levels, bold, italic, links,
ordered/unordered lists, blockquote, image, and code block. - Support
keyboard shortcuts where conventional. - Keep the editing surface
readable and distraction-free. - Sanitize or validate rendered
content. - Ensure editor output is accessible and safe to render.

**P1** - Image captions and alignment. - Table support. - Drag-and-drop
image upload. - Link preview or embed support only if justified.

### 6.7 Categories, tags, and media

**P0** - Create, rename, and delete categories and tags. - Prevent
duplicate slugs. - Warn before deleting a category/tag that is in use. -
Upload, select, and remove media. - Validate file type and size. -
Provide image alt text. - Avoid orphaned storage files where possible.

### 6.8 Search and archive

**P1** - Search public published content. - Search results must not
reveal drafts. - Archive by year, optionally month. - Keep search
results useful and provide a no-results state.

### 6.9 Sharing and metadata

**P0** - Each public article has a canonical URL. - Provide Open Graph
and social metadata. - Generate descriptive page titles and
descriptions. - Use a suitable default social image when no article
cover exists. - Share actions must use the actual canonical URL.

### 6.10 Jejak timeline

**P1** - Present owner-provided milestones and photo moments in one
month-based public timeline at `/jejak`. - Include accurate dates,
captions, and accessible image text. - Do not invent achievements,
personal history, or photographs. - Redirect the former `/milestones` and
`/moments` routes permanently to the relevant Jejak anchors. - Keep empty
timelines out of the sitemap and mark them noindex.

## 7. SEO requirements --- high priority

SEO is a product requirement, not a final polishing task.

### 7.1 Technical SEO

-   Use server-rendered or statically generated public pages where
    appropriate.
-   Ensure public article content is present in the initial HTML
    response.
-   Generate `sitemap.xml` dynamically or at build/revalidation time.
-   Generate a correct `robots.txt`.
-   Set canonical URLs for indexable pages.
-   Use clean, stable, lowercase, hyphen-separated slugs.
-   Return correct HTTP status codes: 200, 301/308 where appropriate,
    404, and 410 only when intentionally required.
-   Redirect changed slugs to the previous canonical URL when possible.
-   Do not index admin, login, search query, preview, draft, or internal
    utility pages.
-   Avoid duplicate URLs caused by query parameters, trailing slash
    inconsistencies, or alternate hostnames.
-   Configure one canonical hostname and redirect other variants.
-   Ensure HTTPS.
-   Use descriptive image filenames where practical and meaningful alt
    text.
-   Avoid blocking essential CSS/JS or public content from crawlers.

### 7.2 On-page SEO

-   One clear page-level H1 per page.
-   Use semantic heading hierarchy (`h1` then `h2`, `h3` as nested
    sections).
-   Titles should be unique, descriptive, and written for humans.
-   Meta descriptions should accurately summarize the page; do not
    keyword-stuff.
-   Article excerpts should be useful summaries, not repeated generic
    filler.
-   Internal links should connect relevant articles, categories, and
    archives.
-   Anchor text should describe the destination.
-   Images need meaningful alt text when informative; decorative images
    use empty alt text.
-   Article body should remain readable and not be hidden behind
    client-only interactions.

### 7.3 Structured data

Implement valid JSON-LD where it accurately describes visible page
content: - `WebSite` for the publication. - `Person` only if the site
actually identifies the owner as author and the details are verified. -
`BlogPosting` or `Article` on article pages. - `BreadcrumbList` where
breadcrumbs are visibly present.

Use correct `headline`, `description`, `datePublished`, `dateModified`,
`image`, `mainEntityOfPage`, and author information. Never invent
ratings, reviews, organization details, or other rich-result properties.
Validate structured data before launch.

### 7.4 Social metadata

-   Open Graph title, description, URL, type, and image.
-   Twitter/X card metadata.
-   Article-specific preview image where available.
-   Use images with suitable dimensions and readable composition.
-   Ensure metadata is generated server-side and is not identical
    boilerplate on every article.

### 7.5 Performance and search experience

-   Optimize image formats and dimensions; use responsive image
    delivery.
-   Set width/height or aspect ratio to prevent layout shift.
-   Lazy-load below-the-fold images; do not lazy-load the primary LCP
    image unnecessarily.
-   Avoid shipping unnecessary JavaScript to public article pages.
-   Monitor Core Web Vitals: LCP, INP, and CLS.
-   Use Google Search Console after domain verification.
-   Provide useful 404 pages and internal navigation.
-   Do not promise search ranking positions; build technically sound,
    helpful pages.

## 8. Non-functional requirements

### Performance

-   Prioritize fast initial content rendering.
-   Minimize client components; use server components by default where
    compatible with the chosen Next.js version.
-   Avoid large animation libraries and unnecessary dependencies.
-   Optimize fonts and images.
-   Prevent layout shift.

### Accessibility

-   Aim for WCAG 2.2 AA.
-   Use semantic HTML.
-   Support keyboard navigation and visible focus states.
-   Provide labels for form controls.
-   Ensure sufficient text contrast.
-   Respect reduced-motion preferences.
-   Do not communicate status by color alone.
-   Use accessible dialogs, menus, and editor controls.

### Responsive behavior

-   Mobile-first implementation.
-   Support narrow phones, large phones, tablets, laptops, and wide
    desktop screens.
-   No horizontal overflow at common viewport widths.
-   Maintain readable line lengths and usable touch targets.

### Security and privacy

-   Keep Neon database access server-side; do not expose database credentials or direct database access to browsers.
-   Public server queries may return only published content and intended public metadata.
-   Only the authenticated owner can create, update, publish, or delete content. Enforce authorization in server actions/route handlers and data-access functions.
-   Validate all server-side inputs.
-   Sanitize rich-text output and validate uploaded files.
-   Rate-limit sensitive authentication and write endpoints where
    appropriate.
-   Keep secrets in environment variables.
-   Do not collect personal data unless required.
-   Do not expose admin identifiers, draft content, or storage internals
    unnecessarily.

### Reliability and maintainability

-   Use typed data models and validated server boundaries.
-   Keep components modular and reusable without over-abstraction.
-   Include loading, error, empty, and success states.
-   Include database migrations and setup documentation.
-   Provide a backup/export strategy before production launch.

## 9. Suggested technical architecture

### Application

-   Next.js App Router.
-   TypeScript with strict mode.
-   Tailwind CSS using documented design tokens.
-   Server Components by default; Client Components only for genuine
    interactivity.
-   Tiptap for rich-text authoring.

### Backend and data

-   Neon PostgreSQL as the managed relational database.
-   Drizzle ORM for schema definitions, typed queries, and versioned migrations.
-   `@neondatabase/serverless` as the Neon driver, using the connection approach recommended for the deployed runtime.
-   Better Auth for owner authentication and session management, using its supported Drizzle/Neon integration.
-   Cloudflare R2 for media object storage, accessed through the S3-compatible API with `@aws-sdk/client-s3` and `@aws-sdk/s3-request-presigner`.
-   Keep database access and R2 credentials in server-only modules.
-   Use server-generated short-lived presigned upload URLs; never expose R2 secret credentials in the browser.
-   Use an explicit media service boundary so storage provider details do not leak into article/editor components.
-   Define database constraints and indexes for unique slugs, status/publication queries, category/tag relations, and media references.

### Hosting

-   Vercel for application deployment.
-   DNS managed through the user's registrar/provider.
-   Use a separate Vercel project for Journal so the existing portfolio
    remains independent.
-   Connect the chosen subdomain to the Journal project after confirming
    the exact root domain and DNS instructions.

### Environment variables

Document required variables in `.env.example`. Never commit real credentials. Expected server-only configuration includes `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET_NAME`, and `R2_PUBLIC_URL` (plus the canonical site URL). Validate required environment variables at startup. Do not prefix secrets with `NEXT_PUBLIC_`.

## 10. Performance, scrolling, and reliability requirements

- Use native browser scrolling; do not hijack wheel/touch input or implement scroll-jacking.
- Keep scrolling smooth on common mid-range mobile devices by limiting main-thread work, heavy client components, large images, and expensive effects.
- Avoid parallax, continuous animation, scroll-linked effects, and large animation libraries unless a measured user benefit justifies them.
- Reserve image/video dimensions or aspect ratios before media loads to prevent layout shifts.
- Lazy-load below-the-fold media; prioritize the actual LCP image.
- Use `scroll-margin-top` for in-page heading anchors when a sticky header is present.
- Respect `prefers-reduced-motion`; avoid motion as the only way to reveal content.
- Preserve browser-native history, back/forward navigation, and accessible anchor behavior.
- Prefer crawlable pagination over infinite-scroll-only article discovery.
- Target Core Web Vitals at the 75th percentile: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1. These are targets, not guarantees.
- Include graceful loading, empty, error, retry, and not-found states. Preserve editor content when saving or uploading fails.
- Verify responsive behavior at narrow mobile widths, tablets, laptops, and wide desktops.

## 11. Acceptance criteria

The first release is ready when:

1.  A visitor can open the homepage and browse published articles.
2.  Every published article has a stable, shareable URL.
3.  Unknown and unpublished articles return a proper 404.
4.  The owner can sign in securely.
5.  The owner can create, edit, preview, publish, unpublish, and delete
    articles.
6.  Draft content is never exposed publicly or indexed.
7.  Categories and tags work consistently.
8.  Images can be uploaded to Cloudflare R2 and rendered responsively; media metadata is stored in Neon.
9.  Article metadata, canonical URLs, sitemap, robots, and structured
    data are implemented.
10. Public pages are responsive, keyboard accessible, and readable.
11. No critical console errors, broken links, or failing core user flows
    remain.
12. The existing portfolio deployment is not disrupted.

## 12. Analytics and measurement

Track only useful, privacy-conscious signals: - Published article
count. - Top viewed articles, if analytics is enabled. - Search queries
only if there is a clear privacy policy and purpose. - Core Web Vitals
and crawl/indexing status.

Do not add tracking scripts by default. Select an analytics provider
only after deciding whether it is necessary.

## 13. Risks and mitigations

  -----------------------------------------------------------------------
  Risk                                Mitigation
  ----------------------------------- -----------------------------------
  AI creates generic template-like UI Enforce DESIGN.md and AGENTS.md;
                                      review page composition manually

  Drafts leak to public               Server-side filtering, authorization
                                      tests, sitemap tests

  SEO metadata duplicated             Central metadata utilities and
                                      per-page tests

  Rich-text content unsafe            Validate schema and sanitize
                                      rendered output

  Images slow pages                   Responsive optimized images,
                                      dimensions, lazy loading

  Scope grows too early               Ship P0 first; defer comments,
                                      multi-author, newsletter

  Existing portfolio is affected      Separate Vercel project and DNS
                                      records; verify before changing

  Domain spelling/DNS mismatch        Confirm exact registered domain
                                      before configuring subdomain
  -----------------------------------------------------------------------

## 14. Delivery phases

1.  **Foundation:** confirm domain, repo, stack versions, environment,
    and data model.
2.  **Design:** approve homepage direction and design system before
    implementing all pages.
3.  **Public experience:** homepage, journal list, article detail,
    categories, archive, about.
4.  **CMS:** authentication, dashboard, editor, media, publishing
    workflow.
5.  **SEO and quality:** metadata, structured data, sitemap, robots,
    accessibility, performance, security.
6.  **Launch:** deploy to Vercel, connect subdomain, verify HTTPS, test
    production flows, submit sitemap to Search Console.

------------------------------------------------------------------------

## 15. Product principles

-   Content is the product; decoration is secondary.
-   Readability outranks novelty.
-   A page should have one clear primary purpose.
-   Every feature must solve a real user problem.
-   Public content must be fast and crawlable.
-   The admin experience should be efficient, not visually overdesigned.
-   Never sacrifice accessibility, security, or SEO for visual effects.
-   Public pages contain only owner-authored records. Test fixtures remain
    isolated from the application content source and public build.

## 16. Interactive archive terminal

- `/archive` may present the published archive as a read-only virtual
  filesystem: root, year, month, and entry-file levels.
- The terminal must use indexed published entries with UTC year/month
  grouping and must not expose drafts, scheduled entries, or future
  publication dates.
- Command parsing is allowlisted and output is structured, never HTML.
  Shell syntax, evaluation, arbitrary URLs, and mutations are prohibited.
- The server-rendered session and native list disclosure remain accessible
  without JavaScript. Browser history lasts for the current tab in
  `sessionStorage` and is limited to 50 command strings.
