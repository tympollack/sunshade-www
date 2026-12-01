# sunshade-www

Public SunShade proof-of-work portal for `www.sunshade.icu` and `www-stag.sunshade.icu`.

The app is a stateless Vite + React + TypeScript presentation layer deployed with Cloudflare Workers Static Assets. It consumes only the public Hub JSON endpoints:

- `GET /api/public/pulse`
- `GET /api/public/status`
- `GET /api/public/leaderboard`
- `GET /api/public/u/[username]`

It does not contain database migrations, database drivers, service-role credentials, wallet fields, or private ledger access.

## Local development

```sh
npm install
npm run dev
```

`@digitalcanopy/analytics` currently resolves to the sibling `sunshade-packages` workspace path documented in `CONTRIBUTING.md` until the package is published through the changesets release workflow.

## Verification

```sh
npm run typecheck
npm run test
npm run build
```

For UI changes, run the production preview and UI audit:

```sh
npm run preview -- --host 127.0.0.1
SUNSHADE_AUDIT_URL=http://127.0.0.1:3000 npm run dod:ui
```

## Deployment

```sh
npm run deploy
npm run deploy:staging
```

Cloudflare credentials are intentionally not stored in this repository. Configure `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` in the deployment environment.
