# falafel-carmel

## Stack

- **Framework**: Next.js App Router
- **Database**: PostgreSQL via Prisma 7 (TypeScript-native client) with `@prisma/adapter-pg`
- **Styling**: Tailwind CSS v4 only

## Rules

- Use App Router exclusively — no `pages/` directory
- Default to Server Components; add `"use client"` only when required (event handlers, browser APIs, hooks)
- All data mutations go through Server Actions — no API routes for mutations
- Style with Tailwind v4 utility classes only — no inline styles, no CSS modules, no other CSS frameworks
- Prisma is the only ORM — no raw SQL, no other query builders
- Prisma 7 uses a TypeScript-native generated client (`app/generated/prisma/client`) — import from `/client`, not the bare directory
- Prisma 7 requires a driver adapter; instantiate with `new PrismaPg({ connectionString: process.env.DATABASE_URL! })` and pass it as `new PrismaClient({ adapter })`
- The schema `datasource` block has no `url` field — connection URL is supplied via the adapter at runtime and via `prisma.config.ts` for CLI commands (migrate, studio)
- Always run `npx prisma generate` after schema changes before starting the dev server
