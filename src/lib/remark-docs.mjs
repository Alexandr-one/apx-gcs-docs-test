// Markdown plugin that adapts the apx-gcs sources to this site without
// touching the files:
//   - the first `# Heading` is dropped (the page header prints the title);
//   - links between pages, written for the old site (`[x](install)`) or as
//     relative paths (`[x](apx-fdm/README.md)`), become site links;
//     links to source files become GitHub links, `/hw`-like links go to the
//     old documentation site;
//   - GitHub alerts (`> [!NOTE]`) become callouts.

import fs from 'node:fs';
import path from 'node:path';
import { visit } from 'unist-util-visit';
import { site } from '../docs.config.mjs';
import { apxRoot, byFile, byLabel } from './sources.mjs';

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
  const page = (e) => `${base}${e.id}/${hash}`;

  if (target.startsWith('/')) return site.legacy + target + hash;

  // a page of the old site, by its name
  const bare = target.replace(/\.(mdx?|html)$/, '').replace(/\/$/, '');
  if (bare && !bare.includes('/')) {
    const e = byLabel(bare);
    if (e) return page(e);
  }

  if (!filePath) return url;
  const resolved = path.resolve(path.dirname(filePath), decodeURIComponent(target));
  const e = byFile(resolved);
  if (e) return page(e);

  // a file or a folder of the apx-gcs repository
  const rel = path.relative(apxRoot, resolved);
  if (!rel.startsWith('..') && fs.existsSync(resolved)) {
    const kind = fs.statSync(resolved).isDirectory() ? 'tree' : 'blob';
    return `${site.repo}/${kind}/${site.branch}/${rel.split(path.sep).join('/')}${hash}`;
  }
  return url;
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

export function remarkDocs({ base = '/' } = {}) {
  return (tree, file) => {
    const filePath = file.path || file.history?.[0];

    const h1 = tree.children.findIndex((n) => n.type === 'heading' && n.depth === 1);
    if (h1 >= 0) tree.children.splice(h1, 1);

    visit(tree, ['link', 'definition'], (node) => {
      node.url = rewriteLink(node.url, filePath, base);
    });
    visit(tree, 'blockquote', callout);
  };
}
