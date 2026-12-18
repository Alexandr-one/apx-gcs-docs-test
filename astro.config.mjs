import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import { remarkDocs } from './src/lib/remark-docs.mjs';
import { apxRoot } from './src/lib/sources.mjs';

// GitHub Pages serves a project site from /<repository>/.
// Override with SITE_URL / SITE_BASE when the site moves to its own domain.
const siteUrl = process.env.SITE_URL || 'https://alexandr-one.github.io';
const base = process.env.SITE_BASE || '/apx-gcs-docs-test/';

const remarkPlugins = [[remarkDocs, { base }]];

export default defineConfig({
  site: siteUrl,
  base,
  trailingSlash: 'always',
  // MDX takes the plugins of the Markdown processor below
  integrations: [mdx()],
  markdown: {
    processor: unified({ remarkPlugins }),
    shikiConfig: { theme: 'github-light' },
  },
  vite: {
    // the Markdown sources and their images are outside of this project
    server: { fs: { allow: ['.', apxRoot] } },
  },
});
