# Journal

Journal is a personal publishing platform for writing, learning notes, academic work, events, and project documentation.

## Current stage

This repository currently contains the Phase 1 project foundation. Public publishing, database access, authentication, and CMS workflows have not been implemented yet.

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

No application environment variables are required for the current foundation.

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
```
