import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

export type Work = CollectionEntry<'works'>;
export type Member = CollectionEntry<'members'>;

/** Non-draft works, newest first. Drafts are excluded from every build output. */
export async function getWorks(): Promise<Work[]> {
  const works = await getCollection('works', ({ data }) => data.draft !== true);
  return works.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** Members in their configured display order. */
export async function getMembers(): Promise<Member[]> {
  const members = await getCollection('members');
  return members.sort((a, b) => a.data.order - b.data.order);
}

/**
 * Resolve a work's `authors` references to member entries, in order.
 * A reference that doesn't resolve throws, which fails the build.
 */
export async function resolveAuthors(work: Work): Promise<Member[]> {
  return Promise.all(
    work.data.authors.map(async (ref) => {
      const member = await getEntry(ref);
      if (!member) {
        throw new Error(
          `Work "${work.id}" lists an unknown author reference "${ref.id}". ` +
            `Add src/content/members/${ref.id}.md or fix the handle.`,
        );
      }
      return member;
    }),
  );
}

/** `authors` as plain display names, for meta tags and cards. */
export async function authorNames(work: Work): Promise<string[]> {
  const members = await resolveAuthors(work);
  return members.map((m) => m.data.name);
}

const DATE_FMT = new Intl.DateTimeFormat('en-GB', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  timeZone: 'UTC',
});

export const formatDate = (date: Date): string => DATE_FMT.format(date);

export const isoDate = (date: Date): string => date.toISOString().slice(0, 10);

/**
 * The one-line description used for a work's <meta description>, its RSS item
 * and its JSON-LD. Derived from frontmatter rather than hand-written, so there
 * is no prose to keep in sync with the LessWrong post.
 */
export function workDescription(work: Work, authors: Member[]): string {
  return `${authors.map((m) => m.data.name).join(', ')} · ${work.data.venue} · ${formatDate(
    work.data.date,
  )}`;
}

/**
 * BibTeX entry derived entirely from frontmatter, so it can never drift from
 * the page. Key is `<first author handle><year><first title word>`.
 */
export function bibtex(work: Work, authors: Member[]): string {
  const year = work.data.date.getUTCFullYear();
  const firstWord =
    work.data.title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .split(/[\s-]+/)
      .filter(Boolean)[0] ?? 'untitled';
  const key = `${authors[0]!.data.handle.replace(/[^a-z0-9]/gi, '')}${year}${firstWord}`;
  const authorField = authors.map((m) => m.data.name).join(' and ');

  return [
    `@misc{${key},`,
    `  title        = {${work.data.title}},`,
    `  author       = {${authorField}},`,
    `  year         = {${year}},`,
    `  howpublished = {${work.data.venue}},`,
    `  url          = {${work.data.canonical}}`,
    `}`,
  ].join('\n');
}

/** Group works (already sorted newest first) by publication year. */
export function groupByYear(works: Work[]): { year: number; works: Work[] }[] {
  const groups = new Map<number, Work[]>();
  for (const work of works) {
    const year = work.data.date.getUTCFullYear();
    const bucket = groups.get(year);
    if (bucket) bucket.push(work);
    else groups.set(year, [work]);
  }
  return [...groups.entries()]
    .sort((a, b) => b[0] - a[0])
    .map(([year, items]) => ({ year, works: items }));
}
