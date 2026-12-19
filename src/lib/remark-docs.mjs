// Markdown plugin that adapts the sources to this site without touching them:
//   - the first `# Heading` is dropped (the page header prints the title);
//   - links written for the Jekyll site become site links: `[x](install)`,
//     `[x](../hw/nav)`, `[x](/gcs/sim)`, `[x](apx-fdm/README.md)`; links to
//     source files of apx-gcs become GitHub links;
//   - the few Liquid tags the sources use are replaced:
//     `{{ site.time }}` and `{% include mandala.html %}`;
//   - GitHub alerts (`> [!NOTE]`) become callouts.

import fs from 'node:fs';
import path from 'node:path';
import { visit } from 'unist-util-visit';
import { site } from '../docs.config.mjs';
import { apxRoot, assetPath, byFile, byId, byLabel, getMeta } from './sources.mjs';
import { treeHtml } from './tree.mjs';

const CALLOUTS = {
  NOTE: 'Note',
  TIP: 'Tip',
  IMPORTANT: 'Important',
  WARNING: 'Warning',
  CAUTION: 'Caution',
};

export function rewriteLink(url, filePath, base) {
  if (!url || url.startsWith('#') || url.startsWith('//') || /^[a-z][a-z0-9+.-]*:/i.test(url))
    return url;
  const hashAt = url.indexOf('#');
  const target = hashAt < 0 ? url : url.slice(0, hashAt);
  const hash = hashAt < 0 ? '' : url.slice(hashAt);
  const entry = filePath ? byFile(filePath) : null;
  const section = entry?.section ?? '';
  const page = (e, h = hash) => `${base}${e.id}/${h}`;

  // 1. the address the link had on the Jekyll site, where the pages of a
  //    section were files of one folder: /<section>/<name>
  const from = section ? `/${section}/` : '/';
  const old = target.startsWith('/') ? path.posix.normalize(target) : path.posix.resolve(from, target);
  const id = old
    .replace(/\.(mdx?|html)$/, '')
    .replace(/\/index$/, '')
    .replace(/^\/|\/$/g, '');
  if (!id) return base + hash;
  // the plugins used to be parts of one page: /gcs/plugins#terminal
  if (hash) {
    const part = byId(`${id}/${hash.slice(1).toLowerCase()}`);
    if (part?.page) return page(part, '');
  }
  const direct = byId(id);
  if (direct?.page) return page(direct);
  const parts = id.split('/');
  if (parts.length === 2) {
    const named = byLabel(parts[0], parts[1]);
    if (named) return page(named);
  }

  // 2. a real file next to the source
  if (filePath && !target.startsWith('/')) {
    const resolved = path.resolve(path.dirname(filePath), decodeURIComponent(target));
    const e = byFile(resolved);
    if (e?.page) return page(e);
    const asset = assetPath(resolved);
    if (asset) return `${base}${asset}${hash}`;
    // a source file or a folder of apx-gcs: only its pages are copied here (_gcs),
    // so what is not found is taken for a file when it has an extension
    const rel = path.relative(apxRoot, resolved);
    if (!rel.startsWith('..') && byFile(filePath)?.source === 'gcs') {
      const isDir = fs.existsSync(resolved)
        ? fs.statSync(resolved).isDirectory()
        : !path.extname(resolved);
      const kind = isDir ? 'tree' : 'blob';
      return `${site.repo}/${kind}/${site.branch}/${rel.split(path.sep).join('/')}${hash}`;
    }
    return url;
  }

  // 3. an absolute link to something this site does not have
  return site.legacy + target + hash;
}

function callout(node) {
  const first = node.children[0];
  if (first?.type !== 'paragraph') return;
  const text = first.children[0];
  if (text?.type !== 'text') return;
  const m = /^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\][ \t]*\n?/.exec(text.value);
  if (!m) return;
  const kind = m[1];
  text.value = text.value.slice(m[0].length);
  if (!text.value) first.children.shift();
  if (first.children[0]?.type === 'break') first.children.shift();
  if (!first.children.length) node.children.shift();
  node.children.unshift({
    type: 'paragraph',
    data: { hProperties: { className: ['callout__title'] } },
    children: [{ type: 'text', value: CALLOUTS[kind] }],
  });
  node.data = {
    hName: 'div',
    hProperties: { className: ['callout', `callout--${kind.toLowerCase()}`], role: 'note' },
  };
}

const LIQUID_TAG = /\{%-?\s*([\s\S]*?)\s*-?%\}/g;
const built = new Date().toISOString().slice(0, 10);

// Liquid of the Jekyll site. A paragraph made of `{% ... %}` tags only is
// replaced by what the tags printed.
function liquid(tree, entry, link) {
  tree.children = tree.children.flatMap((node) => {
    if (node.type !== 'paragraph' || !node.children.every((c) => c.type === 'text')) return [node];
    const text = node.children.map((c) => c.value).join('');
    if (!text.includes('{%') || text.replace(LIQUID_TAG, '').trim()) return [node];
    const out = [];
    for (const [, tag] of text.matchAll(LIQUID_TAG)) {
      if (/^include\s+mandala\.html/.test(tag)) {
        const html = treeHtml(getMeta(entry?.section, 'mandala')?.content, link);
        if (html) out.push({ type: 'html', value: html });
      }
    }
    return out;
  });
  visit(tree, 'text', (node) => {
    if (node.value.includes('{{'))
      node.value = node.value.replace(/\{\{\s*site\.time\s*\}\}/g, built);
  });
}

export function remarkDocs({ base = '/' } = {}) {
  return (tree, file) => {
    const filePath = file.path || file.history?.[0];

    const h1 = tree.children.findIndex((n) => n.type === 'heading' && n.depth === 1);
    if (h1 >= 0) tree.children.splice(h1, 1);

    liquid(tree, filePath ? byFile(filePath) : null, (url) => rewriteLink(url, filePath, base));
    visit(tree, ['link', 'definition'], (node) => {
      node.url = rewriteLink(node.url, filePath, base);
    });
    visit(tree, 'blockquote', callout);
  };
}
