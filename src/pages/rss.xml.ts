import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getWorks, authorNames } from '../lib/content';

export const GET: APIRoute = async (context) => {
  const works = await getWorks(); // newest first, drafts excluded

  const items = await Promise.all(
    works.map(async (work) => ({
      title: work.data.title,
      // The feed points at our page; the page points at LessWrong.
      link: `/research/${work.id}`,
      pubDate: work.data.date,
      description: work.data.summary,
      author: (await authorNames(work)).join(', '),
      categories: [...work.data.tags],
    })),
  );

  return rss({
    title: 'Clopen Labs — Research',
    description: 'Mechanistic interpretability research from Clopen Labs.',
    site: context.site!,
    items,
  });
};
