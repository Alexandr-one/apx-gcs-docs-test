// Brings the Ground Control documentation from an apx-gcs working tree into
// this site: src/content/gcs.
//
//   node scripts/import-gcs.mjs [apx-gcs directory]      (default ../apx-gcs)
//   npm run import
//
// What is taken, by the rule of the documentation build of apx-gcs
// (docs/CMakeLists.txt, make_docs.py):
//   docs/pages/<name>.md                      ->  src/content/gcs/<name>.md
//   src/**/*.md with a front matter           ->  src/content/gcs/<name>.md, <name> is `label`
//                                                 of the front matter or the folder of a README
//   the same with `page: plugins`             ->  src/content/gcs/plugins/<name>.md, with the
//                                                 folder under src/Plugins as its `group`
//   `assets` and `img` next to a source       ->  src/content/gcs/assets/<name>/
//
// The links are rewritten for the new places: a link to another page becomes
// the path of its file, a link to a source file becomes a link to GitHub.
// A page of the site with `landing` in its front matter is a product page
// written here: it is never replaced. A file a previous import brought and
// this one does not is removed (scripts/import-gcs.json keeps the list).

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';

const siteRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const apxRoot = path.resolve(process.argv[2] || path.join(siteRoot, '../apx-gcs'));
const contentRoot = path.join(siteRoot, 'src/content');
const section = 'gcs';
const out = path.join(contentRoot, section);
const manifestFile = path.join(siteRoot, 'scripts/import-gcs.json');

const REPO = 'https://github.com/uavos/apx-gcs';
const BRANCH = 'main';
// name of the page for a file, when the default one is taken
const NAMES = { 'src/Plugins/README.md': 'user-plugins' };
// keys of the front matter that only the old site used
const DROP = ['page', 'label', 'icon', 'toc', 'mermaid'];
const SKIP_DIRS = new Set(['node_modules', '.git', 'build', 'build-release', '3rdparty']);
const FILE_DIRS = ['assets', 'img'];

const posix = (p) => p.split(path.sep).join('/');
const rel = (from, to) => posix(path.relative(path.dirname(from), to));
const isMd = (name) => /\.mdx?$/.test(name);
const log = [];
const warn = [];

if (!fs.existsSync(path.join(apxRoot, 'docs/pages'))) {
  console.error(`${apxRoot}: not an apx-gcs tree (no docs/pages)`);
  process.exit(1);
}

function walk(dir, found = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.') || SKIP_DIRS.has(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, found);
    else if (isMd(e.name)) found.push(p);
  }
  return found.sort();
}

function read(file) {
  const text = fs.readFileSync(file, 'utf8');
  const m = /^---[ \t]*\r?\n([\s\S]*?)^---[ \t]*\r?\n?/m.exec(text);
  if (!m || m.index !== 0) return { fm: null, fmText: '', body: text };
  let fm = {};
  try {
    fm = YAML.parse(m[1]) ?? {};
  } catch {
    warn.push(`${posix(path.relative(apxRoot, file))}: the front matter is not YAML`);
  }
  return { fm, fmText: m[1], body: text.slice(m[0].length) };
}

// ---------- 1. what becomes a page ----------

const pages = []; // { file, rel, label, plugin, group, fm, fmText, body, dest }
const taken = new Set();
function add(file, src, label, extra = {}) {
  const r = posix(path.relative(apxRoot, file));
  let name = label.toLowerCase();
  let id = extra.plugin ? `plugins/${name}` : name;
  if (taken.has(id)) {
    name = NAMES[r] ?? `${name}-readme`;
    id = name;
  }
  taken.add(id);
  pages.push({
    file,
    rel: r,
    label: name,
    plugin: false,
    group: null,
    ...src,
    ...extra,
    dest: path.join(out, `${id}${path.extname(file)}`),
  });
}

for (const e of fs.readdirSync(path.join(apxRoot, 'docs/pages'), { withFileTypes: true }).sort()) {
  if (!e.isFile() || !isMd(e.name)) continue;
  const file = path.join(apxRoot, 'docs/pages', e.name);
  add(file, read(file), e.name.replace(/\.mdx?$/, ''));
}
for (const file of walk(path.join(apxRoot, 'src'))) {
  const src = read(file);
  if (!src.fm) continue; // a README without a front matter is not published
  let label = src.fm.label || path.basename(file).replace(/\.mdx?$/, '');
  if (String(label).toLowerCase() === 'readme') label = path.basename(path.dirname(file));
  const extra = { dirName: path.basename(path.dirname(file)) };
  if (src.fm.page === 'plugins') {
    // src/Plugins/<Group>/<Name>/README.md
    const parts = posix(path.relative(apxRoot, file)).split('/');
    const i = parts.indexOf('Plugins');
    extra.plugin = true;
    extra.group = i >= 0 && parts.length > i + 3 ? parts[i + 1] : 'Other';
  }
  add(file, src, String(label), extra);
}
const bySource = new Map(pages.map((p) => [p.file, p]));

// pages of the other sections of the site, by their address
const siteIds = new Map();
for (const file of walk(contentRoot)) {
  const parts = posix(path.relative(contentRoot, file)).replace(/\.mdx?$/, '').split('/');
  if (parts[0] === section) continue;
  if (parts.length === 2 && parts[1] === 'index') siteIds.set(parts[0], file);
  else siteIds.set(parts.join('/').toLowerCase(), file);
}
const gcsIds = new Map();
for (const p of pages) {
  const id = posix(path.relative(contentRoot, p.dest)).replace(/\.mdx?$/, '');
  gcsIds.set(id === `${section}/index` ? section : id, p);
}

// ---------- 2. links ----------

const written = new Map(); // destination -> content (string) or source file to copy

/** Files of `assets` and `img` next to a source go to assets/<name>/ of the section. */
function assetDest(page, abs) {
  const inDir = posix(path.relative(path.dirname(page.file), abs));
  const parts = inDir.split('/');
  if (inDir.startsWith('..') || !FILE_DIRS.includes(parts[0]) || parts.length < 2) return null;
  return path.join(out, 'assets', page.label, ...parts.slice(1));
}

function rewrite(page, url, isImage) {
  if (!url || url.startsWith('#') || url.startsWith('//') || /^[a-z][a-z0-9+.-]*:/i.test(url))
    return url;
  const hashAt = url.indexOf('#');
  const target = hashAt < 0 ? url : url.slice(0, hashAt);
  const hash = hashAt < 0 ? '' : url.slice(hashAt);

  // a file next to the source
  if (!target.startsWith('/')) {
    const abs = path.resolve(path.dirname(page.file), decodeURIComponent(target));
    const other = bySource.get(abs) ?? bySource.get(`${abs}.md`);
    if (other && !isImage) return rel(page.dest, other.dest) + hash;
    if (fs.existsSync(abs)) {
      const asset = fs.statSync(abs).isFile() ? assetDest(page, abs) : null;
      if (asset) {
        written.set(asset, { copy: abs });
        return rel(page.dest, asset) + hash;
      }
      const r = posix(path.relative(apxRoot, abs));
      if (isImage) {
        warn.push(`${page.rel}: the picture ${url} is not in an assets or img folder, not copied`);
        return url;
      }
      if (!r.startsWith('..')) {
        const kind = fs.statSync(abs).isDirectory() ? 'tree' : 'blob';
        return `${REPO}/${kind}/${BRANCH}/${r}${hash}`;
      }
    }
    if (isImage) return url; // an example in the text
  }

  // the address of a page, as the old site had them: /<section>/<name>, or <name>
  // for a page of this section
  const old = target.startsWith('/')
    ? path.posix.normalize(target)
    : path.posix.resolve(`/${section}/`, target);
  const id = old
    .replace(/\.(mdx?|html)$/, '')
    .replace(/\/index$/, '')
    .replace(/^\/|\/$/g, '')
    .toLowerCase();
  const to = (file, h = hash) => rel(page.dest, file) + h;
  if (id) {
    // the plugins used to be parts of one page: /gcs/plugins#terminal
    const part = hash && gcsIds.get(`${id}/${hash.slice(1).toLowerCase()}`);
    if (part) return to(part.dest, '');
    if (gcsIds.has(id)) return to(gcsIds.get(id).dest);
    if (siteIds.has(id)) return to(siteIds.get(id));
    const [sec, name, more] = id.split('/');
    if (sec === section && name && !more && gcsIds.has(`${section}/plugins/${name}`))
      return to(gcsIds.get(`${section}/plugins/${name}`).dest);
  }
  if (!target.startsWith('/')) warn.push(`${page.rel}: the link ${url} leads nowhere`);
  return url;
}

/** Rewrites the links of a Markdown text; code is left alone. */
function links(page, body) {
  let fence = null;
  return body
    .split('\n')
    .map((line) => {
      const f = /^\s*(```+|~~~+)/.exec(line);
      if (f) {
        if (!fence) fence = f[1][0];
        else if (f[1][0] === fence) fence = null;
        return line;
      }
      if (fence) return line;
      // inline code is hidden while the links are looked for
      const kept = [];
      let s = line.replace(/`+[^`]*`+/g, (m) => {
        kept.push(m);
        return `\u0000${kept.length - 1}\u0000`;
      });
      s = s.replace(
        /(!?)\[((?:[^\]\\]|\\.)*)\]\(\s*(<[^>]*>|[^)\s]+)((?:\s+(?:"[^"]*"|'[^']*'))?\s*)\)/g,
        (m, bang, text, raw, tail) => {
          const angle = raw.startsWith('<');
          const url = angle ? raw.slice(1, -1) : raw;
          const next = rewrite(page, url, bang === '!');
          if (next === url) return m;
          log.push(`link   ${page.rel}: ${url} -> ${next}`);
          return `${bang}[${text}](${angle ? `<${next}>` : next}${tail})`;
        },
      );
      s = s.replace(/^(\s{0,3}\[[^\]]+\]:\s*)(\S+)/, (m, head, url) => {
        const next = rewrite(page, url, false);
        if (next !== url) log.push(`link   ${page.rel}: ${url} -> ${next}`);
        return head + next;
      });
      return s.replace(/\u0000(\d+)\u0000/g, (_, i) => kept[+i]);
    })
    .join('\n');
}

// ---------- 3. the pages ----------

const hasH1 = (body) => {
  let fence = false;
  for (const line of body.split(/\r?\n/)) {
    if (/^\s*(```|~~~)/.test(line)) fence = !fence;
    else if (!fence && /^#\s+\S/.test(line)) return true;
  }
  return false;
};
const isLanding = (file) => fs.existsSync(file) && read(file).fm?.landing != null;

for (const page of pages) {
  if (isLanding(page.dest)) {
    log.push(`kept   ${posix(path.relative(siteRoot, page.dest))}: a product page of the site`);
    continue;
  }
  const fm = [];
  if (page.fm) {
    const text = page.fmText.replace(new RegExp(`^(${DROP.join('|')}):.*\\r?\\n?`, 'gm'), '');
    if (text.trim()) fm.push(text.replace(/\s+$/, ''));
  }
  if (page.plugin) fm.unshift(`group: ${page.group}`);
  // without a heading the title would be the name of the file
  if (!page.fm?.title && !hasH1(page.body)) fm.unshift(`title: ${page.dirName ?? page.label}`);
  const head = fm.length ? `---\n${fm.join('\n')}\n---\n` : '';
  const body = links(page, page.body);
  written.set(page.dest, head + (head ? body : body.replace(/^\s*\n/, '')));

  // every file of `assets` and `img` next to the source
  for (const dir of FILE_DIRS) {
    const from = path.join(path.dirname(page.file), dir);
    if (!fs.existsSync(from) || !fs.statSync(from).isDirectory()) continue;
    for (const e of fs.readdirSync(from, { withFileTypes: true, recursive: true })) {
      if (!e.isFile()) continue;
      const abs = path.join(e.parentPath ?? e.path, e.name);
      const dest = assetDest(page, abs);
      if (dest) written.set(dest, { copy: abs });
    }
  }
}

// ---------- 4. write ----------

const before = fs.existsSync(manifestFile)
  ? (JSON.parse(fs.readFileSync(manifestFile, 'utf8')).files ?? [])
  : [];
let changed = 0;
const files = [];
for (const [dest, what] of [...written].sort(([a], [b]) => a.localeCompare(b))) {
  const r = posix(path.relative(siteRoot, dest));
  files.push(r);
  const next = typeof what === 'string' ? Buffer.from(what) : fs.readFileSync(what.copy);
  if (fs.existsSync(dest) && fs.readFileSync(dest).equals(next)) continue;
  log.push(`${fs.existsSync(dest) ? 'update' : 'new   '} ${r}`);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, next);
  changed++;
}
for (const r of before) {
  const abs = path.join(siteRoot, r);
  if (files.includes(r) || !fs.existsSync(abs) || isLanding(abs)) continue;
  fs.rmSync(abs);
  log.push(`remove ${r}`);
  changed++;
}

let version = '';
try {
  const git = (...a) => execFileSync('git', ['-C', apxRoot, ...a], { encoding: 'utf8' }).trim();
  version = `${git('rev-parse', '--abbrev-ref', 'HEAD')} ${git('describe', '--tags', '--always', '--dirty')}`;
} catch {
  /* not a git tree */
}
fs.writeFileSync(manifestFile, JSON.stringify({ source: version, files }, null, 2) + '\n');

console.log(log.join('\n'));
if (warn.length) console.log(`\nTo look at:\n  ${warn.join('\n  ')}`);
console.log(
  `\n${pages.length} page(s) of ${version || apxRoot}: ${changed} file(s) changed in src/content/${section}`,
);
