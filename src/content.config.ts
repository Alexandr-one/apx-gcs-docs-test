import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { pathToFileURL } from 'node:url';
import { contentRoot, idFor } from './lib/sources.mjs';

// The front matter of the sources is loose: most files have an empty one.
const schema = z
  .object({
    title: z.string().optional(),
    description: z.string().optional(),
    // a plugin page: the group it is listed in
    group: z.string().optional(),
    order: z.number().optional(),
    badge: z.coerce.string().optional(),
    node: z.coerce.string().optional(),
    modules: z.array(z.coerce.string()).optional(),
    documents: z.array(z.string()).optional(),
  })
  .nullish()
  .transform((v) => v ?? {});

export const collections = {
  // every Markdown file of src/content; its id is the address of the page
  docs: defineCollection({
    loader: glob({
      base: pathToFileURL(contentRoot + '/'),
      pattern: '**/*.{md,mdx}',
      generateId: ({ entry }) => idFor(entry),
    }),
    schema,
  }),
};
