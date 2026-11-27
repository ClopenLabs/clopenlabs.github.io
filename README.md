# clopenlabs.github.io

The Clopen Labs website: a showcase and index for research we publish on
LessWrong. Built with [Astro](https://astro.build), static output, deployed to
GitHub Pages by GitHub Actions.

LessWrong stays the canonical home for every post. Each work gets a page here
with a summary and key findings, and `<link rel="canonical">` on that page points
at the LessWrong URL so search engines credit LessWrong as the original.

## Running locally

```sh
corepack enable pnpm      # once; or install pnpm another way
pnpm install
pnpm dev                  # http://localhost:4321
```

| Command | What it does |
|---|---|
| `pnpm dev` | Dev server with hot reload |
| `pnpm build` | Static build into `dist/` |
| `pnpm preview` | Serve the built `dist/` |
| `pnpm check` | `astro check` — types, content schemas, unresolved references |
| `pnpm contrast` | WCAG AA check on every colour token pair |
| `pnpm linkcheck` | Internal links in `dist/` (run `pnpm build` first) |
| `pnpm linkcheck:external` | Also follows external links; LessWrong may rate-limit |

Node version is pinned in [`.nvmrc`](.nvmrc) and `package.json#engines`.

### Generated files

`pnpm dev`, `pnpm build` and `pnpm check` all run `scripts/prepare-assets.mjs`
first, which generates (and `.gitignore`s):

- `public/fonts/` — the Latin-only variable text faces plus KaTeX's woff2 files,
  copied out of the pinned npm packages
- `src/styles/katex.generated.css` — KaTeX's stylesheet rewritten to reference
  only those woff2 files
- `public/og-mark.png`, `public/og-default.png` — the Open Graph assets

Nothing in that script touches the network, and the site makes no third-party
requests at runtime: no CDNs, no analytics, no embeds, no Google Fonts.

## Adding a work

Add one Markdown file to `src/content/works/`. The filename becomes the URL
(`src/content/works/my-post.md` → `/research/my-post`). No code changes.

```yaml
---
title: The exact LessWrong title
authors: [minh-hoang]                 # filenames in src/content/members/, ordered
date: 2026-11-12                      # LessWrong publication date
canonical: https://www.lesswrong.com/posts/.../slug
tags: [refusal, evaluations]          # must exist in src/content/tags.ts
summary: >-                           # <= 320 chars; used on cards and in <meta>
  Two or three sentences in our own words.
models: [Llama-3.1-8B-Instruct]       # optional, rendered as chips
code: https://github.com/clopenlabs/x # optional
featured: false                       # optional; featured works appear on the home page
draft: false                          # optional; drafts are excluded from the build entirely
---

- Key findings go in the body: 3-6 bullets in our own words.
- LaTeX works inline, `$d = \mu_1 - \mu_2$`, and as display maths with `$$…$$`.
```

**Don't paste text from the LessWrong post.** Summaries and findings are written
for this site; the post itself stays on LessWrong.

Everything else follows automatically: the research index, year grouping, tag
filter, RSS, sitemap, Open Graph card, BibTeX entry, prev/next links, and the
author's page.

To add a tag, add it to `src/content/tags.ts` first — the schema validates
against that list, so a typo fails the build instead of creating a new tag.

## Adding a member

Add one Markdown file to `src/content/members/`. The filename is the reference
used in a work's `authors` list and the URL (`/people/<filename>`).

```yaml
---
name: Minh Hoang
handle: minh-hoang                    # LessWrong username
role: Researcher                      # optional
avatar: /people/minh.jpg              # optional, path under public/; falls back to a monogram
links:
  lesswrong: https://www.lesswrong.com/users/minh-hoang
  github: https://github.com/...      # optional
  website: https://...                # optional
  twitter: https://...                # optional
  email: someone@example.com          # optional
order: 1                              # display order
---

An optional bio paragraph. Leave the body empty and no bio section renders —
the page shows nothing rather than placeholder text.
```

Avatars must be committed under `public/`. Never hotlink an image from
LessWrong or anywhere else.

## Deployment

Pushing to `main` builds and deploys via
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml);
`.github/workflows/check.yml` runs checks on pull requests.

**One-time manual step:** in repo *Settings → Pages*, set **Source** to
**GitHub Actions**. Deployment fails until that is done.

<!--
Custom domain: if one is ever added, create `public/CNAME` containing just the
hostname (e.g. `clopenlabs.org`), set `site` in `astro.config.mjs` to that
origin, and configure the domain under Settings → Pages. Until then the site is
served from the root of https://clopenlabs.github.io, so no `base` is set.
-->

## Open items

Tracked as `TODO(...)` markers in the source; each one is an omission on the live
site rather than placeholder text, except where a default is noted.

| Marker | Where | What's needed |
|---|---|---|
| `TODO(tagline)` | `src/pages/index.astro` | Final one-line hero description (a default is in place) |
| `TODO(focus)` | `src/pages/index.astro` | The three focus areas (defaults are in place) |
| `TODO(about)` | `src/pages/about.astro` | Final About text (a draft is in place) |
| `TODO(bio)` | `src/content/members/*.md` | Bio, role, avatar, extra links; and whether to show real names alongside handles |
| `TODO(code)` | `src/content/works/*.md` | Repo links for any work whose code goes public |
| — | `src/content/members/*.md` | Confirm member display order |
| — | this README | Whether a custom domain will be used later |
