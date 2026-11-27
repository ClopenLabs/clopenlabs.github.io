/**
 * Controlled tag vocabulary: slug -> label.
 *
 * The `works` schema validates against these keys, so the build fails on an
 * unknown tag and a typo can never silently create a new tag.
 */
export const TAGS = {
  'refusal': 'Refusal',
  'abliteration': 'Abliteration',
  'distillation': 'Distillation',
  'subliminal-learning': 'Subliminal learning',
  'representation-geometry': 'Representation geometry',
  'unsupervised-methods': 'Unsupervised methods',
  'linear-representations': 'Linear representations',
  'reward-hacking': 'Reward hacking',
  'evaluations': 'Evaluations',
  'specification': 'Specification',
} as const;

export type TagSlug = keyof typeof TAGS;

export const TAG_SLUGS = Object.keys(TAGS) as [TagSlug, ...TagSlug[]];

export const tagLabel = (slug: string): string =>
  TAGS[slug as TagSlug] ?? slug;
