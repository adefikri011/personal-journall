# Journal

Journal is a personal publishing platform for writing, learning notes, academic work, events, and project documentation.

## Current stage

The public Journal interface is implemented with typed local demo fixtures.
Database access, authentication, and CMS workflows are not implemented yet.
Fixture articles, milestones, and moments are illustrative and must be
replaced with owner-provided content before launch.

## Stack

- Next.js App Router and TypeScript
- Tailwind CSS and shadcn/ui
- Neon PostgreSQL, Drizzle ORM, Better Auth, Cloudflare R2, and Tiptap are planned for later phases

## Local development

Install dependencies and run the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The checked-in `.env.example` documents:

- `NEXT_PUBLIC_SITE_URL` for canonical URLs and sitemap entries.
- `JOURNAL_DEMO_MODE` to keep demo content out of search indexing.
- `JOURNAL_CONTACT_EMAIL` for the About page contact link.

Demo mode is enabled by default. Keep it enabled until all fixture data in
`src/lib/data/mock-data.ts` and demo images in `public/images/demo/` have
been replaced with real content. Do not disable it to publish the fixtures.

## Routes

- `/` — editorial homepage
- `/journal` and `/journal/[slug]` — journal index and article pages
- `/categories` and `/categories/[slug]` — category directory and entries
- `/archive` — year/month archive
- `/milestones` — milestones
- `/moments` — photo moments with keyboard-accessible lightbox
- `/about` — about and contact

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
```
