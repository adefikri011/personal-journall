# DESIGN --- Journal

**Visual Design System & Experience Guidelines**

-   **Product:** Journal
-   **Version:** 1.2
-   **Status:** Approved visual direction
-   **Visual direction:** Meja Kerja × Digital Documentary
-   **Reference principle:** Take inspiration from the clarity,
    hierarchy, and storytelling of editorial websites such as the
    supplied HMIF reference; do not reproduce its exact layout, assets,
    branding, or content.

------------------------------------------------------------------------

## 1. Design philosophy

Journal should feel like a personal desktop arranged for reading and
remembering: calm, confident, precise, and human. The homepage's "Meja
Kerja" concept treats each section as a useful window into real writing,
categories, milestones, photographs, or archive dates.

The visual language combines: - **Swiss editorial design:** disciplined
grids, clear hierarchy, typographic contrast, alignment, and generous
whitespace. - **Documentary storytelling:** authentic photographs,
captions, dates, context, and narrative sequencing. - **Digital
utility:** fast navigation, accessible controls, clear states, and
responsive behavior.

### Design principles

1.  **Clarity over decoration.** Every element must have a purpose.
2.  **Typography does the heavy lifting.** Avoid decorative UI where
    hierarchy can solve the problem.
3.  **Whitespace is structural.** Spacing must create grouping and
    rhythm, not random empty areas.
4.  **Photography supports the story.** Never add images merely to fill
    space.
5.  **Consistency without monotony.** Use a repeatable system but vary
    editorial composition intentionally.
6.  **Content-first.** Article reading comfort is more important than
    visual novelty.
7.  **Quiet interaction.** Motion and hover states should be subtle and
    functional.
8.  **No template aesthetics.** Avoid generic SaaS dashboard patterns on
    public pages.

## 2. Visual identity

### Brand name

Use `journal.` as the short wordmark in the navigation. Keep it
typographic; do not invent a complex symbol unless a later brand
exercise justifies one.

### Voice

-   Clear
-   Thoughtful
-   Direct
-   Editorial
-   Warm but not overly casual

Avoid exaggerated marketing language such as "revolutionary", "the
ultimate platform", or generic AI-style slogans.

### Suggested tagline

**A space for writing, documenting, and keeping ideas.**

Use it as a starting point, not mandatory copy on every page.

## 3. Color system

Use warm paper and near-black ink as the base, pine for window title bars
and the "Sekarang" section, marigold for active navigation and the primary
address chip, and a single documented tint for each category. Wallpaper
sections use the pale paper tint with a subtle dot pattern.

  Token                         Hex         Usage
  ----------------------------- ----------- -------------------------------
  `--color-canvas`              `#F3EEDF`   Main paper background
  `--color-wallpaper`           `#E9E3CF`   Alternating section background
  `--color-surface`             `#FFFDF6`   Window content surfaces
  `--color-ink`                 `#17150F`   Text, borders, and focus
  `--color-ink-secondary`       `#55503F`   Secondary text and metadata
  `--color-line`                `#D8D0BF`   Dividers
  `--color-pine`                `#1F3A30`   Window title bars and Now section
  `--color-pine-ink`            `#EDE6D3`   Text on pine
  `--color-mark`                `#F2C94C`   Highlight, primary action, active
  `--color-category-academic`   `#F2C94C`   Academic
  `--color-category-campus`     `#9CC5A1`   Campus & Organization
  `--color-category-technology` `#8DB7E8`   Technology & Learning
  `--color-category-projects`   `#F08C6C`   Projects & Experiments
  `--color-category-personal`   `#E8B4B8`   Personal Notes
  `--color-category-events`     `#B9A6E3`   Events & Documentation
  `--color-success`         `#34745B`   Success states
  `--color-warning`         `#9A6A27`   Warning states
  `--color-danger`          `#A44743`   Destructive/error states

### Color rules

-   The canvas remains warm off-white; surfaces are used for Window
    content.
-   Pine is used for Window title bars and the "Sekarang" section.
-   Marigold is allowed for the primary AddressChip, active navigation
    blocks, and one thin headline highlight. Do not use it as a large
    section background.
-   The one headline highlight sits beneath the text and uses
    `box-decoration-break: clone` across wrapped lines.
-   Do not add gradients, blur, decorative color fields, or random colors.
-   Category tint values live in one centralized map. Always show the
    category name as text; ink text must meet WCAG AA contrast on each tint.
-   Status colors must also have text/icon labels; never rely on color
    alone.
-   Verify text contrast against WCAG 2.2 AA for every token combination.

### Owner-approved visual exceptions

For the homepage concept, the combined Jejak page, the Koleksi chapter
rail, and shared navigation/footer, the owner has approved:

-   Window components may use a 2px ink border with a hard, unblurred
    ink shadow of 4px desktop and 3px mobile.
-   Photo Windows may rotate statically by +1.5, -1, +2, and -1.5 degrees
    at viewports 768px and wider; mobile remains straight. Jejak photo
    clusters may also use static rotations no larger than 2 degrees only
    at 768px and wider.
-   Category folders may use their mapped tints, always with visible
    labels and ink text.
-   Wallpaper sections may use a subtle 1px CSS dot pattern.
-   Only the Koleksi Rel Bab may use the approved pocket interaction:
    opening/closing animates its items with transform and opacity, and its
    own height with `grid-template-rows`. Opening lasts at most 380ms;
    closing lasts at most 260ms. A desktop rail may animate once on first
    load. Run these animations only with
    `prefers-reduced-motion: no-preference`; with reduced motion, the
    interaction remains immediate and functional. This exception does not
    extend to other collection controls or content.

No other gradient, glow, blur, floating decoration, or continuous motion
is approved.

### Dark mode

Do not implement dark mode in the first release unless it can be done
with a complete, tested token set. A half-implemented dark mode is worse
than a polished light theme.

## 4. Typography

### Font families

-   **Headings and interface:** Bricolage Grotesque.
-   **Filenames, paths, dates, metadata, and status bars:** JetBrains Mono.
-   **Long-form article body only:** Newsreader.
-   Load with `next/font`, `display: swap`, robust fallbacks, and only the
    required weights: Bricolage Grotesque 400--800, JetBrains Mono
    400/500, and Newsreader 400--700 normal plus italic.
-   Provide robust system fallbacks.

Suggested CSS:

``` css
--font-sans: "Bricolage Grotesque", ui-sans-serif, system-ui, sans-serif;
--font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, monospace;
--font-article: "Newsreader", Georgia, serif;
```

### Type scale

Use a consistent scale. Sizes below are desktop starting points; adapt
fluidly on smaller screens.

  Token           Desktop        Mobile Usage
  --------- ------------- ------------- -------------------------
  Display     clamp(2.75rem, 8vw, 5.25rem) / 1.02  Same scale  Homepage hero
  H1          48px / 1.08   36px / 1.15 Page/article title
  H2          36px / 1.16   30px / 1.22 Major sections
  H3          28px / 1.20   24px / 1.30 Article sub-sections
  H4          21px / 1.30   19px / 1.35 Minor headings
  Lead        21px / 1.60   19px / 1.55 Intro/excerpt
  Body        19px / 1.75   18px / 1.70 Article body
  UI body     15px / 1.50   14px / 1.50 Navigation/forms
  Small       12--13px      12--13px      Metadata
  Eyebrow     11--12px      11--12px      Short section labels

Line-height is a ratio. Use font weight intentionally: - Display/H1:
600--700 depending on font rendering. - H2/H3: 600. - Body: 400. - UI
labels: 500--600. - Metadata: 400--500.

### Typography rules

-   Avoid using too many font families or weights.
-   Avoid all-caps for long labels; reserve it for short metadata
    labels.
-   Use Bricolage Grotesque for headings and interface text, JetBrains
    Mono for filenames, dates, and metadata, and Newsreader for article
    body copy.
-   Body copy should not be justified.
-   Article body size is an intentional editorial decision: 19px/1.75
    on desktop and 18px/1.7 on mobile, in a 680--720px reading column.
-   Homepage display headlines use `clamp(2.75rem, 8vw, 5.25rem)`, 1.02 line
    height, and `-0.02em` tracking. One short phrase may be italic.
-   Entry metadata uses JetBrains Mono at 12--13px with tabular numerals.
-   Use comfortable paragraph spacing, typically 16--20px.
-   Do not set body text below 16px on mobile.
-   Keep headings concise and avoid excessive line breaks forced with
    `<br>`.

## 5. Layout and grid

### Global container

-   Maximum content width: **1152px**.
-   Standard desktop horizontal page padding: **32px**.
-   Tablet horizontal padding: **24px**.
-   Mobile horizontal padding: **16px**.
-   Very narrow mobile minimum horizontal padding: **16px**.
-   Article reading column: **680--740px** maximum.
-   Wide editorial feature area: **900--1100px** maximum.

### Grid

-   Desktop: 12-column grid.
-   Tablet: 8-column grid.
-   Mobile: 4-column grid.
-   Desktop gutter: 24px.
-   Tablet gutter: 20px.
-   Mobile gutter: 16px.

Do not force every section into equal cards. Use columns, editorial
rows, text blocks, image/text pairings, and dividers where appropriate.

### Vertical rhythm

Use a 4px base spacing scale:
`4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 120`.

Recommended use: - 4--8px: icon-to-label or tight inline spacing. -
12--16px: related text/control spacing. - 20--24px: card/list item
internal spacing. - 32--40px: related component groups. - 48--64px:
section internal spacing. - 80--120px: major homepage section
separation.

Avoid arbitrary one-off spacing values. If a layout needs an exception,
document why.

### Section spacing

-   Homepage hero to first content section: 64--88px desktop; 48--56px
    mobile.
-   Between major homepage sections: 80--104px desktop; 56--72px mobile.
-   Between article body sections: 36--48px.
-   Between article paragraphs: 16--20px.
-   Between heading and following paragraph: 12--16px.
-   Between list items: 8--12px.

## 6. Navigation

### Public header

-   Desktop/tablet header is static, 56--64px high, with the wordmark aligned
    to the 1152px content container.
-   Primary navigation: Beranda, Koleksi, Arsip, Jejak, Tentang.
-   At 1024px and wider, show all five links inline. At 768--1023px,
    show Beranda, Koleksi, Arsip, and Jejak plus a "Lainnya" menu for
    Tentang.
-   Below 768px, the non-sticky header contains only `journal.`. A fixed
    bottom dock plus safe-area inset contains Koleksi, Arsip, Jejak, and
    Menu; icons always have visible text labels.
-   The active route has `aria-current="page"` and a marigold block; it
    must not rely on color alone.
-   Menu uses native `<dialog>.showModal()` with the five public links,
    focus containment, Escape dismissal, scroll lock, route-change
    dismissal, and focus restoration to Menu. Style its title bar like a
    Window and limit opacity/translateY transitions to 160ms, disabled
    for reduced motion.
-   Reserve bottom padding for the mobile dock. Anchor targets and
    keyboard focus must never be covered by it.
-   The public header is never sticky.

### Footer

-   Style it as a clear status/footer bar with the documented pine/canvas
    contrast and a top ink border.
-   Keep it contained within the page container and avoid clipped edges.
-   Include wordmark, short description, useful site/chapter links,
    real social destinations only, copyright, and back-to-top.
-   Keep columns compact and editorial rather than dashboard-like.

## 7. Homepage composition

The homepage's "Meja Kerja" concept treats each section as a useful window
into real content, not a dashboard or a decorative mock desktop.

Use this exact sequence. A section appears only when its required data
exists, except Moments, which gets a clear empty Window when no authentic
photos exist:

1.  A labeled, non-yellow fixture status strip in demo mode.
2.  Hero with one headline, one highlighted phrase, a short description,
    primary "Baca jurnal" AddressChip, archive link, and a Window of recent
    files. Use real slugs as filenames, titles, categories, publication
    dates, and reading times. Show the latest article preview on tablet and
    desktop, but not on mobile.
3.  "Folder tulisan": category folders with authentic descriptions and
    accurate article counts.
4.  Featured writing only when a featured post has authentic cover media.
5.  "Sekarang": a data-backed Window with the actual filename, update date,
    heading, and description.
6.  Milestones as a dated log with category tint and readable label.
7.  Moments as small photo Windows only for authentic media; otherwise
    state that no authentic photos are available and link to `/jejak#foto`.
8.  Archive as a native disclosure tree of years and months, linking to
    the archive page's real month anchors.
9.  Footer with wordmark, useful site and chapter links, copyright, and
    back-to-top.

### Hero rules

-   One primary headline only.
-   Target headline width: 8--10 words or 2--4 lines depending on
    viewport.
-   Supporting copy: ideally 1--3 short lines.
-   Do not use giant decorative background shapes, gradients, or
    floating UI.
-   Avoid fake statistics, fake activity indicators, and fabricated
    article counts.
-   Avoid generic phrases such as "Welcome to my digital world".

### Featured story

-   Display an authentic cover only when one is available.
-   Demo/fixture illustrations are not editorial imagery and must not be
    displayed as article covers or decorative hero assets.

### Latest writing list

-   Prefer a list with title, category, date, and optional excerpt.
-   Use 1px separators and clear vertical rhythm.
-   Keep metadata secondary.
-   Do not turn every article into a large rounded card.

## 8. Collection page

-   `/journal` is the Koleksi hub; `/categories/[slug]` is the canonical
    chapter-filtered view. `/categories` redirects permanently to
    `/journal`.
-   The Koleksi heading, breadcrumbs, header, and footer share the
    1152px site container and align to the same inner edge. The heading
    remains in that container at every viewport.
-   At 1024px and wider, keep the entire workspace inside the 1152px
    container in two zones: a 256px chapter rail, a 32px gap, and a
    flexible content column. Do not hang rails or content outside the
    container. At 768--1023px, stack the horizontal chapter rail, full-
    width format drawer, and results in that order. Never create page-level
    horizontal overflow.
-   Use a persistent chapter rail with seven numbered nodes: Semua and
    the six chapters in PRD order. Links are server-rendered, and a
    chapter with zero published entries is visibly disabled.
-   At 1024px and wider, the chapter rail is vertical and the Laci Format
    sits above results in the content column. At 768--1023px, the chapter
    rail is horizontal and precedes a full-width Laci Format and results.
    Below 768px, show a plain-text page heading and a chapter label above a
    bare horizontal scroller. Only that scroller bleeds to the viewport
    edge. Put mobile format controls inside one compact native disclosure.
-   The Laci Format is a flat surface with a 2px ink border, 10px radius,
    3px hard shadow, and 12px padding. Its first row has four equal-width
    extension tabs, followed by a divider and one aligned tools row:
    merged search, one sort toggle, and list/gallery view links. Active
    filters appear as individually removable sticker labels. It is a
    server-rendered component with crawlable links and a GET search form;
    changing a filter preserves other query controls and resets pagination.
    Below 640px, format tabs use a 2-by-2 grid and view labels become
    visually hidden while their accessible names remain.
-   Only the chapter rail may be sticky, and only at 1280px and wider when
    the viewport is at least 720px tall. Use `calc(var(--scroll-offset) +
    16px)` for its sticky top. The desktop rail is not internally
    scrollable; tablet and mobile use a native horizontal chapter scroller.
    Keep Window overflow visible and provide enough internal padding for
    hard shadows.
-   Chapter items have at least 44px height, 10px gaps, and can grow to
    fit a two-line label. Show the accurate count in a small top-right
    badge; never truncate a chapter name. The active chapter uses an ink
    node, a checkmark, a 3px label border, underline, and hard shadow;
    category tint remains visible and is not the selection indicator.
    Ordinary items have no shadow; hover and active states may use one.
-   Below 768px, use native horizontal scrolling, hide the scrollbar,
    show part of the next item, and center the active item by scrolling
    the scroller itself, never the document.
-   Controls use GET query parameters for kind, sort, search, view, and
    pagination. Search, filters, sorting, view, and pagination remain
    usable without JavaScript.
-   The default list is numbered and prioritizes actual filenames,
    titles, excerpts, chapter labels, dates, and kind-specific metrics.
    Gallery entries use a compact Window only when media exists; text-only
    entries remain editorial text cells.
-   List pages show 12 entries; gallery pages show 24. Empty results and
    empty chapters have explicit recovery links.
-   List rows use a 56px number column, flexible text column, and optional
    176px media column at 768px and wider. On mobile, show the number and
    filename together above the title. Keep filename-to-title and
    title-to-excerpt spacing at 8px, excerpt-to-metadata at 12px, and
    vertical row padding at 20px whether or not media exists. Titles wrap
    at word boundaries, excerpts clamp to two lines, and media never
    overlays text.
-   Query variants canonicalize to the base route and are
    `noindex,follow`; empty chapters are not indexed.
-   Derive entry kind only from stored data. A cover alone does not make
    an article a photo entry. Demo fixtures are visibly labelled and
    never appear in production mode.

## 9. Article detail page

### Reading column

-   Main text width: 680--720px.
-   Center the reading column within a wider page container.
-   Article title width should remain readable; avoid very long line
    lengths.
-   Body text: 19px/1.75 desktop and 18px/1.7 mobile. This is an
    intentional editorial choice.
-   Paragraph max line length: roughly 65--80 characters.
-   Links should be distinguishable beyond color alone, such as
    underline or clear hover/focus treatment.

### Article header

Order: 1. Category/section label. 2. H1 title. 3. Excerpt/deck, if
available. 4. Publication date and reading time. 5. Cover image, if
available. 6. Article body.

### Article body

-   H2/H3 hierarchy must be consistent.
-   Images must have correct aspect ratio, caption, and alt text.
-   Code blocks must wrap or scroll without breaking the page.
-   Tables must remain usable on narrow screens.
-   Blockquotes should have restrained styling and clear semantic
    markup.
-   Avoid oversized drop caps unless a deliberate editorial design
    decision is made.

### Reading utilities

-   Share/copy-link controls should be compact.
-   Table of contents appears only when the article has enough headings
    to justify it (four or more). At 1024px and wider, place it in a
    compact sticky rail on the left; do not make the header sticky.
-   Give article headings scroll margins so table-of-contents links
    reach a visible target.
-   Reading progress indicator is optional and must not obscure content.
-   Related articles should be placed after the article, not interrupt
    reading.

## 10. Archive and category pages

-   Archive should prioritize year and month navigation.
-   Use a restrained year spine and chronological, numbered entry lists.
-   Category routes are chapter-filtered Koleksi pages and use the shared
    persistent chapter rail; do not create a separate category index.
-   Each chapter page has a unique H1, visible Koleksi breadcrumb, mapped
    title-bar tint, and accurate counts.
-   Empty category pages remain accessible, use a calm explanation, are
    noindex, and offer a useful next link.
-   Avoid showing arbitrary counts unless counts are accurate and
    useful.

## 11. Admin design

Admin is a productivity tool, not a public editorial page.

### Admin layout

-   Desktop sidebar: 240--256px.
-   Main content max width: 1200px.
-   Main content padding: 32px desktop, 20px mobile.
-   Sidebar collapses into an accessible mobile navigation.
-   Use clear labels and familiar patterns.
-   Keep dashboard metrics limited to real, actionable values.

### Article editor

-   Editing canvas should be wide enough for comfortable writing.
-   Use a centered writing column around 720--800px.
-   Toolbar should be compact and grouped by function.
-   Show title, slug, status, last-saved state, and publish action
    clearly.
-   Separate writing from metadata controls.
-   Preview should resemble the actual public article page.
-   Never show fake autosave success; show pending, saved, or error
    state accurately.

### Forms and controls

-   Input height: 44--48px.
-   Button height: 40--44px.
-   Control radius: 6--10px.
-   Label above input, not placeholder-only.
-   Error messages adjacent to the relevant field.
-   Destructive actions require confirmation.
-   Use disabled/loading states correctly.

## 12. Components and shape language

### Radius

-   Small controls: 6px.
-   Standard inputs/buttons: 8px.
-   Image/media container: 4--8px.
-   Larger panel: 10--12px.
-   Avoid excessive pill shapes.
-   Do not wrap every text section in a card.

### Borders and shadows

-   Use subtle 1px rules for ordinary page content.
-   A Window alone may use a 2px ink border and a hard, unblurred
    4px desktop / 3px mobile shadow.
-   Do not apply Window borders or shadows to every item inside a Window.
-   Avoid nested bordered containers, glassmorphism, and blur.

### Buttons

-   Primary general controls: use documented semantic tokens.
-   Homepage primary AddressChip: marigold with ink text and its real
    route shown in JetBrains Mono.
-   Secondary: neutral surface with border.
-   Tertiary: text link/button.
-   Destructive: explicit danger treatment.
-   Use concise action labels such as "Publish", "Save draft",
    "Preview".
-   Do not use vague labels such as "Let's go".

### Links

-   Inline article links must be visually recognizable.
-   Navigation links need hover and focus states.
-   Do not make plain text look clickable if it is not interactive.

### Icons

-   Use one consistent icon family and stroke weight.
-   Icons must support a label or have an accessible name.
-   Do not use icons as decoration in every heading.
-   Do not mix emoji with interface icons.

### Homepage primitives

-   **Window:** 2px ink border, 10px radius, hard unblurred 4px shadow
    (3px mobile), 40px title bar, three hollow 8px controls, mono path
    title, optional real-action link, and optional 32px fact-based status
    bar. Section headings remain outside the Window.
-   **FolderIcon:** inline SVG tab/body with 2px ink stroke and mapped
    category tint; category names remain visible text.
-   **FileRow:** one full-row link. Desktop includes actual filename, title,
    category, date, and reading time; mobile keeps title then mono slug/date.
-   **AddressChip:** 44px minimum height, 2px ink border, 8px radius,
    file icon, action label, real route, and arrow. Primary uses marigold;
    secondary uses surface. Hover lift/shadow is 160ms and reduced-motion
    aware.

## 13. Imagery and media direction

-   Prefer authentic user-provided photographs, screenshots, diagrams,
    or relevant article visuals.
-   Do not generate generic AI images to fill empty space.
-   Do not use random stock photos that imply an event or person that
    did not occur.
-   Use consistent crop behavior.
-   Add descriptive alt text for meaningful images.
-   Decorative images use empty alt text.
-   Provide captions when context, source, or credit is important.
-   Optimize image formats and sizes.
-   Avoid background images behind long text.

## 14. Motion and interaction

-   Motion should communicate state or support orientation.
-   Typical micro-transition duration: 140--220ms.
-   Use ease-out for entering and ease-in for exiting.
-   Prefer opacity and small transform changes.
-   Avoid parallax, scroll-jacking, cursor-following effects, and
    perpetual animations. The only approved scroll-driven motion is
    described in "Scrolling and long-page experience" below.
-   Respect `prefers-reduced-motion`.
-   Every interactive element needs hover, focus-visible, active,
    disabled, and loading states as relevant.
-   Do not animate layout in ways that cause content shift.

## 15. Responsive behavior

### Breakpoint guidance

Use the project's Tailwind breakpoints unless a measured need requires
custom values: - Small: below 640px. - Medium: 640--767px. -
Large/tablet: 768--1023px. - Desktop: 1024--1279px. - Wide: 1280px and
above.

### Mobile rules

-   Single-column reading and listing layouts.
-   16--20px page padding.
-   Body text at least 16px.
-   Touch targets ideally 44×44px.
-   Navigation collapses accessibly.
-   Avoid tiny metadata clusters.
-   No horizontal page overflow.
-   Keep article images within viewport width.
-   Do not shrink desktop layouts proportionally; recompose them for
    mobile.

### Wide desktop rules

-   Do not stretch article text across the whole viewport.
-   Use whitespace and a controlled max-width.
-   Avoid excessive empty space caused by overly narrow content.
-   Maintain alignment between header, hero, and content sections.

## 16. Accessibility

-   Target WCAG 2.2 AA.
-   Use semantic landmarks: header, nav, main, article, aside, footer.
-   Maintain logical heading order.
-   All controls must be keyboard operable.
-   Provide visible focus indicators.
-   Ensure adequate contrast.
-   Use descriptive link text.
-   Provide form labels and accessible error announcements.
-   Ensure dialogs trap and restore focus correctly.
-   Provide text alternatives for informative images.
-   Respect reduced motion and zoom.
-   Do not use color alone to indicate status.

## 17. SEO-aware design

Design decisions must support SEO: - Keep the page title and article
title visible and semantically structured. - Render article text in
crawlable HTML. - Do not hide important content behind tabs, accordions,
or client-only loading. - Keep headings meaningful and hierarchical. -
Provide space for unique excerpt/description. - Use stable image
containers to avoid layout shift. - Make breadcrumbs visible when
implemented. - Ensure pagination links are crawlable. - Avoid duplicate
title/description patterns across all pages. - Do not let visual
components replace semantic HTML.

## 18. Anti-patterns --- do not use

-   Generic three-card feature grids as the default for every section.
-   Gradient mesh backgrounds, blobs, glowing orbs, and random
    decorative circles.
-   Glassmorphism panels.
-   Excessive rounded corners and pill badges.
-   Huge empty hero sections with meaningless copy.
-   Fake metrics, fake testimonials, fake user avatars, fake
    notifications.
-   Random stock images unrelated to actual content.
-   Emoji used as primary interface icons.
-   Excessive animation and scroll effects.
-   Inconsistent spacing and arbitrary font sizes.
-   Low-contrast gray text.
-   Tiny mobile typography.
-   Repeated card-with-icon layouts.
-   Decorative lines and labels without information value.
-   Placeholder content left in production.

## 19. Design QA checklist

Before approving a page: - \[ \] The page has one clear visual
hierarchy. - \[ \] The primary purpose is obvious within a few
seconds. - \[ \] Alignment follows the grid. - \[ \] Spacing uses the
documented scale. - \[ \] Typography uses the defined type scale. - \[
\] Text line lengths are comfortable. - \[ \] No unnecessary cards,
gradients, blobs, or shadows. - \[ \] Images are relevant, correctly
cropped, and optimized. - \[ \] Mobile layout is intentionally
composed. - \[ \] Keyboard focus is visible. - \[ \] Contrast is
sufficient. - \[ \] Empty, loading, error, and success states are
designed. - \[ \] Semantic HTML and heading hierarchy are correct. - \[
\] No fabricated data or placeholder copy remains. - \[ \] The page
feels consistent with the rest of Journal.

------------------------------------------------------------------------

## 20. Design tokens starter

Use tokens rather than scattering raw values through components. Adapt
syntax to the project's Tailwind/CSS setup.

``` css
:root {
  --color-canvas: #F3EEDF;
  --color-wallpaper: #E9E3CF;
  --color-surface: #FFFDF6;
  --color-surface-muted: var(--color-line);
  --color-ink: #17150F;
  --color-ink-secondary: #55503F;
  --color-line: #D8D0BF;
  --color-pine: #1F3A30;
  --color-pine-ink: #EDE6D3;
  --color-mark: #F2C94C;
  --color-category-academic: #F2C94C;
  --color-category-campus: #9CC5A1;
  --color-category-technology: #8DB7E8;
  --color-category-projects: #F08C6C;
  --color-category-personal: #E8B4B8;
  --color-category-events: #B9A6E3;

  --font-sans: "Bricolage Grotesque", ui-sans-serif, system-ui, sans-serif;
  --font-editorial: "Bricolage Grotesque", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, monospace;
  --font-article: "Newsreader", Georgia, serif;

  --content-max: 1152px;
  --reading-max: 704px;

  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  --space-12: 48px;
  --space-16: 64px;
  --space-20: 80px;
  --space-24: 96px;

  --radius-sm: 6px;
  --radius-md: 8px;
  --radius-lg: 12px;
}
```

Tokens are a starting contract. If implementation reveals a real
accessibility or usability issue, revise the token deliberately and
update this document.

## 21. Meja Kerja homepage

-   The homepage desktop metaphor uses useful windows: writing is a file,
    categories are folders, milestones are dated logs, photos are photo
    windows, and archive is a year/month tree.
-   Every metaphor must expose real information such as a slug, path,
    count, date, or update timestamp. Do not add decorative windows,
    invented filenames, or invented content.
-   Use authentic covers and Moments photos only. Fixture artwork is not
    authentic media and must not be presented as a cover or photograph.
-   A category tint always accompanies a visible category label and
    readable ink text. Keep tints centralized.
-   The desktop photo-window rotation is static, alternating, and no
    greater than 2 degrees; mobile photos remain unrotated.
-   Wallpaper dots are a restrained CSS background-image texture.
-   Demo content remains explicitly identified as local fixture data and
    stays `noindex`; do not present it as a real personal record.


## 22. About: Desktop Ade

- About is a factual owner profile inside Journal, not a portfolio. Use only
  the verified identity, link destinations, and supplied draft copy in
  `src/content/about.ts`. Do not add project lists, skills, a CV, or
  achievements.
- Keep the page in the shared 1152px container. The opening profile uses four
  data-bearing Windows: a real portrait preview, `profil.txt`, a Terminal
  listing every category and its real entry count (including zero), and an
  inbox of up to five recent entries. If the portrait is absent, show its
  filename in a plain empty state without an avatar or illustration.
- Window tones are `pine`, `marigold`, `ink`, and `light`; use them on About
  only and preserve the default appearance of every other Window. Build the
  Finder from the supplied three link groups and the existing FolderIcon.
  External links open in a new tab with `rel="me noopener noreferrer"`; email
  remains a `mailto:` link.
- Reuse the existing homepage "Sekarang" component and data source when
  present. Derive the journal count, earliest publication year, category
  totals, latest entries, and status dates from the existing collection
  catalog; do not hardcode content statistics.
- Finder items may use the approved paper reveal: a paper marked "buka"
  moves up 8px while the folder body rises 2px. Restrict transitions to
  transform and opacity, 160ms, hover-capable devices, and
  `prefers-reduced-motion: no-preference`. Stagger applies only to the six
  supplied link folders.
- About-only `.reveal`, `.clip-reveal`, and `.stagger` scroll effects are
  native view-timeline CSS, gated by feature support and
  `prefers-reduced-motion: no-preference`. Use forward-only fill so elements
  remain visible before their timeline enters; unsupported browsers and
  reduced-motion settings show all content immediately. Parallax is limited
  to the actual portrait at 768px and wider.
- The About `Person` JSON-LD must match visible verified facts and links.
  Include no email, street address, or inferred personal details. The
  colophon may list only fonts loaded by the app and technologies present in
  `package.json`.

## 23. Scrolling and long-page experience

Scrolling is a core part of the reading experience and must remain native, predictable, and lightweight.

- Use browser-native vertical scrolling. Never hijack wheel, touch, trackpad, keyboard, or browser history behavior.
- Do not use scroll-jacking, cursor-following effects, scroll pinning, or JavaScript scroll listeners.
-   The owner approves only the small non-content enhancements below and the scoped About effects in section 22. They are wrapped in `@supports` and `@media (prefers-reduced-motion: no-preference)`. About reveal animations use forward-only fill so content remains visible before entering a timeline; unsupported features and reduced motion leave it visible without effects.
- Preserve native route navigation, browser history, back/forward behavior, and scroll restoration. Root smooth scrolling must use `data-scroll-behavior="smooth"` on `<html>` so Next.js can avoid smooth behavior during route restoration.
- Set root `scroll-padding-top` and in-document `scroll-margin-top` from the `--scroll-offset` token. Use `scrollbar-gutter: stable`; do not use mandatory scroll snapping.
- Do not use scroll-linked opacity, filters, clipping, parallax, or transforms on text or media outside the narrowly scoped About effects in section 22. Keep all other content fully visible and crisp at every scroll position.
- Jejak's horizontal photo strip may use native `scroll-snap-type: x proximity`; vertical page scrolling must never snap.
- The Jejak active-month index may use one small `IntersectionObserver`; do not add a scroll handler or use JS to animate content.
- The fixed 3px reading-progress indicator uses `scroll(root)` and is hidden when scroll timelines are unsupported, reduced motion is requested, or the current route is under `/admin`.
- The Jejak spine fill and node highlight may use `view()` timelines because they are decorative only; the line may animate by `transform` and its node fill by `opacity`.
- Smooth-scroll behavior applies to anchor navigation only; route transitions and restoration remain browser/Next.js controlled.
- The public header is not sticky. The only sticky public element is the article contents rail on desktop when at least four headings exist; provide correct anchor offsets with `scroll-margin`.
- Keep reading progress indicators optional, thin, and non-obstructive. Do not add them if they cause layout or interaction complexity.
- Use stable image/video aspect ratios and explicit dimensions so content does not jump while media loads.
- Lazy-load below-the-fold media. Do not lazy-load the primary above-the-fold/LCP image.
- Use `content-visibility: auto` only after testing its impact on accessibility, find-in-page, anchor navigation, and layout; it is not a default optimization.
- Keep transitions short and limited to opacity/transform where appropriate. Never animate large layout regions while the user scrolls.
- Respect `prefers-reduced-motion: reduce` and ensure all content remains available without animation.
- Test long articles with many headings, images, code blocks, tables, and embedded media on real mobile-sized viewports.
- Ensure anchor links, table of contents, back-to-top controls (if present), browser back/forward, and restored scroll positions behave predictably.
- Avoid infinite-scroll-only navigation; use accessible, crawlable pagination for article archives.

## 23. Jejak timeline

- `/jejak` combines milestones and photo moments in one chronological timeline grouped by month, newest month first. The former `/moments` and `/milestones` routes redirect to photo and milestone anchors.
- Keep month/year anchors in the initial HTML. Show accurate total counts, date range, and latest update date; do not duplicate a separate year summary.
- Each month has a semantic heading, a dated milestone list, and a photo group. Use stable ordinal labels increasing from the oldest milestone.
- Match photos to milestones only through an explicit relation or an exact shared date. A photo shown with a milestone must not appear again in the month's gallery. Do not infer article links.
- Tint the milestone Window title bar from the centralized category map and retain the category name as text. Keep dates in `<time>` elements and titles in the heading outline.
- Adapt the photo display by count: one photo uses one Window, 2--4 use a cluster, 5--12 use a horizontal native scroller, and 13+ use a 12-image contact sheet with the remainder in native `<details>`. If at least three unassigned photos share an ISO week, show only the densest week in one weekly Window; display all other photos once using the count-based layout.
- Use stored filenames, dates, alt text, captions, and explicit image dimensions. Native links are the no-JavaScript fallback. A client dialog must restore focus, support Escape and previous/next navigation within the month, and lock body scrolling only while open.
- Omit empty months. When both datasets are empty, show a purposeful `jejak.log (kosong)` Window. Empty and fixture-only pages are noindex and excluded from the sitemap.
- Local test fixtures are permitted only in demo/noindex mode, visibly labelled as fixtures, with neutral flat SVGs and no fabricated personal history.

## 24. Performance and visual stability

- Prioritize perceived performance: render readable text and primary content early.
- Keep public article pages predominantly server-rendered and avoid unnecessary client-side hydration.
- Load only the font families and weights actually used; use optimized local or framework-supported font loading.
- Use responsive image sizes, modern formats where supported, and a deliberate fallback strategy.
- Use video posters and `preload="none"` or similarly conservative loading by default; video playback is optional and must not download large media before user intent.
- Avoid autoplay with sound. Do not automatically play large videos.
- Prevent layout shift from fonts, media, banners, and late-loading UI.
- Measure with Lighthouse and field Core Web Vitals where available; do not optimize based only on subjective impressions.
- Performance targets: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 at the 75th percentile. Treat these as engineering targets, not guarantees.

## 25. Responsive and interaction QA

- Verify narrow screens from 320px upward; no page-level horizontal overflow.
- Check header/menu behavior, long titles, metadata wrapping, article tables, code blocks, image galleries, and video controls.
- Ensure sticky UI never covers focused controls or anchor destinations.
- Test touch, keyboard, reduced motion, browser zoom, and focus visibility.
- Use real long-form content in visual QA; short placeholder text is insufficient.

## 26. Koleksi and Rel Bab

-   The Koleksi entry-kind adapter is derived from existing data; it is
    not a database schema change. Photo galleries require actual media
    records. Video persistence and Tiptap support remain proposals until
    owner approval.
-   Use one central category tint map. Each chapter sticker has a visible
    label, an inset dashed rule, and an accurate count. The current
    chapter uses an ink-filled node, checkmark, underlined name, 3px
    border, and hard shadow; its tint is not the selection indicator.
-   The path is vertical from 1024px up and horizontal at 768--1023px and
    below. Mobile has no visible Window around the chapter scroller or the
    category heading. Scroll the active item into view using only the
    native scroller.
-   Rel Bab is a pocket: its Window title bar is the opening, its active
    chapter appears as a non-link preview while folded, and its server-
    rendered chapter links remain the actual navigation. Desktop opens by
    default; mobile folds by default. Without JavaScript, the rail stays
    open and the toggle is hidden. State lasts across Koleksi route
    navigation but is not stored between visits.
-   Animate the pocket only in response to its toggle and once on initial
    desktop load. Use transform and opacity for ordered item movement and
    `grid-template-rows` only for this rail's own container. Keep the
    complete opening within 380ms and closing within 260ms. Reduced-motion
    users get immediate state changes. Never tie Koleksi motion to vertical
    scrolling.
-   Only the chapter rail is sticky, at 1280px and wider with a viewport
    at least 720px tall. Offset it by
    `calc(var(--scroll-offset) + 16px)`; do not constrain its height or
    add internal scrolling. The format drawer is never sticky.
-   The list and gallery are server-rendered, use native GET navigation,
    and keep pagination links crawlable. Videos use posters, native
    controls, `preload="none"`, and no autoplay only when an actual
    approved source exists.

## 27. Public loading states

-   Keep static page titles, labels, introductions, and section headings
    in the initial response. A skeleton must not replace text that can
    render without data.
-   Stream data-backed sections independently with Server Components and
    `Suspense`. On Koleksi query changes, key the results boundary from
    the serialized `searchParams`; do not key the page shell or controls.
-   Use the shared primitives in `src/components/desk/skeleton/`.
    Skeletons follow the real page container, columns, rows, and media
    ratios; use the existing `--color-line` token for their flat shapes.
-   Skeletons are static: no shimmer, pulse, gradient, or repeated
    animation. A loading region may fade in once after a 200ms delay
    (`120ms` duration). With reduced motion, keep the 200ms delay and
    reduce the fade to `1ms`.
-   Use `role="status"` with the screen-reader text `Memuat halaman...`.
    Mark decorative shapes `aria-hidden="true"` and keep skeleton
    content non-interactive.
-   Reserve the real layout's space while data streams. Full-page loading
    regions should be at least `70svh` and long enough to keep the footer
    below the viewport; section fallbacks should match their loaded
    section rather than use a generic page skeleton.

## 28. Archive terminal

- `/archive` is a read-only virtual filesystem. It uses the existing
  journal data and `UTC` year/month grouping; it must not expose drafts,
  scheduled entries, or entries published in the future.
- The terminal Window uses the owner-approved ink tone only on `/archive`.
  Its terminal tokens derive from existing tokens: `--term-bg`,
  `--term-fg`, `--term-dim`, `--term-accent`, `--term-ok`, and
  `--term-err`. Text contrast must meet WCAG AA.
- Keep command output as structured React nodes, never HTML. Only the
  allowlisted commands may execute. Reject pipes, redirects, wildcards,
  evaluation, and arbitrary navigation.
- Session history is limited to 50 command strings in `sessionStorage`,
  wrapped in try/catch and scoped to the browser tab. The `history`
  command displays it. No entry content is stored in session storage.
- The command disclosure is a popover on desktop and a bottom sheet on
  mobile. Internal scrollback is allowed for the archive terminal only.
  The mobile dock is hidden only while the terminal input is focused.
- Static server HTML includes the initial terminal session and the native
  list fallback. Interactive controls are not rendered as functional
  controls without hydration. The only block animation is a 120ms fade
  for newly executed output, disabled by reduced motion.

## 29. Owner admin

- `/admin/login` and `/admin` are private, non-indexable owner surfaces.
  Public navigation, footer, and demo fixture notices do not appear on
  them.
- The admin shell uses the existing warm canvas, surface, ink, pine, and
  marigold tokens. It stays flat and restrained rather than becoming a
  generic dashboard with invented metrics or decorative cards.
- Login uses visible email/password labels, native form controls,
  destructive-only error text, pending labels, and keyboard focus.
- Logout is a real session action. The protected route must verify the
  owner account on the server and redirect unauthenticated or mismatched
  users to `/admin/login`.
