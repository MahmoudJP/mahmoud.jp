# Project Status

Last reviewed: 2026-12-06

## State

- Repository visibility: Public
- Production site: `mahmoud.jp`
- Production branch: `master`
- Framework: Next.js 16 with React 19
- Next.js and eslint-config-next are on 16.4.6.
- The private Studio (`/studio`, its APIs, Google sign-in, private app routes
  such as `/japan-life`, and private downloads) was removed from this site on
  2026-12-06. Those routes now return `404`. Its working notes and download
  packages are kept outside this public repository.

## Import notes

- The GitHub checkout and Mac backup shared the same base commit.
- Meaningful local source files were copied into this clean working copy.
- `.env.local`, Vercel state, dependencies, build output, logs, `.DS_Store`,
  and AppleDouble `._*` files were excluded.
- `AGENTS.md` is intentionally tracked so new Codex tasks and devices receive
  the same project instructions.

## Validation completed

- Public-source secrets scan passed.
- ESLint and the production build pass.
- Public pages (`/`, `/projects`, `/projects/dtp-master`, `/uses`, `/writing`)
  return `200`, and every internal link on them resolves.
