# Journal

Journal is a personal publishing platform for writing, learning notes, academic work, events, and project documentation.

## Current stage

The public interface, Neon-backed Better Auth owner login, and the first
article-writing workflow are implemented. Article content starts empty;
milestone, photo, and "Sekarang" data are also intentionally empty.

## Stack

- Next.js App Router and TypeScript
- Tailwind CSS and shadcn/ui
- Neon PostgreSQL, Drizzle ORM, and Better Auth
- Tiptap is used for article writing; Cloudflare R2 stores uploaded images and videos

## Local development

Install dependencies and run the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The checked-in `.env.example` documents:

- `NEXT_PUBLIC_SITE_URL` for canonical URLs and sitemap entries.
- `JOURNAL_CONTACT_EMAIL` for the About page contact link.
- `DATABASE_URL` for the Neon PostgreSQL connection.
- `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, and
  `BETTER_AUTH_TRUSTED_ORIGINS` for owner sessions.
- `JOURNAL_OWNER_EMAIL` for the one allowed admin account.
- `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, and
  `R2_BUCKET_NAME` for owner-only media uploads and private serving.

The six article categories are configured in `src/lib/data/content.ts` and
seeded by the article migration. No sample articles or fixture media ship with
the public site.

## Owner authentication setup

Create `.env.local` from `.env.example`, then set the private Neon and
Better Auth values. Add `JOURNAL_OWNER_PASSWORD` only to the local environment
or Vercel secret variables. Never commit `.env.local` or its password.

```bash
npm run db:generate
npm run db:migrate
npm run db:provision-owner
npm run dev
```

Drizzle loads `.env.local` using Next.js's environment loader. Apply committed
migrations before deploying code that reads the article tables. The article
editor supports text, headings, lists, links, quotes, code, images, and videos.
Uploads are validated and stored in R2. Published media is exposed only by
currently published articles that reference the media.

The owner provision command creates or updates only the email named by
`JOURNAL_OWNER_EMAIL`. Public sign-up is disabled.

## Routes

- `/` — editorial homepage
- `/journal` and `/journal/[slug]` — journal index and article pages
- `/categories` and `/categories/[slug]` — category directory and entries
- `/archive` — year/month archive
- `/jejak` — monthly timeline combining milestones and photo moments
- `/about` — about and contact
- `/admin/login` — private owner login
- `/admin` — protected owner dashboard
- `/admin/articles` — protected article list, editor, draft, and publish workflow

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
```
