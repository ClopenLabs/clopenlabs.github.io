import { OGImageRoute } from 'astro-og-canvas';
import { getWorks, authorNames } from '../../../lib/content';

const works = await getWorks();

const pages = Object.fromEntries(
  await Promise.all(
    works.map(async (work) => [
      work.id,
      { title: work.data.title, authors: (await authorNames(work)).join(' · ') },
    ]),
  ),
);

/** 1200x630 card: title + authors + wordmark on the paper background. */
export const { getStaticPaths, GET } = await OGImageRoute({
  pages,
  getImageOptions: (_path, page: { title: string; authors: string }) => ({
    title: page.title,
    description: page.authors,
    logo: { path: './public/og-mark.png', size: [72] },
    bgGradient: [[251, 250, 247]],
    border: { color: [47, 93, 138], width: 18, side: 'inline-start' },
    padding: 72,
    font: {
      title: {
        families: ['Source Serif 4'],
        weight: 'SemiBold',
        color: [27, 27, 27],
        size: 64,
        lineHeight: 1.18,
      },
      description: {
        families: ['Inter'],
        weight: 'Normal',
        color: [95, 95, 95],
        size: 30,
        lineHeight: 1.4,
      },
    },
    fonts: [
      './public/fonts/source-serif-4-latin-wght-normal.woff2',
      './public/fonts/inter-latin-wght-normal.woff2',
    ],
  }),
});
