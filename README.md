# colstonstreit.github.io/site

Source for my personal portfolio — a single-page site listing my background, work
experience, and selected projects.

**Live:** https://colstonstreit.github.io/site/

## Stack

| | |
|---|---|
| Build | [Vite](https://vite.dev) 8 |
| UI | React 19 |
| Language | TypeScript 6 (strict) |
| Styling | Plain CSS with custom properties — no framework |
| Hosting | GitHub Pages, deployed by GitHub Actions |

No router: the site is one page. No CSS framework, no component library, no state
management — none of it would earn its place at this size.

## Running locally

Requires Node 20.19+ or 22.12+ ([Vite's minimum](https://vite.dev/guide/#scaffolding-your-first-vite-project)).
Developed on Node 24.

```bash
npm install
npm run dev
```

The dev server prints a URL — note that it serves under `/site/`, not `/`, because
`base` in `vite.config.ts` matches the GitHub Pages project path.

### Scripts

| Script | Does |
|---|---|
| `npm run dev` | Dev server with hot module replacement |
| `npm run build` | Typechecks, then writes a production build to `dist/` |
| `npm run preview` | Serves `dist/` locally — use this to check the real build |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint, including type-aware rules |

`npm run dev` does not typecheck (Vite strips types without checking them), so run
`npm run typecheck` or rely on your editor while developing.

## Layout

```
index.html              page shell — all SEO and Open Graph metadata lives here
vite.config.ts          base: '/site/' — see note below
src/
  main.tsx              React entry point
  App.tsx               section order
  types.ts              Experience, Project, ResourceLink
  data/content.ts       ← all site copy
  components/           one file per section, plus Icons and LinkButton
  styles/main.css       single stylesheet, light + dark palettes
public/                 copied to dist/ verbatim
```

**All written content is in `src/data/content.ts`.** Components take typed data and
render it, so updating the site is a one-file edit that the compiler checks.

## Things worth knowing before you change something

**The `base` path.** `vite.config.ts` sets `base: '/site/'`. This is a GitHub Pages
*project* site, so everything is served from a subdirectory. Remove or change it and
the site works perfectly in `npm run dev` while every asset 404s in production. If
this ever moves to a user site or a custom domain, `base` becomes `'/'`.

**The social preview image** is `public/og-image.png` (1200×630). It is referenced
by absolute URL in `index.html` because crawlers fetch it from outside this origin,
so it also has to be regenerated if the site ever moves. Replacing it is just
overwriting the file — nothing reads its contents.

**Metadata must stay in `index.html`.** The `og:*` and `twitter:*` tags are read by
crawlers (LinkedIn, Slack, iMessage, Discord) that do not execute JavaScript. Setting
them from React would make them invisible to exactly the clients they exist for.

**TypeScript is pinned to 6.x on purpose.** `typescript-eslint` caps its peer at
`typescript: >=4.8.4 <6.1.0`, and it supplies the parser ESLint uses to read
`.ts`/`.tsx` — on TS 7 there would be no linting of the source at all. Bump both
together once it supports TS 7. There's a note in `eslint.config.js` too.

**Dark mode** comes from `@media (prefers-color-scheme: dark)` redefining the custom
properties on `:root` in `src/styles/main.css`. There is no toggle and no JavaScript
involved — it follows the OS. Any new color should be added as a variable in both
palettes rather than hardcoded, or it will break in one theme.

## Deploying

Pushing to `main` triggers `.github/workflows/deploy.yml`, which typechecks, lints,
builds, and publishes `dist/` to GitHub Pages. There is nothing to run by hand.

This requires **Settings → Pages → Source** to be set to **GitHub Actions**.

## TODO

- Content is stale as of April 2023 — graduation date, the "Present" on the Purdue IT
  role, and the in-progress framing on Kadence and Grade Calculator all need updating.
- Project cards could use screenshots.
