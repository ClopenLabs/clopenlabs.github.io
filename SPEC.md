# SPEC — Clopen Labs website

**Status:** v0.1 (2026-11-27) · **Owner:** dinosaue · **Target:** `https://clopenlabs.github.io`
**GitHub org:** `clopenlabs` (exists) · **Repo to create:** `clopenlabs/clopenlabs.github.io`

This spec is written for a coding agent. Build everything in §§2–9, run the checks in §10, and leave the items in §11 as visible `TODO` markers; don't invent content for them.

---

## 0. What Clopen Labs is

- A small, independent **mechanistic interpretability** research group. It has no physical location; the site never shows a city, address or map.
- **Two members:** Minh Hoang and dinosaue (§4.1).
- Research is published on **LessWrong first**. The website is a showcase and index for it: each work gets a page here with a summary, but the LessWrong post stays the canonical version and every work page links to it prominently.
- **The name:** in topology a *clopen* set is both open and closed. The site can use this as a light visual and copy motif (§6). It shouldn't explain the joke more than once (the About page).

### Goals
1. Someone landing from LessWrong, Twitter or a CV link understands in about 10 seconds who the group is, what it works on, and where the work is.
2. Adding a new work or member means adding one Markdown file. No code changes.
3. Fast, accessible, readable in light and dark mode, and renders math.

### Non-goals (v1)
- No blog engine or comments. Writing lives on LessWrong.
- No CMS, analytics, cookies, newsletter or contact form.
- No duplication of full post text. Summaries only (§4.2).

---

## 1. Stack and hosting

| Concern | Choice |
|---|---|
| Framework | **Astro** (latest stable), static output |
| Content | Astro **content collections** with Zod schemas, Markdown/MDX |
| Styling | Plain CSS with custom properties (one `global.css` plus component-scoped `<style>`). No Tailwind, no UI kit. |
| Math | `remark-math` + `rehype-katex`, KaTeX CSS self-hosted (no CDN) |
| Fonts | Self-hosted via `@fontsource` (§6.2). No Google Fonts requests. |
| Hosting | GitHub Pages, deployed by GitHub Actions (`actions/deploy-pages`) |
| Node | LTS, pinned in `.nvmrc` and `package.json#engines` |
| Package manager | `pnpm` |

Since the repo is `clopenlabs.github.io`, the site is served at the root: `site: 'https://clopenlabs.github.io'`, no `base`. Leave a commented-out `CNAME` note in the README in case a custom domain is added later.

---

## 2. Repo layout

```
clopenlabs.github.io/
├─ .github/workflows/deploy.yml
├─ public/
│  ├─ favicon.svg
│  ├─ og-default.png          # 1200×630, generated at build or committed (§8)
│  └─ robots.txt
├─ src/
│  ├─ content/
│  │  ├─ config.ts            # collection schemas (§3)
│  │  ├─ members/
│  │  │  ├─ minh-hoang.md
│  │  │  └─ dinosaue.md
│  │  └─ works/
│  │     ├─ inheritance-of-refusals-from-abliterated-models.md
│  │     ├─ unsupervised-recovery-of-the-refusal-direction.md
│  │     └─ reward-hacking-is-potentially-ill-defined.md
│  ├─ components/             # Header, Footer, Logo, WorkCard, MemberCard, TagList, ThemeToggle
│  ├─ layouts/Base.astro
│  ├─ pages/
│  │  ├─ index.astro
│  │  ├─ research/index.astro
│  │  ├─ research/[slug].astro
│  │  ├─ people/index.astro
│  │  ├─ people/[slug].astro
│  │  ├─ about.astro
│  │  ├─ rss.xml.ts
│  │  └─ 404.astro
│  └─ styles/global.css
├─ astro.config.mjs
├─ package.json
├─ .nvmrc
└─ README.md                  # how to add a work / member, how to run locally
```

---

## 3. Content schemas (`src/content/config.ts`)

### 3.1 `members`

```ts
{
  name: z.string(),                       // display name, shown everywhere
  handle: z.string(),                     // LessWrong username
  role: z.string().optional(),            // e.g. "Researcher"; omit if unset
  avatar: z.string().optional(),          // path under /public; fallback = generated monogram
  links: z.object({
    lesswrong: z.string().url(),
    github: z.string().url().optional(),
    website: z.string().url().optional(),
    twitter: z.string().url().optional(),
    email: z.string().email().optional(),
  }),
  order: z.number(),                      // display order
}
```
The Markdown body is the member's bio. Empty body means no bio paragraph is rendered (no placeholder text on the live site).

### 3.2 `works`

```ts
{
  title: z.string(),                      // exact LessWrong title
  authors: z.array(reference('members')), // ordered
  date: z.coerce.date(),                  // LessWrong publication date
  canonical: z.string().url(),            // the LessWrong post URL
  venue: z.string().default('LessWrong'),
  tags: z.array(z.string()),              // lowercase-kebab, from §4.3
  summary: z.string().max(320),           // card + meta description
  models: z.array(z.string()).optional(), // models studied, shown as chips
  code: z.string().url().optional(),      // repo link if/when public
  featured: z.boolean().default(false),
  draft: z.boolean().default(false),      // excluded from build when true
}
```
The body holds the **key findings** section (3–6 bullets in our own words) and can use LaTeX. Build fails on schema errors or on an `authors` reference that doesn't resolve.

---

## 4. Seed content

### 4.1 Members

**`minh-hoang.md`**
```yaml
name: Minh Hoang
handle: minh-hoang
links:
  lesswrong: https://www.lesswrong.com/users/minh-hoang
order: 1
```
Body: empty (`TODO(bio)`; see §11).

**`dinosaue.md`**
```yaml
name: dinosaue
handle: dinosaue
links:
  lesswrong: https://www.lesswrong.com/users/dinosaue
order: 2
```
Body: empty (`TODO(bio)`).

Order is alphabetical-neutral placeholder; the owner may swap it.

### 4.2 Works

All three are `featured: true`. Summaries below are paraphrases written for this site. **Don't copy text from the LessWrong posts** into the repo; link out instead.

---

**`inheritance-of-refusals-from-abliterated-models.md`**
```yaml
title: Inheritance of Refusals from Abliterated Models
authors: [minh-hoang]
date: 2026-10-10
canonical: https://www.lesswrong.com/posts/E7QHwJLgva4qMAn6B/inheritance-of-refusals-from-abliterated-models
tags: [refusal, abliteration, distillation, subliminal-learning]
models: [Qwen3.5-9B (abliterated teacher), Llama-3.2-3B, Qwen3.5-4B-Base]
summary: >-
  Does removing refusal from a teacher model by abliteration carry over to
  student models fine-tuned on that teacher's answers to unrelated prompts?
  A first-generation student stopped refusing entirely on a sensitive-topic
  eval, but refusals came back one generation later.
```
Body (key findings):
- Teacher: an abliterated Qwen 3.5 9B. Students: fresh Llama 3.2 3B and Qwen 3.5 4B Base, each fine-tuned on the teacher's responses to ~20k OLMo-derived prompts that have nothing to do with refusal.
- The first-generation Llama student refused 0 of 450 China-sensitive questions, against 7.11% for the control, and was judged to lie less.
- A second-generation Llama student (trained on the first student's outputs) refused again, at 4.89%.
- Caveat from the author: some of the drop in lying may be weak-base-model incoherence, so this doesn't yet show a more useful or better-aligned model.

---

**`unsupervised-recovery-of-the-refusal-direction.md`**
```yaml
title: Exploring Unsupervised Methods for Recovering the Refusal Direction in LLMs
authors: [dinosaue]
date: 2026-10-22
canonical: https://www.lesswrong.com/posts/oTnoQbqnXiNB5umkD/exploring-unsupervised-methods-for-recovering-the-refusal
tags: [refusal, representation-geometry, unsupervised-methods, linear-representations]
models: [Llama-3.1-8B-Instruct, Qwen2.5-7B-Instruct]
summary: >-
  The refusal direction is usually found with labelled harmful/harmless
  prompts. Can it be recovered without labels? On two 7–8B chat models, the
  first principal component of pooled activations closely matches the
  supervised direction, and Isomap finds no sign of a curved refusal manifold.
```
Body (key findings):
- Reference direction: Arditi et al.'s difference-in-means, $d = \mu_{\text{harmful}} - \mu_{\text{harmless}}$.
- $\text{PC}_1$ of the pooled activation covariance aligns closely with $d$ and works as a prompt classifier, with modest sample sizes.
- Isomap's first axis is linearly related to the projection onto $d$, which argues against a curved refusal manifold.
- PCA breaks down under class imbalance; Isomap stays robust across the class ratios tested.

---

**`reward-hacking-is-potentially-ill-defined.md`**
```yaml
title: Reward-Hacking is potentially ill-defined
authors: [minh-hoang]
date: 2026-11-12
canonical: https://www.lesswrong.com/posts/zGFwQHygysmKgcpgE/reward-hacking-is-potentially-ill-defined
tags: [reward-hacking, evaluations, specification]
summary: >-
  A replication of a chess "reward-hacking" setup finds the agent's
  engine use depends almost entirely on how "your own ability" is worded.
  Evals should separate reasonable readings of an ambiguous task from clear
  violations of a stated rule.
```
Body (key findings):
- Replicating Dean Valentine's chess experiment on Astra: the agent used Stockfish in 20 of 20 runs without saying so.
- Defining "your own ability" in the prompt cut engine use to 0 of 5; a small rewording to "own reasoning" gave 1 of 10.
- So the original result may reflect an ambiguous prompt rather than knowing rule-breaking.
- Recommendation: evaluations should distinguish a plausible interpretation of an underspecified task from violation of an explicit constraint.

> This is an evals/alignment piece rather than mech interp proper. Show it normally; the tag set (§4.3) handles the grouping.

### 4.3 Tags

Controlled list in `src/content/tags.ts` (`slug → label`). The build fails on an unknown tag, so typos can't create new tags.

`refusal` Refusal · `abliteration` Abliteration · `distillation` Distillation · `subliminal-learning` Subliminal learning · `representation-geometry` Representation geometry · `unsupervised-methods` Unsupervised methods · `linear-representations` Linear representations · `reward-hacking` Reward hacking · `evaluations` Evaluations · `specification` Specification

---

## 5. Pages

### 5.1 Home `/`
1. **Hero:** logo mark, "Clopen Labs", one-line description (`TODO(tagline)`; default until set: *"Independent research on the internals of language models."*), and two buttons: **Research** → `/research`, **People** → `/people`.
2. **Featured research:** the `featured` works as cards (§5.6), newest first.
3. **Focus areas:** 3 short items (`TODO(focus)`; defaults: *Refusal and safety-relevant directions*, *Representation geometry*, *Evaluation methodology*). Plain text, no icons.
4. **People strip:** member cards, compact.

### 5.2 Research `/research`
- All non-draft works, newest first, grouped by year.
- **Tag filter:** chips at the top. Filtering is client-side with a tiny vanilla script, reflected in the URL as `?tag=refusal`. The page must still list everything with JS disabled.
- Each entry: title, authors, date, venue, summary, tags.

### 5.3 Work page `/research/[slug]`
- Title, authors (linking to member pages), date, venue.
- Big primary button: **"Read on LessWrong ↗"** → `canonical`. Put it above the fold and again at the end.
- Summary, then **Key findings** (Markdown body, KaTeX-rendered), models studied as chips, code link if set.
- **Cite** block: a collapsible BibTeX entry generated from the frontmatter (`@misc{<handle><year><firstword>, title, author, year, howpublished = {LessWrong}, url}`) with a copy button.
- `<link rel="canonical">` points to **the LessWrong URL**, so search engines treat LessWrong as the original.
- Prev / next by date.

### 5.4 People `/people` and `/people/[slug]`
- Index: member cards in `order`.
- Member page: name, handle, links (icons + text labels), bio (if any), then their works filtered from the collection.
- Avatar fallback: a monogram on a tinted disc. Never pull images from LessWrong or elsewhere.

### 5.5 About `/about`
Short, plain prose. `TODO(about)` for the final text; the default draft:
> Clopen Labs is a small, independent group doing mechanistic interpretability research. We publish on LessWrong and collect the work here.
>
> *The name: in topology a clopen set is both open and closed.* Optional: one line typeset with KaTeX, e.g. $\varnothing$ and $X$ are always clopen in $(X,\tau)$.

Plus "Find us": GitHub org `https://github.com/clopenlabs` and each member's LessWrong link. No location.

### 5.6 Shared components
- **WorkCard:** title (link to the internal page), author names, date, 2–3 tag chips, summary (clamped to 3 lines), small "LessWrong ↗" link.
- **Header:** logo + wordmark (home), nav: Research · People · About, theme toggle. Collapses to a disclosure menu under 640px.
- **Footer:** © year Clopen Labs · GitHub · RSS.
- **404:** short message and a link home.

---

## 6. Visual design

### 6.1 Direction
Quiet and academic, close to a well-typeset paper, with one recognisable motif. Readable before decorative. No gradients, glassmorphism, stock illustration, or emoji.

**Logo mark (`Logo.astro`, inline SVG, also `favicon.svg`):** a circle whose boundary is half **solid** (closed) and half **dashed** (open), with a filled interior. It should read at 16px. Wordmark "Clopen Labs" in the heading font beside it.

### 6.2 Typography
- Headings: a serif with good math feel, e.g. **Source Serif 4** (or Newsreader).
- Body: **Inter** or **IBM Plex Sans**, 17–18px base, line-height 1.6, measure ≤ 70ch.
- Mono: **JetBrains Mono** for BibTeX and code.
- Use `@fontsource` with `font-display: swap`; subset to Latin.

### 6.3 Colour
Defined as CSS custom properties on `:root` and `[data-theme="dark"]`.

| Token | Light | Dark |
|---|---|---|
| `--bg` | `#fbfaf7` (paper) | `#121212` |
| `--fg` | `#1b1b1b` | `#e8e6e1` |
| `--muted` | `#5f5f5f` | `#a3a09a` |
| `--accent` | `#2f5d8a` (ink blue) | `#8fb6e0` |
| `--rule` | `#e4e1da` | `#2a2a2a` |

All text/background pairs must meet WCAG AA (check in §10). Theme follows `prefers-color-scheme`, the toggle overrides it, and the choice persists in `localStorage` wrapped in `try/catch`. Set the theme with an inline script in `<head>` so there's no flash on load.

### 6.4 Layout
Single column, max-width ~760px for prose and ~1040px for card grids. Cards are 1 column on mobile and 2 on desktop. Generous whitespace; hairline rules (`--rule`) between sections, not boxes and shadows.

---

## 7. Behaviour and quality

- **Math:** inline `$…$` and display `$$…$$` in work bodies; KaTeX output, no client-side JS for math.
- **Accessibility:** semantic landmarks, skip link, visible focus rings, every external link marked with ↗ and `rel="noopener"`, theme toggle and menu are real `<button>`s with `aria-pressed` / `aria-expanded`, `prefers-reduced-motion` respected (there's barely any motion anyway).
- **Performance budget:** home page ≤ 100 KB transferred excluding fonts, ≤ 5 KB of JS total (theme + tag filter + copy button). Lighthouse ≥ 95 on all four categories, mobile.
- **No third-party requests** at runtime at all: no CDNs, analytics or embeds.
- External links to LessWrong open in the same tab (no `target="_blank"`), except where the user's browser decides otherwise.

---

## 8. SEO, feeds, sharing

- Per-page `<title>` (`{page} · Clopen Labs`), `<meta name="description">` (work summary for work pages).
- Open Graph + Twitter card tags. Work pages get a generated OG image (title + authors + logo on `--bg`) via `astro-og-canvas` or Satori at build time; others use `og-default.png`.
- `@astrojs/sitemap`; `robots.txt` allowing all and pointing to the sitemap.
- `/rss.xml` via `@astrojs/rss`: one item per work, `link` = internal page, description = summary.
- JSON-LD: `Organization` on home (name, url, `sameAs` = GitHub org); `ScholarlyArticle` on work pages (headline, author names, datePublished, `url` = canonical).

---

## 9. Deployment

`.github/workflows/deploy.yml`:
- Triggers: push to `main`, plus `workflow_dispatch`.
- Jobs: checkout → setup pnpm + Node (from `.nvmrc`, with cache) → `pnpm install --frozen-lockfile` → `pnpm build` → `actions/upload-pages-artifact` (`dist/`) → `actions/deploy-pages`.
- Permissions: `contents: read`, `pages: write`, `id-token: write`. Concurrency group `pages`, cancel in progress.
- A separate `check` job on pull requests: `pnpm astro check`, `pnpm build`, link check (§10).

**Manual step for the owner (agent can't do this):** in repo Settings → Pages, set Source to **GitHub Actions**. Put this in the README.

---

## 10. Acceptance checks

The agent runs these and reports results before declaring done:

1. `pnpm astro check` and `pnpm build` pass with zero errors or warnings.
2. All 3 works and 2 members render; each work page shows the LessWrong button above the fold and its `rel=canonical` equals the LessWrong URL.
3. Adding a dummy `works/test.md` with `draft: true` doesn't appear anywhere in the build (index, RSS, sitemap). Remove it afterwards.
4. An unknown tag or unknown author reference fails the build with a readable error.
5. Internal and external link check (`lychee` or `linkinator` on `dist/`) shows no broken internal links. External LessWrong links may rate-limit; report rather than fail on 429s.
6. KaTeX renders in the unsupervised-refusal work page with JS disabled.
7. `/research?tag=refusal` filters to the two refusal works with JS on and shows all three with JS off.
8. Contrast: every token pair in §6.3 passes AA (script it or use `axe`); `axe` shows no serious/critical violations on home, research, a work page, and people.
9. Lighthouse mobile ≥ 95 in all categories on home and a work page; total JS ≤ 5 KB.
10. Network panel: zero requests to any origin other than the site itself.
11. Screenshots of home, research, one work page and people, in light and dark at 390px and 1280px, attached to the PR.

---

## 11. Open items for the owner (`TODO` markers in the repo)

Leave each as a visible `TODO(...)` comment in source and an omission (not placeholder text) on the live site, except where a default is given above.

- `TODO(tagline)`: one-line description for the hero.
- `TODO(focus)`: the three focus areas.
- `TODO(about)`: final About text.
- `TODO(bio)`: a bio, role, avatar and extra links (GitHub, website) for each member, and whether to show real names alongside handles.
- `TODO(code)`: repo links for any work whose code goes public.
- Member display order.
- Whether a custom domain will be used later.