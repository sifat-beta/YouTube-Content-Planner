# Upload this repo to GitHub (Hobby‑friendly crons)

1) Create a new empty GitHub repo.
2) Upload **everything** from this ZIP.
3) Import the repo into Vercel → Deploy.

### Cron setup (Hobby plan)
- Vercel runs the **daily** job automatically: `/api/cron/nightly` at 02:00.
- A GitHub Action calls the **30‑minute hot window** route for you.

After deploy:
- In GitHub → Settings → Variables → Actions: add `HOT_WINDOW_URL` as `https://<your-app>.vercel.app/api/cron/hot-window`.
- In GitHub → Settings → Secrets → Actions: add `CRON_SECRET` matching `.env.local`.
- You can trigger the workflow from the Actions tab to test.
