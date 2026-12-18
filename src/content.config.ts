import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { pathToFileURL } from 'node:url';
import { apxRoot, idFor, localRoot } from './lib/sources.mjs';

// The front matter of the apx-gcs sources is loose: most files have an empty one.
const schema = z
  .object({
    title: z.string().optional(),
    description: z.string().optional(),
    order: z.number().optional(),
    // conventions of the old Jekyll build
    page: z.string().optional(),
    label: z.string().optional(),
    icon: z.string().optional(),
    toc: z.boolean().optional(),
  })
  .nullish()
  .transform((v) => v ?? {});

const dirUrl = (dir: string) => pathToFileURL(dir.endsWith('/') ? dir : dir + '/');

export const collections = {
  // Markdown that lives in the apx-gcs repository
  gcs: defineCollection({
    loader: glob({
      base: dirUrl(apxRoot),
      pattern: ['docs/pages/*.{md,mdx}', 'src/**/*.{md,mdx}'],
      generateId: ({ entry }) => idFor(apxRoot, entry),
    }),
    schema,
  }),
  // Pages kept in this repository
  local: defineCollection({
    loader: glob({
      base: dirUrl(localRoot),
      pattern: '**/*.{md,mdx}',
      generateId: ({ entry }) => idFor(localRoot, entry),
    }),
    schema,
  }),
};
