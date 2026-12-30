// Markdown plugin that turns the sources into pages of this site:
//   - the first `# Heading` is dropped (the page header prints the title);
//   - a link to another Markdown file becomes a link to its page:
//     `[x](install.md)`, `[x](../hw/nav.md)`; the addresses of the old site
//     (`[x](/gcs/sim)`, `[x](install)`) are understood too;
//   - the few Liquid tags the sources use are replaced:
//     `{{ site.time }}` and `{% include mandala.html %}`;
//   - GitHub alerts (`> [!NOTE]`) become callouts;
//   - a picture `![x](assets/y.svg)` alone in its paragraph is put into the page
//     as it is (inline SVG), so that its text is text: it can be selected,
//     searched and translated by the browser.

import fs from 'node:fs';
import path from 'node:path';
import { SKIP, visit } from 'unist-util-visit';
import { site } from '../docs.config.mjs';
import { assetPath, byFile, byId, byLabel, getMeta } from './sources.mjs';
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
  const page = (e, h = hash) => `${base}${e.id}/${h}`;

  // 1. a file next to the source: another page or a file of the section
  if (filePath && !target.startsWith('/')) {
    const resolved = path.resolve(path.dirname(filePath), decodeURIComponent(target));
    const e = byFile(resolved) ?? byFile(`${resolved}.md`) ?? byFile(`${resolved}.mdx`);
    if (e?.page) return page(e);
    const asset = assetPath(resolved);
    if (asset) return `${base}${asset}${hash}`;
  }

  // 2. the address of a page: /<section>/<name>, or <name> for a page of the
  //    same section (the links of the parameter trees are written so)
  const section = (filePath && byFile(filePath)?.section) || '';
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
  if (!target.startsWith('/')) return url;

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

let svgCount = 0;
const escAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// The SVG file as a part of the page: its ids get a prefix of their own (the
// page may hold several pictures), the links of its <image> elements are made
// addresses of the site, its size becomes the largest width.
export function inlineSvg(file, alt, base) {
  let svg = fs.readFileSync(file, 'utf8').replace(/<\?xml[^>]*\?>\s*/, '').trim();
  const p = `svg${++svgCount}-`;
  const ids = [...svg.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  for (const id of ids) {
    const e = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    svg = svg
      .replace(new RegExp(`(\\sid=")${e}"`, 'g'), `$1${p}${id}"`)
      .replace(new RegExp(`url\\(#${e}\\)`, 'g'), `url(#${p}${id})`)
      .replace(new RegExp(`((?:xlink:)?href=")#${e}"`, 'g'), `$1#${p}${id}"`);
  }
  svg = svg.replace(/(<image\b[^>]*?\shref=")([^"#][^"]*)"/g, (m, head, url) => {
    if (/^[a-z][a-z0-9+.-]*:|^\//i.test(url)) return m;
    const asset = assetPath(path.resolve(path.dirname(file), url));
    return asset ? `${head}${base}${asset}"` : m;
  });
  const open = /^<svg\b[^>]*>/.exec(svg);
  if (!open) return null;
  let tag = open[0];
  const width = /\swidth="([\d.]+)(?:px)?"/.exec(tag)?.[1] ?? /viewBox="[\d.\s-]+?\s([\d.]+)\s[\d.]+"/.exec(tag)?.[1];
  tag = tag
    .replace(/\s(width|height|role|aria-label)="[^"]*"/g, '')
    .replace(/^<svg/, `<svg role="img" aria-label="${escAttr(alt || '')}"`);
  svg = tag + svg.slice(open[0].length);
  const style = width ? ` style="max-width:${width}px"` : '';
  return `<figure class="figure-svg"${style}>${svg}</figure>`;
}

function svgPictures(tree, filePath, base) {
  if (!filePath) return;
  visit(tree, 'paragraph', (node, index, parent) => {
    const kids = node.children.filter((c) => !(c.type === 'text' && !c.value.trim()));
    if (kids.length !== 1 || kids[0].type !== 'image') return;
    const url = kids[0].url;
    if (!/\.svg$/i.test(url) || /^[a-z][a-z0-9+.-]*:|^\//i.test(url)) return;
    const file = path.resolve(path.dirname(filePath), decodeURIComponent(url));
    if (!fs.existsSync(file)) return;
    const html = inlineSvg(file, kids[0].alt, base);
    if (!html) return;
    parent.children[index] = { type: 'html', value: html };
    return SKIP;
  });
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
        // the tree is the one the firmware build writes (src/data/meta/fw), whatever
        // section the page is in
        const tree = getMeta(entry?.section, 'mandala') ?? getMeta('fw', 'mandala');
        const html = treeHtml(tree?.content, link);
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
    svgPictures(tree, filePath, base);
    // a table fills the width of the page; its box scrolls when the screen is too narrow
    visit(tree, 'table', (node, index, parent) => {
      parent.children[index] = {
        type: 'tableBox',
        data: { hName: 'div', hProperties: { className: ['table-box'] } },
        children: [node],
      };
      return SKIP;
    });
  };
}
