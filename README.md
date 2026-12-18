# APX documentation site

A static site ([Astro](https://astro.build), Markdown and MDX) with the technical documentation
of the APX autopilot, in the design of [www.uavos.com](https://www.uavos.com).

It is a replacement of [apx-docs](https://github.com/uavos/apx-docs) (the Jekyll site behind
docs.uavos.com) and keeps its structure:

| Section | Address | Source |
| --- | --- | --- |
| Ground Control | `/gcs/` | the `apx-gcs` repository, read in place |
| Integration | `/fw/` | `_docs/fw/` and `_data/` of this repository |
| Hardware | `/hw/` | `_docs/hw/` of this repository |
| Contacts | `/contacts/` | `_docs/contacts.md` |

`_docs/` and `_data/` have the layout of apx-docs, so the builds that used to write there
(`_docs/<section>/*.md`, `_data/<section>.yml`, `_data/meta/<section>/*.yml`) can write here.
The Ground Control section is not copied: the site reads the Markdown of `apx-gcs` directly.

## Run it

`apx-gcs` is expected next to this repository (`../apx-gcs`); another place is set by the
`APX_GCS_DIR` environment variable.

```bash
npm install
npm run dev       # http://localhost:4321/apx-gcs-docs-test/ , reloads when a Markdown file changes
npm run build     # the site in dist/ and the search index
npm run preview   # serves dist/, the search works here
```

Astro needs Node.js 22.23.4 or newer. A suitable Node.js comes as a development dependency
(the `node` package) and the `npm run` scripts use it, so an older system Node.js is fine.

## Where the pages come from

| Source | Page |
| --- | --- |
| `apx-gcs`: `docs/pages/<name>.md` | `/gcs/<name>/` (`index.md` is `/gcs/`) |
| `apx-gcs`: `src/**/<Dir>/README.md` with a front matter | `/gcs/<dir>/` |
| the same with `page: plugins` in the front matter | `/gcs/plugins/<dir>/` and the plugins index |
| `apx-gcs`: a `README.md` without a front matter | not published |
| `_docs/<section>/<name>.md` | `/<section>/<name>/` |
| `_docs/<name>.md` | `/<name>/` |

In every section `index.md` is the section home and `intro.md` is the paragraph of the section
on the home page; `_docs/about.md` is the text of the home page.

The title of a page is its first `# Heading` (or `title` of the front matter). Links between
the files, the Liquid tags the old sources use (`{{ site.time }}`, `{% include mandala.html %}`)
and `mermaid` blocks are handled when the site is built, the files stay as they are. See the
*Writing documentation* page of the site.

## What to edit

| File | What it is |
| --- | --- |
| `src/docs.config.mjs` | site title, links, the sections of the top menu, the Ground Control sidebar |
| `_data/fw.yml`, `_data/hw.yml` | sidebars of the Integration and Hardware sections |
| `_data/meta/fw/*.yml` | modules of the firmware: nodes, parameters, the Mandala tree |
| `src/lib/sources.mjs` | which files become pages and under which address |
| `src/lib/remark-docs.mjs` | link rewriting, Liquid tags, callouts |
| `src/lib/tree.mjs` | the parameters tree |
| `src/styles/uavos.css` | design tokens and base styles of www.uavos.com |
| `src/styles/docs.css` | additions for documentation: page layout, code, callouts, trees |
| `src/components/`, `src/pages/` | header, footer, sidebar and the page templates |

## Publishing

`.github/workflows/deploy.yml` builds the site on every push to `main` and publishes it to
GitHub Pages. The Ground Control sources are taken from `uavos/apx-gcs`, branch `main`; the
repository variables `GCS_REPO` and `GCS_REF` choose another repository or branch, and the
workflow can be started by hand for any branch.

While `noindex` is set in `src/docs.config.mjs` the pages ask search engines not to index them:
this is a test copy.

## Not carried over from apx-docs

- the subscription form (`/subscribe`, a third party mailing service) and Google Analytics;
- the icon font: the section icons are set in `src/docs.config.mjs`;
- `_docs/gcs/` and `_data/gcs.yml`: the Ground Control pages are read from `apx-gcs`.

The texts, drawings and data of `_docs/` and `_data/` are copied from apx-docs.
