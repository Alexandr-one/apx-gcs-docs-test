// Astro integration: the files the pages of a section link to
// (src/content/<section>/assets/*, drawings in PDF and the like) are published at
// /<section>/assets/*, where the Jekyll site had them.
// The dev server serves them from src/content, the build copies them to dist.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { listAssets } from './sources.mjs';

const TYPES = {
  '.pdf': 'application/pdf',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.zip': 'application/zip',
  '.txt': 'text/plain; charset=utf-8',
};

export function sectionAssets() {
  let base = '/';
  return {
    name: 'docs-section-assets',
    hooks: {
      'astro:config:done': ({ config }) => {
        base = config.base.replace(/\/?$/, '/');
      },
      'astro:server:setup': ({ server }) => {
        server.middlewares.use((req, res, next) => {
          let url;
          try {
            url = decodeURIComponent((req.url ?? '').split(/[?#]/)[0]);
          } catch {
            return next();
          }
          const rel = url.startsWith(base) ? url.slice(base.length) : url.replace(/^\//, '');
          const asset = listAssets().find((a) => `${a.section}/${a.file}` === rel);
          if (!asset) return next();
          res.setHeader(
            'Content-Type',
            TYPES[path.extname(asset.abs).toLowerCase()] ?? 'application/octet-stream',
          );
          fs.createReadStream(asset.abs).pipe(res);
        });
      },
      'astro:build:done': ({ dir, logger }) => {
        const out = fileURLToPath(dir);
        const assets = listAssets();
        for (const a of assets) {
          const to = path.join(out, a.section, a.file);
          fs.mkdirSync(path.dirname(to), { recursive: true });
          fs.copyFileSync(a.abs, to);
        }
        logger.info(`${assets.length} section file(s) copied`);
      },
    },
  };
}
