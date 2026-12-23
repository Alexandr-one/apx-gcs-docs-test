import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { pathToFileURL } from 'node:url';
import { contentRoot, idFor } from './lib/sources.mjs';

// ---------- a landing page: a hero and a list of blocks ----------
// `landing` in the front matter of a section home (index.md) or of home.md
// makes it a product page instead of a documentation page. A link (`href`) is
// written as in the text: the path of a Markdown file, `#id` or a full address.
// A picture is a path from the file: `assets/x.webp`.

const action = z.object({ label: z.string(), href: z.string(), icon: z.string().optional() });
const head = {
  id: z.string().optional(),
  eyebrow: z.string().optional(),
  title: z.string().optional(),
  lead: z.string().optional(),
  // background of the block: white, mist, tint or navy
  tone: z.enum(['white', 'mist', 'tint', 'navy']).optional(),
};
const block = z.discriminatedUnion('type', [
  // key numbers, in a strip
  z.object({
    type: z.literal('figures'),
    items: z.array(
      z.object({
        value: z.string(),
        unit: z.string().optional(),
        label: z.string(),
        note: z.string().optional(),
      }),
    ),
  }),
  // who the product suits and who it does not
  z.object({
    type: z.literal('fit'),
    ...head,
    yes: z.object({ title: z.string(), items: z.array(z.string()) }),
    no: z.object({ title: z.string(), items: z.array(z.string()) }),
    note: z.string().optional(),
  }),
  // small cards with an icon
  z.object({
    type: z.literal('tiles'),
    ...head,
    items: z.array(
      z.object({ icon: z.string(), title: z.string(), text: z.string().optional(), href: z.string().optional() }),
    ),
  }),
  // capabilities: rows of text with a screenshot, or a grid of cards with points.
  // A screenshot that is not there yet is skipped, the build does not fail.
  z.object({
    type: z.literal('features'),
    ...head,
    layout: z.enum(['rows', 'grid']).default('rows'),
    items: z.array(
      z.object({
        eyebrow: z.string().optional(),
        title: z.string(),
        text: z.string().optional(),
        points: z.array(z.string()).optional(),
        icon: z.string().optional(),
        image: z.string().optional(),
        alt: z.string().optional(),
        link: action.optional(),
      }),
    ),
  }),
  // cards that lead somewhere, with a picture or an icon
  z.object({
    type: z.literal('cards'),
    ...head,
    // contain: product shots on a plain background; cover: photographs
    fit: z.enum(['cover', 'contain']).default('cover'),
    items: z.array(
      z.object({
        meta: z.string().optional(),
        title: z.string(),
        text: z.string().optional(),
        href: z.string().optional(),
        icon: z.string().optional(),
        image: z.string().optional(),
        alt: z.string().optional(),
      }),
    ),
  }),
  // the text of the file itself, with a picture beside it
  z.object({
    type: z.literal('text'),
    ...head,
    image: z.string().optional(),
    alt: z.string().optional(),
  }),
  // a dark band: a statement, points and buttons
  z.object({
    type: z.literal('band'),
    ...head,
    points: z.array(z.string()).optional(),
    actions: z.array(action).optional(),
  }),
  // a table of characteristics
  z.object({
    type: z.literal('specs'),
    ...head,
    items: z.array(z.object({ label: z.string(), value: z.string() })),
    note: z.string().optional(),
  }),
  // the closing call
  z.object({ type: z.literal('cta'), ...head, action }),
]);
const landing = z.object({
  eyebrow: z.string().optional(),
  headline: z.string(),
  lead: z.string().optional(),
  actions: z.array(action).optional(),
  // a photograph behind the hero
  image: z.string().optional(),
  // the part of the photograph that is never cut off, as CSS object-position: `60% 0%`
  focus: z.string().optional(),
  alt: z.string().optional(),
  // a screenshot beside the hero text; skipped while the file is not there
  shot: z.string().optional(),
  blocks: z.array(block),
});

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
    landing: landing.optional(),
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
