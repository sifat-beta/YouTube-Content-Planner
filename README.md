
# YouTube Content Planner & Script Organiser — Starter

A sleek web app for YouTubers to capture ideas, draft scripts with AI, generate thumbnail text, and schedule on a calendar — with Notion/Google Sheets sync and YouTube Data API hooks.

- **Framework**: Next.js 14 (App Router) + TypeScript + Tailwind + shadcn/ui
- **DB**: Prisma + Postgres (Vercel Postgres or Supabase)
- **Auth**: NextAuth (Auth.js) — Google / Notion ready
- **Jobs**: Vercel Cron (sync + analytics refresh)
- **AI**: pluggable provider via `lib/ai.ts`

## Quick start

```bash
pnpm i
pnpm db:push        # prisma migrate (dev)
pnpm dev            # http://localhost:3000
```

## Env setup

Copy `.env.example` → `.env.local` and fill values.

## Deploy to Vercel

- Import repo → Add env vars (from `.env.example`) → Deploy.
- Set up **Vercel Cron**:
  - `0 2 * * *` → `/api/cron/nightly`
  - `*/30 * * * *` → `/api/cron/hot-window`

## Packages / apps

- `apps/web` — Next.js app
- `packages/ui` — shared UI (Kanban, Calendar stubs)
- `packages/db` — Prisma schema + client
- `packages/config` — tsconfig & eslint presets

---

MIT © You


---

## Cron on Vercel Hobby

Vercel Hobby allows **one daily** cron. This project uses:

- `0 2 * * *` → `/api/cron/nightly` (Vercel Cron)

For the 30‑minute **hot window** polling, a GitHub Actions workflow is included:

- `.github/workflows/hot-window.yml` runs every 30 minutes and calls your deployed `/api/cron/hot-window` with a secret header.

Setup after first deploy:
1. Get your deployed URL, e.g. `https://your-app.vercel.app/api/cron/hot-window`.
2. In GitHub repo **Settings → Variables → Actions**, add `HOT_WINDOW_URL` with that full URL.
3. In **Settings → Secrets and variables → Actions**, add secret `CRON_SECRET` that matches your `.env` `CRON_SECRET`.
4. (Optional) Run the workflow manually from the Actions tab to verify.
