# APX documentation site

A static site ([Astro](https://astro.build), Markdown and MDX) with the technical documentation
of the APX autopilot, in the design of [www.uavos.com](https://www.uavos.com).

All the content is in `src/content`, one folder per section of the site:

| Section | Address | Folder |
| --- | --- | --- |
| Ground Control | `/gcs/` | `src/content/gcs/` |
| Autopilot | `/ap/` | `src/content/ap/` |
| Integration | `/fw/` | `src/content/fw/` |
| Contacts | `/contacts/` | `src/content/contacts.md` |

The site replaces [apx-docs](https://github.com/uavos/apx-docs) (the Jekyll site behind
docs.uavos.com) and keeps the addresses of its pages.

## Where the Ground Control pages come from

The pages of `src/content/gcs` are written in the `apx-gcs` repository, next to the code:
`docs/pages/*.md` and the `README.md` of every plugin. `npm run import` brings them here from
`../apx-gcs` as it is on the disk (`node scripts/import-gcs.mjs <directory>` for another place):
it copies the pages and the pictures of their `assets` folders and rewrites the links. So a
Ground Control page is edited in `apx-gcs`, not here; an import replaces what was changed here.
The product page `src/content/gcs/index.md` belongs to the site and is never replaced.
Look at `git diff` after an import, then commit it.

## Run it

```bash
npm install
npm run dev       # http://localhost:4321/ , reloads when a Markdown file changes
npm run build     # the site in dist/ and the search index
npm run preview   # serves dist/, the search works here
```

Astro needs Node.js 22.23.4 or newer. A suitable Node.js comes as a development dependency
(the `node` package) and the `npm run` scripts use it, so an older system Node.js is fine.

## Site studio

The site can be edited in [Site studio](https://github.com/uavos/site-studio): `studio.json`
names the folder a draft may change (`src/content`) and the kinds of drafts, `AGENTS.md`
holds the rules its agent follows. The studio installs the site with pnpm, so
`pnpm-lock.yaml` is kept next to `package-lock.json`: after a change of the dependencies
run `pnpm import` (it writes `pnpm-lock.yaml` from `package-lock.json`).

## Where the pages come from

| File | Page |
| --- | --- |
| `src/content/<section>/<name>.md` | `/<section>/<name>/` |
| `src/content/<section>/index.md` | `/<section>/`, the section home |
| `src/content/<section>/intro.md` | the paragraph of the section on the home page |
| `src/content/<section>/plugins/<name>.md` | `/<section>/plugins/<name>/` and the plugins index |
| `src/content/<section>/assets/*` | pictures and files of the section |
| `src/content/<name>.md` | `/<name>/` |
| `src/content/home.md` | the home page |
| `src/content/assets/*` | pictures of the top level pages |

The home page and the home of the Ground Control section are product pages: `landing` of their
front matter lists the blocks they are made of (`src/content.config.ts`, `src/components/Landing.astro`).

The title of a page is its first `# Heading` (or `title` of the front matter). A link to
another page is the relative path of its file. See the *Writing documentation* page of the site.

## What to edit

| File | What it is |
| --- | --- |
| `src/docs.config.mjs` | site title, links, the sections of the top menu, the Ground Control sidebar |
| `src/data/fw.yml`, `src/data/hw.yml` | sidebars the firmware build wrote for the old Integration and Hardware sections; not used now, the sidebars are in `src/docs.config.mjs` |
| `src/data/meta/fw/*.yml` | modules of the firmware: nodes, parameters, the Mandala tree |
| `src/lib/sources.mjs` | which files become pages and under which address |
| `src/lib/remark-docs.mjs` | link rewriting, Liquid tags, callouts |
| `src/lib/tree.mjs` | the parameters tree |
| `src/styles/uavos.css` | design tokens and base styles of www.uavos.com |
| `src/styles/docs.css` | additions for documentation: page layout, code, callouts, trees |
| `src/components/`, `src/pages/` | header, footer, sidebar and the page templates |

## Publishing

`.github/workflows/deploy.yml` builds the site on every push to `main` and publishes it to
GitHub Pages.

While `noindex` is set in `src/docs.config.mjs` the pages ask search engines not to index them:
this is a test copy.

`access` in the same file turns on the sign-in window. It is checked in the browser, because GitHub
Pages gives out only files: it stops casual visitors, but the text is still in the source of the pages.
On the real site set `noindex` to `false` and `access` to `null`.

## Not carried over from apx-docs

- the subscription form (`/subscribe`, a third party mailing service) and Google Analytics;
- the icon font: the section icons are set in `src/docs.config.mjs`.
