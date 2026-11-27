import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getWorks, resolveAuthors, workDescription } from '../lib/content';

export const GET: APIRoute = async (context) => {
  const works = await getWorks(); // newest first, drafts excluded

  const items = await Promise.all(
    works.map(async (work) => {
      const authors = await resolveAuthors(work);
      return {
        title: work.data.title,
        // The feed points at our page; the page points at LessWrong.
        link: `/research/${work.id}`,
        pubDate: work.data.date,
        description: workDescription(work, authors),
        author: authors.map((m) => m.data.name).join(', '),
        categories: [...work.data.tags],
      };
    }),
  );

  return rss({
    title: 'Clopen Labs — Research',
    description: 'Mechanistic interpretability research from Clopen Labs.',
    site: context.site!,
    items,
  });
};
