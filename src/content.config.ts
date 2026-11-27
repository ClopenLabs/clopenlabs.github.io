import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
// `z` re-exported from `astro:content` is deprecated in Astro 7; `astro/zod`
// is the supported path and tracks the Zod version Astro validates against.
import { z } from 'astro/zod';
import { TAG_SLUGS } from './content/tags';

const members = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/members' }),
  schema: z.object({
    name: z.string(),
    handle: z.string(),
    role: z.string().optional(),
    avatar: z.string().optional(),
    links: z.object({
      lesswrong: z.url(),
      github: z.url().optional(),
      website: z.url().optional(),
      twitter: z.url().optional(),
      email: z.email().optional(),
    }),
    order: z.number(),
  }),
});

const works = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/works' }),
  schema: z.object({
    title: z.string(),
    authors: z.array(reference('members')).nonempty(),
    date: z.coerce.date(),
    canonical: z.url(),
    venue: z.string().default('LessWrong'),
    // Closed vocabulary from src/content/tags.ts -- an unknown tag fails the build.
    tags: z.array(z.enum(TAG_SLUGS)).nonempty(),
    summary: z.string().max(320),
    models: z.array(z.string()).optional(),
    code: z.url().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { members, works };
