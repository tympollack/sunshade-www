# Contributing

## Local setup

1. Install Node.js 24 or newer.
2. Clone `sunshade-packages` beside this repository. `@digitalcanopy/analytics` is currently consumed from that sibling package until the first npm release is published.
3. Copy `.env.example` to `.env.local` only when overriding public endpoints for local work.
4. Build the sibling analytics package once with `npm install --legacy-peer-deps && npm run build --workspace=@digitalcanopy/analytics` from `sunshade-packages`.
5. Run `npm install`, then `npm run dev`.

## Verification

Run `npm run typecheck`, `npm run test`, and `npm run build` before opening a pull request. UI changes must also pass `npm run dod:ui` against a production preview.

## Deployment

Cloudflare Workers with Static Assets is the only deployment target. `wrangler.jsonc` defines production and `staging` environments; staging uses the required `-stag` naming convention.
