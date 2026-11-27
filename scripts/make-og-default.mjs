/**
 * Renders public/og-default.png (1200x630), the sharing card for every page
 * that isn't a work. Work pages get their own card from the
 * src/pages/og/research/[...route].ts endpoint.
 *
 * Uses the same renderer and the same self-hosted woff2 faces as that route,
 * so nothing depends on system fonts and nothing is fetched at build time.
 */
import { generateOpenGraphImage } from 'astro-og-canvas';
import { mkdir, writeFile } from 'node:fs/promises';
import { Buffer } from 'node:buffer';

const TAGLINE = 'Independent research on the internals of language models.';

const body = await generateOpenGraphImage({
  title: 'Clopen Labs',
  description: TAGLINE,
  logo: { path: './public/og-mark.png', size: [88] },
  bgGradient: [[251, 250, 247]],
  border: { color: [47, 93, 138], width: 18, side: 'inline-start' },
  padding: 72,
  font: {
    title: {
      families: ['Source Serif 4'],
      weight: 'SemiBold',
      color: [27, 27, 27],
      size: 78,
      lineHeight: 1.18,
    },
    description: {
      families: ['Inter'],
      weight: 'Normal',
      color: [95, 95, 95],
      size: 34,
      lineHeight: 1.4,
    },
  },
  fonts: [
    './public/fonts/source-serif-4-latin-wght-normal.woff2',
    './public/fonts/inter-latin-wght-normal.woff2',
  ],
  cacheDir: './node_modules/.astro-og-canvas',
  format: 'PNG',
  quality: 100,
});

await mkdir('./public', { recursive: true });
await writeFile('./public/og-default.png', Buffer.from(await new Response(body).arrayBuffer()));
console.log('make-og-default: public/og-default.png');
