import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// Repo is `clopenlabs.github.io`, so the site is served from the root: no `base`.
export default defineConfig({
  site: 'https://clopenlabs.github.io',
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [mdx(), sitemap()],
  markdown: {
    // Astro 7 defaults to the Sätteri processor; remark-math / rehype-katex are
    // unified plugins, so opt that pipeline in explicitly.
    processor: unified({
      remarkPlugins: [remarkMath],
      // KaTeX's default `htmlAndMathml` output: visually-rendered HTML plus
      // MathML for screen readers, all emitted at build time -- math needs no
      // client-side JS.
      rehypePlugins: [rehypeKatex],
    }),
    shikiConfig: { theme: 'github-light', wrap: true },
  },
  build: { inlineStylesheets: 'auto' },
});
