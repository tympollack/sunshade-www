# Contributing

## Local setup

1. Install Node.js 22 or newer.
2. Clone `sunshade-packages` beside this repository. `@digitalcanopy/analytics` is currently consumed from that sibling package until the first npm release is published.
3. Copy `.env.example` to `.env.local` only when overriding public endpoints for local work.
4. Run `npm install`, then `npm run dev`.

## Verification

Run `npm run typecheck`, `npm run test`, and `npm run build` before opening a pull request. UI changes must also pass `npm run dod:ui` against a production preview.

## Deployment

Cloudflare Workers with Static Assets is the only deployment target. `wrangler.jsonc` defines production and `staging` environments; staging uses the required `-stag` naming convention.
