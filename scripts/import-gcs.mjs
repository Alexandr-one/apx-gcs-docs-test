#!/usr/bin/env node
// Copies the Ground Control pages from an apx-gcs tree into _gcs/ of this site.
//
//   node scripts/import-gcs.mjs [apx-gcs directory] [label]
//
// The directory is ../apx-gcs by default; it may also be an export of a branch:
//   git -C ../apx-gcs archive main docs/pages src | tar -x -C /tmp/gcs-main
//   node scripts/import-gcs.mjs /tmp/gcs-main main
//
// What is taken, with its path kept (so the "Edit this page" links stay right):
//   docs/pages/*.md             the pages
//   src/**/*.md                 the READMEs next to the source code that have a front matter
//   the images these files show, when they lie next to them
// _gcs/docs and _gcs/src are replaced as a whole: a page deleted in apx-gcs goes away here.
// _gcs/SOURCE tells what was imported.

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const siteRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const from = path.resolve(process.argv[2] ?? path.join(siteRoot, '../apx-gcs'));
const to = path.join(siteRoot, '_gcs');

const SKIP_DIRS = new Set(['node_modules', '.git', 'build', 'build-release', '3rdparty']);
const IMAGE = /\.(png|jpe?g|gif|svg|webp)$/i;
const isMd = (name) => /\.mdx?$/.test(name);

if (!fs.existsSync(path.join(from, 'docs/pages')) || !fs.existsSync(path.join(from, 'src'))) {
  console.error(`${from} is not an apx-gcs tree: docs/pages and src are expected in it`);
  process.exit(1);
}

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.') || SKIP_DIRS.has(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (isMd(e.name)) out.push(p);
  }
  return out;
}

const hasFrontMatter = (file) => fs.readFileSync(file, 'utf8').trimStart().startsWith('---');

const pages = fs
  .readdirSync(path.join(from, 'docs/pages'))
  .filter(isMd)
  .map((n) => path.join(from, 'docs/pages', n));
const readmes = walk(path.join(from, 'src')).filter(hasFrontMatter);
const files = [...pages, ...readmes].sort();

// the images a page shows: ![alt](file) and <img src="file">, relative and present
const images = new Set();
for (const file of files) {
  const text = fs.readFileSync(file, 'utf8');
  const refs = [
    ...[...text.matchAll(/!\[[^\]]*\]\(([^)\s]+)[^)]*\)/g)].map((m) => m[1]),
    ...[...text.matchAll(/<img[^>]+src="([^"]+)"/g)].map((m) => m[1]),
  ];
  for (const ref of refs) {
    if (/^[a-z][a-z0-9+.-]*:|^\//i.test(ref) || !IMAGE.test(ref)) continue;
    const abs = path.resolve(path.dirname(file), decodeURIComponent(ref.split(/[?#]/)[0]));
    if (!path.relative(from, abs).startsWith('..') && fs.existsSync(abs)) images.add(abs);
  }
}

fs.rmSync(path.join(to, 'docs'), { recursive: true, force: true });
fs.rmSync(path.join(to, 'src'), { recursive: true, force: true });
for (const file of [...files, ...images]) {
  const dest = path.join(to, path.relative(from, file));
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(file, dest);
}

let label = process.argv[3] ?? '';
if (!label) {
  try {
    const git = (...args) => execFileSync('git', ['-C', from, ...args], { encoding: 'utf8' }).trim();
    label = `${git('rev-parse', '--abbrev-ref', 'HEAD')} ${git('describe', '--tags', '--always', '--dirty')}`;
  } catch {
    label = 'unknown';
  }
}
fs.writeFileSync(
  path.join(to, 'SOURCE'),
  `apx-gcs: ${label}\nimported: ${new Date().toISOString().slice(0, 10)}\n`,
);
console.log(
  `${pages.length} page(s), ${readmes.length} README(s), ${images.size} image(s) from ${from} (${label})`,
);
