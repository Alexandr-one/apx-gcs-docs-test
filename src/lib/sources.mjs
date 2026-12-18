// Finds the Markdown sources and decides which page each one becomes.
//
// Two roots are scanned:
//   gcs   - the apx-gcs working tree (APX_GCS_DIR, by default ../apx-gcs):
//           docs/pages/*.md and every *.md under src/ that has a front matter
//           (the same rule the old Jekyll build used);
//   local - src/content/docs of this repository, for pages about the site itself.
//
// Used by the content collections, by the Markdown plugin (to rewrite links)
// and by the navigation, so all three agree on the page ids.

import fs from 'node:fs';
import path from 'node:path';
import { exclude, overrides, site } from '../docs.config.mjs';

export const siteRoot = process.cwd();
export const apxRoot = path.resolve(siteRoot, process.env.APX_GCS_DIR || '../apx-gcs');
export const localRoot = path.join(siteRoot, 'src/content/docs');

const SKIP_DIRS = new Set(['node_modules', '.git', 'build', 'build-release', '3rdparty']);
const posix = (p) => p.split(path.sep).join('/');

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.') || SKIP_DIRS.has(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (/\.mdx?$/.test(e.name)) out.push(p);
  }
  return out;
}

// Flat `key: value` front matter is all the sources use.
function readMeta(file) {
  const text = fs.readFileSync(file, 'utf8');
  const m = /^---\r?\n([\s\S]*?)^---\s*$/m.exec(text.trimStart());
  const fm = {};
  let body = text;
  if (m && text.trimStart().startsWith('---')) {
    for (const line of m[1].split(/\r?\n/)) {
      const kv = /^([A-Za-z_][\w-]*):\s*(.*)$/.exec(line);
      if (kv) fm[kv[1]] = kv[2].replace(/^(['"])(.*)\1$/, '$2').trim();
    }
    body = text.trimStart().slice(m[0].length);
  }
  // first `# Heading` outside of code fences
  let h1 = null;
  let fence = false;
  for (const line of body.split(/\r?\n/)) {
    if (/^\s*(```|~~~)/.test(line)) fence = !fence;
    else if (!fence && /^#\s+\S/.test(line)) {
      h1 = line.replace(/^#\s+/, '').replace(/\s+#+\s*$/, '').trim();
      break;
    }
  }
  return { hasFrontMatter: !!m, fm, h1 };
}

function scan() {
  const entries = [];
  const taken = new Set();

  const add = (e) => {
    e.id = e.id.toLowerCase();
    if (taken.has(e.id)) e.id = overrides[e.repoPath] ?? `${e.id}-readme`;
    taken.add(e.id);
    entries.push(e);
  };

  const make = (file, root, source, meta) => {
    const rel = posix(path.relative(root, file));
    return {
      file,
      source,
      rel,
      repoPath: source === 'gcs' ? rel : posix(path.relative(siteRoot, file)),
      title: meta.fm.title || meta.h1,
      description: meta.fm.description || null,
      order: meta.fm.order != null ? Number(meta.fm.order) : null,
      plugin: false,
      group: null,
    };
  };

  // 1. docs/pages of apx-gcs
  for (const file of walk(path.join(apxRoot, 'docs/pages')).sort()) {
    const meta = readMeta(file);
    const e = make(file, apxRoot, 'gcs', meta);
    if (exclude.includes(e.rel)) continue;
    const name = path.basename(file).replace(/\.mdx?$/, '');
    e.label = name;
    e.id = overrides[e.rel] ?? (name === 'index' ? 'overview' : name);
    e.title ||= name;
    add(e);
  }

  // 2. READMEs next to the source code
  for (const file of walk(path.join(apxRoot, 'src')).sort()) {
    const meta = readMeta(file);
    if (!meta.hasFrontMatter) continue;
    const e = make(file, apxRoot, 'gcs', meta);
    if (exclude.includes(e.rel)) continue;
    let label = meta.fm.label || path.basename(file).replace(/\.mdx?$/, '').toLowerCase();
    if (label === 'readme') label = path.basename(path.dirname(file)).toLowerCase();
    e.label = label;
    e.title ||= label;
    if (meta.fm.page === 'plugins') {
      e.plugin = true;
      // src/Plugins/<Group>/<Name>/README.md
      const parts = e.rel.split('/');
      const i = parts.indexOf('Plugins');
      e.group = i >= 0 && parts.length > i + 3 ? parts[i + 1] : 'Other';
      e.id = overrides[e.rel] ?? `plugins/${label}`;
    } else {
      e.id = overrides[e.rel] ?? label;
    }
    add(e);
  }

  // 3. pages kept in this repository
  for (const file of walk(localRoot).sort()) {
    const meta = readMeta(file);
    const e = make(file, localRoot, 'local', meta);
    e.id = e.rel.replace(/\.mdx?$/, '');
    e.label = e.id;
    e.title ||= e.id;
    add(e);
  }

  for (const e of entries) {
    e.editUrl =
      e.source === 'gcs' ? `${site.repo}/blob/${site.branch}/${e.repoPath}` : null;
  }
  return entries;
}

let cache = null;
let cachedAt = 0;

/** All pages. Rescanned at most once a second, so the dev server sees new files. */
export function getSources() {
  const now = Date.now();
  if (!cache || now - cachedAt > 1000) {
    cache = scan();
    cachedAt = now;
  }
  return cache;
}

export const byFile = (file) => getSources().find((e) => e.file === path.resolve(file));
export const byId = (id) => getSources().find((e) => e.id === id);
/** The name a page had on the old site: links like `[x](install)` use it. */
export const byLabel = (label) =>
  getSources().find((e) => e.source === 'gcs' && e.label === label.toLowerCase());

/** Page id for a file of a collection; files that are not pages get a `_skip/` id. */
export function idFor(root, rel) {
  const e = byFile(path.join(root, rel));
  return e ? e.id : `_skip/${rel}`;
}
