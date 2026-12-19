// Finds the Markdown sources and decides which page each one becomes.
//
// All the content is in src/content, one folder per section of the site:
//   src/content/<section>/<name>.md           the page /<section>/<name>/
//   src/content/<section>/index.md            the section home, /<section>/
//   src/content/<section>/intro.md            the paragraph of the section on the
//                                             home page of the site, not a page
//   src/content/<section>/plugins/<name>.md   a plugin page, /<section>/plugins/<name>/;
//                                             `group` of its front matter is the
//                                             group it is listed in
//   src/content/<section>/assets/*            pictures and files of the section
//   src/content/<name>.md                     a page of the top level, /<name>/
//   src/content/home.md                       the home page of the site
//   src/content/assets/*                      pictures of the top level pages
//
// Used by the content collection, by the Markdown plugin (to rewrite links)
// and by the navigation, so all three agree on the page ids.

import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';

export const siteRoot = process.cwd();
export const contentRoot = path.join(siteRoot, 'src/content');
export const dataRoot = path.join(siteRoot, 'src/data');

/** Folders of a section that hold files, not pages. */
const FILE_DIRS = ['assets', 'img'];
const posix = (p) => p.split(path.sep).join('/');
const isMd = (name) => /\.mdx?$/.test(name);

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.')) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (isMd(e.name)) out.push(p);
  }
  return out.sort();
}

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
  return { fm, h1 };
}

function scan() {
  return walk(contentRoot).map((file) => {
    const rel = posix(path.relative(contentRoot, file));
    const parts = rel.replace(/\.mdx?$/, '').split('/');
    // `label` is the name of the page inside its section
    const label = parts.at(-1).toLowerCase();
    const section = parts.length > 1 ? parts[0] : '';
    const plugin = parts.length === 3 && parts[1] === 'plugins';
    const { fm, h1 } = readMeta(file);
    const e = {
      file,
      rel,
      section,
      label,
      fm,
      title: fm.title || h1 || label,
      description: fm.description || null,
      badge: fm.badge != null ? String(fm.badge) : null,
      plugin,
      group: plugin ? fm.group || 'Other' : null,
      page: true,
      id: parts.join('/').toLowerCase(),
    };
    if (parts.length === 2 && label === 'intro') {
      e.page = false;
      e.id = `_part/${section}/intro`;
    } else if (!section && label === 'home') {
      e.page = false;
      e.id = '_part/home';
    } else if (parts.length === 2 && label === 'index') {
      e.id = section;
    }
    return e;
  });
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

/** Id of a file of the content collection. */
export function idFor(rel) {
  const e = byFile(path.join(contentRoot, rel));
  return e ? e.id : `_skip/${rel}`;
}

// ---------- src/data ----------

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

/** The `pages` list of src/data/<section>.yml: the sidebar of a section. */
export const sectionPages = (section) =>
  readYaml(path.join(dataRoot, `${section}.yml`))?.pages ?? null;

/** src/data/meta/<section>/<name>.yml: parameters and modules of a page. */
export const getMeta = (section, name) =>
  section && name
    ? readYaml(path.join(dataRoot, 'meta', section, `${String(name).replace(/\./g, '_')}.yml`))
    : null;

/** URL path (after the site base) of a file under src/content/<section>/assets, or null. */
export function assetPath(file) {
  const rel = posix(path.relative(contentRoot, file));
  if (rel.startsWith('..') || isMd(rel)) return null;
  const parts = rel.split('/');
  return parts.length > 2 && FILE_DIRS.includes(parts[1]) && fs.existsSync(file) ? rel : null;
}

/** Every file a section page may link to: [{ section, file: 'assets/x.pdf', abs }]. */
export function listAssets() {
  const out = [];
  if (!fs.existsSync(contentRoot)) return out;
  const rec = (dir, section, prefix) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const abs = path.join(dir, e.name);
      if (e.isDirectory()) rec(abs, section, `${prefix}${e.name}/`);
      else if (!isMd(e.name)) out.push({ section, file: `${prefix}${e.name}`, abs });
    }
  };
  for (const d of fs.readdirSync(contentRoot, { withFileTypes: true })) {
    if (!d.isDirectory()) continue;
    for (const sub of FILE_DIRS) {
      const dir = path.join(contentRoot, d.name, sub);
      if (fs.existsSync(dir)) rec(dir, d.name, `${sub}/`);
    }
  }
  return out;
}
