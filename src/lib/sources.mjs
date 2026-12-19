// Finds the Markdown sources and decides which page each one becomes.
//
// Two roots are scanned:
//   gcs   - _gcs/ of this repository: a copy of the Ground Control pages of apx-gcs,
//           with their paths kept (scripts/import-gcs.mjs makes it): docs/pages/*.md
//           and every *.md under src/ that has a front matter (the rule of the old
//           Jekyll build). They make the `gcs` section. APX_GCS_DIR points the
//           section at an apx-gcs working tree instead, to see its pages before
//           they are imported.
//   docs  - _docs/ of this repository, laid out as in apx-docs:
//           _docs/<section>/*.md are the pages of a section, _docs/*.md are
//           pages of the top level (contacts).
//
// In every section `index.md` is the section home (/<section>/) and `intro.md`
// is the paragraph of the section on the home page of the site; `_docs/about.md`
// is the text of the home page. These two are not pages.
//
// Used by the content collections, by the Markdown plugin (to rewrite links)
// and by the navigation, so all three agree on the page ids.

import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';
import { exclude, overrides, site } from '../docs.config.mjs';

export const siteRoot = process.cwd();
export const apxRoot = path.resolve(siteRoot, process.env.APX_GCS_DIR || '_gcs');
export const docsRoot = path.join(siteRoot, '_docs');
export const dataRoot = path.join(siteRoot, '_data');

const SKIP_DIRS = new Set(['node_modules', '.git', 'build', 'build-release', '3rdparty']);
const posix = (p) => p.split(path.sep).join('/');
const isMd = (name) => /\.mdx?$/.test(name);
const stem = (file) => path.basename(file).replace(/\.mdx?$/, '');

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.') || SKIP_DIRS.has(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (isMd(e.name)) out.push(p);
  }
  return out;
}

const list = (dir) =>
  fs.existsSync(dir)
    ? fs
        .readdirSync(dir, { withFileTypes: true })
        .filter((e) => e.isFile() && isMd(e.name))
        .map((e) => path.join(dir, e.name))
        .sort()
    : [];

function readMeta(file) {
  const text = fs.readFileSync(file, 'utf8').trimStart();
  const m = text.startsWith('---') ? /^---\r?\n([\s\S]*?)^---\s*$/m.exec(text) : null;
  let fm = {};
  let body = text;
  if (m) {
    try {
      fm = YAML.parse(m[1]) ?? {};
    } catch {
      fm = {};
    }
    body = text.slice(m[0].length);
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

  // `label` is the name of the page inside its section
  const add = (file, source, root, meta, section, label, extra = {}) => {
    const rel = posix(path.relative(root, file));
    const e = {
      file,
      source,
      rel,
      section,
      label: label.toLowerCase(),
      fm: meta.fm,
      title: meta.fm.title || meta.h1 || label,
      description: meta.fm.description || null,
      badge: meta.fm.badge != null ? String(meta.fm.badge) : null,
      plugin: false,
      group: null,
      page: true,
      editUrl: source === 'gcs' ? `${site.repo}/blob/${site.branch}/${rel}` : null,
      ...extra,
    };
    const at = (l) => (section ? (l === 'index' ? section : `${section}/${l}`) : l);
    if (e.label === 'intro' && section) {
      e.page = false;
      e.id = `_part/${section}/intro`;
    } else if (e.label === 'about' && !section) {
      e.page = false;
      e.id = '_part/about';
    } else {
      e.id = at(e.plugin ? `plugins/${e.label}` : e.label);
      if (taken.has(e.id)) {
        e.label = overrides[rel] ?? `${e.label}-readme`;
        e.id = at(e.label);
      }
    }
    taken.add(e.id);
    entries.push(e);
  };

  // 1. Ground Control: docs/pages of apx-gcs
  for (const file of list(path.join(apxRoot, 'docs/pages'))) {
    if (exclude.includes(posix(path.relative(apxRoot, file)))) continue;
    add(file, 'gcs', apxRoot, readMeta(file), 'gcs', stem(file));
  }

  // 2. Ground Control: READMEs next to the source code
  for (const file of walk(path.join(apxRoot, 'src')).sort()) {
    const rel = posix(path.relative(apxRoot, file));
    const meta = readMeta(file);
    if (!meta.hasFrontMatter || exclude.includes(rel)) continue;
    let label = meta.fm.label || stem(file).toLowerCase();
    if (label === 'readme') label = path.basename(path.dirname(file));
    const extra = {};
    if (meta.fm.page === 'plugins') {
      // src/Plugins/<Group>/<Name>/README.md
      const parts = rel.split('/');
      const i = parts.indexOf('Plugins');
      extra.plugin = true;
      extra.group = i >= 0 && parts.length > i + 3 ? parts[i + 1] : 'Other';
    }
    add(file, 'gcs', apxRoot, meta, 'gcs', label, extra);
  }

  // 3. _docs of this repository: sections and top level pages
  if (fs.existsSync(docsRoot)) {
    for (const d of fs.readdirSync(docsRoot, { withFileTypes: true })) {
      if (!d.isDirectory() || d.name.startsWith('.')) continue;
      for (const file of list(path.join(docsRoot, d.name)))
        add(file, 'docs', docsRoot, readMeta(file), d.name, stem(file));
    }
    for (const file of list(docsRoot)) add(file, 'docs', docsRoot, readMeta(file), '', stem(file));
  }
  return entries;
}

let cache = null;
let cachedAt = 0;

/** All sources. Rescanned at most once a second, so the dev server sees new files. */
export function getSources() {
  const now = Date.now();
  if (!cache || now - cachedAt > 1000) {
    cache = scan();
    cachedAt = now;
  }
  return cache;
}

export const getPages = () => getSources().filter((e) => e.page);
export const byFile = (file) => getSources().find((e) => e.file === path.resolve(file));
export const byId = (id) => getSources().find((e) => e.id === id);
/** A page by its name inside a section, a plugin page included. */
export const byLabel = (section, label) =>
  getPages().find((e) => e.section === section && e.label === label.toLowerCase());

/** Id for a file of a collection; files that are not sources get a `_skip/` id. */
export function idFor(root, rel) {
  const e = byFile(path.join(root, rel));
  return e ? e.id : `_skip/${rel}`;
}

// ---------- _data ----------

const yamlCache = new Map();
function readYaml(file) {
  if (!fs.existsSync(file)) return null;
  const mtime = fs.statSync(file).mtimeMs;
  const hit = yamlCache.get(file);
  if (hit && hit.mtime === mtime) return hit.data;
  let data = null;
  try {
    data = YAML.parse(fs.readFileSync(file, 'utf8'));
  } catch (err) {
    console.warn(`[docs] cannot parse ${file}: ${err.message}`);
  }
  yamlCache.set(file, { mtime, data });
  return data;
}

/** The `pages` list of _data/<section>.yml: the sidebar of a section. */
export const sectionPages = (section) =>
  readYaml(path.join(dataRoot, `${section}.yml`))?.pages ?? null;

/** _data/meta/<section>/<name>.yml: parameters and modules of a page. */
export const getMeta = (section, name) =>
  section && name
    ? readYaml(path.join(dataRoot, 'meta', section, `${String(name).replace(/\./g, '_')}.yml`))
    : null;

/** URL path (after the site base) of a file under _docs/<section>/assets, or null. */
export function assetPath(file) {
  const rel = posix(path.relative(docsRoot, file));
  if (rel.startsWith('..') || isMd(rel)) return null;
  return /^[^/]+\/(assets|img)\//.test(rel) && fs.existsSync(file) ? rel : null;
}

/** Every file a section page may link to: [{ section, file: 'assets/x.pdf', abs }]. */
export function listAssets() {
  const out = [];
  if (!fs.existsSync(docsRoot)) return out;
  const rec = (dir, section, prefix) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const abs = path.join(dir, e.name);
      if (e.isDirectory()) rec(abs, section, `${prefix}${e.name}/`);
      else if (!isMd(e.name)) out.push({ section, file: `${prefix}${e.name}`, abs });
    }
  };
  for (const d of fs.readdirSync(docsRoot, { withFileTypes: true })) {
    if (!d.isDirectory()) continue;
    for (const sub of ['assets', 'img']) {
      const dir = path.join(docsRoot, d.name, sub);
      if (fs.existsSync(dir)) rec(dir, d.name, `${sub}/`);
    }
  }
  return out;
}
