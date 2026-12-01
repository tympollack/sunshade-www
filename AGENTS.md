# sunshade-www agent rules

- Use npm only. Do not introduce Yarn or pnpm files.
- This repository is a stateless public presentation layer. Do not add Supabase migrations, database drivers, service-role keys, private wallet fields, or internal health tokens.
- Runtime public data comes only from Hub public JSON endpoints: `/api/public/pulse`, `/api/public/status`, `/api/public/leaderboard`, and `/api/public/u/[username]`.
- Mock data belongs only in `tests/fixtures/`; never hardcode fake counters or leaderboard rows in runtime components.
- Use Cloudflare Workers with Static Assets. Do not add Vercel configuration or SDKs.
- Use `-stag` for staging hostnames, never `-staging`.
- Keep public copy direct and factual.

## Required verification

Before transitioning UI work to review, run:

```sh
npm run typecheck
npm run test
npm run build
npm run dod:ui
```

`npm run dod:ui` expects a local production preview on port 3000:

```sh
npm run build
npm run preview -- --host 127.0.0.1
SUNSHADE_AUDIT_URL=http://127.0.0.1:3000 npm run dod:ui
```
