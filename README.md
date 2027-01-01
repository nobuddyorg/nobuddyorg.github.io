# nobuddy.org

[![Deploy Pages](https://github.com/nobuddyorg/nobuddyorg.github.io/actions/workflows/pages-deploy.yml/badge.svg)](https://github.com/nobuddyorg/nobuddyorg.github.io/actions/workflows/pages-deploy.yml)
[![CI](https://github.com/nobuddyorg/nobuddyorg.github.io/actions/workflows/ci.yml/badge.svg)](https://github.com/nobuddyorg/nobuddyorg.github.io/actions/workflows/ci.yml)
[![CodeQL](https://img.shields.io/badge/security-CodeQL-blue?logo=github)](https://github.com/nobuddyorg/nobuddyorg.github.io/security/code-scanning)
![Node.js](https://img.shields.io/badge/node-%3E%3D22-brightgreen?logo=node.js)
![ESLint](https://img.shields.io/badge/ESLint-9-4B32C3?logo=eslint)
![Playwright](https://img.shields.io/badge/tested%20with-Playwright-2EAD33?logo=playwright&logoColor=white)
![prek](https://img.shields.io/badge/prek-enabled-brightgreen)
![GitHub Pages](https://img.shields.io/badge/hosting-GitHub%20Pages-blue?logo=github)
[![Last commit](https://img.shields.io/github/last-commit/nobuddyorg/nobuddyorg.github.io)](https://github.com/nobuddyorg/nobuddyorg.github.io/commits/main)
[![License: MIT](https://img.shields.io/github/license/nobuddyorg/nobuddyorg.github.io)](LICENSE)

![nobuddy logo](web-buddy/public/nobuddy_logo.webp)

**Creative tools for nerds.** This repo is the portal site for
[nobuddy.org](https://nobuddy.org) — the front door to a growing collection
of small, self-contained "Buddy" apps, each living in its own repo under the
[nobuddyorg](https://github.com/nobuddyorg) org. No corporate roadmap, no
investors: just tools built out of curiosity, shipped when they're fun, and
fully open source.

The site itself is a Next.js app in [`web-buddy/`](web-buddy/), statically
exported and deployed to GitHub Pages.

## The Buddies

Every tool has its own repo under the [nobuddyorg](https://github.com/nobuddyorg)
org and its own README — this one doesn't keep a duplicate list, since that
list would only ever drift out of sync. The current, accurate catalog lives
on the site itself: [nobuddy.org](https://nobuddy.org/#tools).

![Tools & Libraries Overview](logo_tools_libs_small.png)

## Development

Prerequisites: Node 22 (see `web-buddy/.nvmrc`).

```bash
cd web-buddy
npm ci
npm run dev       # dev server at http://localhost:3000
```

Other useful commands (run from `web-buddy/`):

```bash
npm run lint       # ESLint
npm run build      # static export to web-buddy/out
npm run test:e2e   # Playwright e2e tests (requires a prior build; see below)
npm run test:a11y        # only the axe accessibility checks (same suite)
npm run test:lighthouse  # Lighthouse scores, limits in lighthouserc.json
```

The Playwright suite runs against the static export, so build first:

```bash
npm run build
npx playwright test
```

The suite includes [axe](https://github.com/dequelabs/axe-core) checks of
every page, in light and dark, at phone and desktop width. CI also runs
[Lighthouse](https://github.com/GoogleChrome/lighthouse-ci) on a few pages and
keeps the reports as a build artifact.

`prek install` sets up the Git hooks: quick checks on every commit, and the
axe checks (with a build) before a push.

`npm run build` and `npm run dev` first make smaller copies of the screenshots
in `public/images/` (`scripts/resize-images.mjs`). They go to
`public/resized/`, which is not committed.

From the repo root, `./build.sh` does a full local sanity check: a clean
`npm ci` + `npm run build` of `web-buddy/`, producing `web-buddy/out/`.

## Deployment

Pushes to `main` automatically build and deploy the site to
[nobuddy.org](https://nobuddy.org) via `.github/workflows/pages-deploy.yml`.

## Contributing

Every Buddy is a normal open-source repo: fork it, run it locally, send a
PR. This portal repo follows the same rules — see the workflows in
[`.github/workflows/`](.github/workflows/) for what CI checks on every push.
