# APX Ground Control documentation site

A static site ([Astro](https://astro.build), Markdown and MDX) with the documentation of the
[APX Ground Control](https://github.com/uavos/apx-gcs) software, in the design of
[www.uavos.com](https://www.uavos.com).

The site has no pages of its own, apart from the home page: it reads the Markdown files of the
`apx-gcs` repository and adds the design. Nothing is copied into this repository.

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

| Source in `apx-gcs` | Page |
| --- | --- |
| `docs/pages/<name>.md` | `/<name>/` (`index.md` is `/overview/`) |
| `src/**/<Dir>/README.md` with a front matter | `/<dir>/` |
| the same with `page: plugins` in the front matter | `/plugins/<dir>/` and the plugins index |
| a `README.md` without a front matter | not published |
| `src/content/docs/*.md(x)` of this repository | `/<name>/`, pages about the site itself |

The title of a page is its first `# Heading` (or `title` of the front matter), `description`
of the front matter is printed under it. Links between the files are rewritten when the site
is built, see the *Writing documentation* page of the site.

## What to edit

| File | What it is |
| --- | --- |
| `src/docs.config.mjs` | site title, links, the sections of the menu and the order of the pages |
| `src/lib/sources.mjs` | which files become pages and under which address |
| `src/lib/remark-docs.mjs` | link rewriting, callouts |
| `src/styles/uavos.css` | design tokens and base styles of www.uavos.com |
| `src/styles/docs.css` | additions for documentation: page layout, code, callouts |
| `src/components/`, `src/pages/` | header, footer, sidebar and the page templates |

A page that is not listed in `src/docs.config.mjs` is still built and shows up in the *More*
section of the sidebar.

## Publishing

`.github/workflows/deploy.yml` builds the site on every push to `main` and publishes it to
GitHub Pages. The sources are taken from `uavos/apx-gcs`, branch `main`; the repository
variables `GCS_REPO` and `GCS_REF` choose another repository or branch, and the workflow can
be started by hand for any branch.

While `noindex` is set in `src/docs.config.mjs` the pages ask search engines not to index them:
this is a test copy.
