import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import { remarkDocs } from './src/lib/remark-docs.mjs';
import { sectionAssets } from './src/lib/section-assets.mjs';
import { apxRoot } from './src/lib/sources.mjs';

// The site is served from the root of its address. GitHub Pages serves a project
// site from /<repository>/: the deploy workflow sets SITE_URL and SITE_BASE for it.
const siteUrl = process.env.SITE_URL || 'https://alexandr-one.github.io';
const base = process.env.SITE_BASE || '/';

const remarkPlugins = [[remarkDocs, { base }]];

export default defineConfig({
  site: siteUrl,
  base,
  trailingSlash: 'always',
  // MDX takes the plugins of the Markdown processor below
  integrations: [mdx(), sectionAssets()],
  markdown: {
    processor: unified({ remarkPlugins }),
    shikiConfig: { theme: 'github-light' },
    // ```mermaid blocks are drawn as diagrams in the browser
    syntaxHighlight: { type: 'shiki', excludeLangs: ['mermaid'] },
  },
  vite: {
    // with APX_GCS_DIR the Markdown sources and their images are outside of this project
    server: { fs: { allow: ['.', apxRoot] } },
  },
});
