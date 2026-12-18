import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { pathToFileURL } from 'node:url';
import { apxRoot, docsRoot, idFor } from './lib/sources.mjs';

// The front matter of the sources is loose: most files have an empty one.
const schema = z
  .object({
    title: z.string().optional(),
    description: z.string().optional(),
    // conventions of the Jekyll site (apx-docs)
    page: z.string().optional(),
    label: z.string().optional(),
    icon: z.string().optional(),
    toc: z.boolean().optional(),
    order: z.number().optional(),
    badge: z.coerce.string().optional(),
    node: z.coerce.string().optional(),
    modules: z.array(z.coerce.string()).optional(),
    documents: z.array(z.string()).optional(),
  })
  .nullish()
  .transform((v) => v ?? {});

const dirUrl = (dir: string) => pathToFileURL(dir.endsWith('/') ? dir : dir + '/');

export const collections = {
  // Ground Control: Markdown that lives in the apx-gcs repository
  gcs: defineCollection({
    loader: glob({
      base: dirUrl(apxRoot),
      pattern: ['docs/pages/*.{md,mdx}', 'src/**/*.{md,mdx}'],
      generateId: ({ entry }) => idFor(apxRoot, entry),
    }),
    schema,
  }),
  // _docs of this repository: the other sections and the top level pages
  docs: defineCollection({
    loader: glob({
      base: dirUrl(docsRoot),
      pattern: '**/*.{md,mdx}',
      generateId: ({ entry }) => idFor(docsRoot, entry),
    }),
    schema,
  }),
};
