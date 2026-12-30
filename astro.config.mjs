import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import { remarkDocs } from './src/lib/remark-docs.mjs';
import { sectionAssets } from './src/lib/section-assets.mjs';

// The site is served from the root of its address. GitHub Pages serves a project
// site from /<repository>/: the deploy workflow sets SITE_URL and SITE_BASE for it.
const siteUrl = process.env.SITE_URL || 'https://alexandr-one.github.io';
const base = process.env.SITE_BASE || '/';

const remarkPlugins = [[remarkDocs, { base }]];

// The reference of the firmware modules was in the Integration section (/fw/<module>/), as on
// the old site. It is in the Autopilot section now: an old address leads to the page of the
// module there.
const moved = {
  ahrs: 'ins', controls: 'controls', controls_gpio: 'controls', identity: 'identity',
  ifc_mux: 'ifc', mandala: 'mandala', mdb: 'mdb', mod: 'mod', node: 'shell',
  ports_controls: 'controls', ports_gpio: 'controls', ports_vcp: 'vcp',
  protocols: 'protocols', script: 'script', shiva: 'shiva', telemetry: 'telemetry',
  vcp: 'vcp', vehicle: 'perf',
};
const redirects = Object.fromEntries(
  // the target is written with the base of the site: Astro does not add it
  Object.entries(moved).map(([from, to]) => [`/fw/${from}/`, `${base.replace(/\/?$/, '/')}ap/${to}/`]),
);

export default defineConfig({
  site: siteUrl,
  base,
  trailingSlash: 'always',
  redirects,
  // MDX takes the plugins of the Markdown processor below
  integrations: [mdx(), sectionAssets()],
  markdown: {
    processor: unified({ remarkPlugins }),
    shikiConfig: { theme: 'github-light' },
    // ```mermaid blocks are drawn as diagrams in the browser
    syntaxHighlight: { type: 'shiki', excludeLangs: ['mermaid'] },
  },
});
