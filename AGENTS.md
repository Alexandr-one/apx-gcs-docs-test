# APX documentation site — instructions for agents

The technical documentation of the APX autopilot and its Ground Control: a static Astro site
built from the Markdown kept in this repository. README.md says how it is run and built.

## Where things are

- `_gcs/` — the Ground Control section (`/gcs/`). A copy of the pages of the `apx-gcs`
  repository with their paths kept: `_gcs/docs/pages/<name>.md` is the page `/gcs/<name>/`
  (`index.md` is `/gcs/`, `intro.md` is the paragraph of the section on the home page);
  `_gcs/src/**/README.md` are the pages kept next to the source code, a README with
  `page: plugins` in its front matter is a plugin page, `/gcs/plugins/<folder name in lower case>/`.
- `_docs/fw/`, `_docs/hw/` — the Integration (`/fw/`) and Hardware (`/hw/`) sections,
  `_docs/<section>/<name>.md` is `/<section>/<name>/`; `_docs/about.md` is the text of the
  home page, `_docs/contacts.md` the contacts.
- `_docs/<section>/assets/`, `_docs/<section>/img/` — the drawings, PDF and pictures the
  pages of a section link to.
- `_data/` — sidebars of the sections and the tables written by the firmware build
  (parameters, nodes, the Mandala tree). Not text: a draft does not change it.
- `src/docs.config.mjs` — the title of the site, the top menu and the Ground Control sidebar.
  `src/` is the code of the site, not content.

## Editing content

- A page is a Markdown file. Its title is its first `# Heading`; the front matter is
  optional (`title`, `description`, `page`, `label`, `badge`, `order`), see
  `src/content.config.ts`.
- Link to another page by the relative path of its file (`[Simulation](sim.md)`): the site
  turns it into the address. A link to a source file or a folder of `apx-gcs` is written
  relative to the page too and becomes a link to the repository on GitHub.
- A picture lies next to the page that shows it and is referenced by a relative path.
- Notes are written as `> [!NOTE]`, `> [!TIP]`, `> [!IMPORTANT]`, `> [!WARNING]`,
  `> [!CAUTION]`; diagrams as a `mermaid` code block.
- Keep the Liquid tags the old pages use (`{{ site.time }}`, `{% include ... %}`) as they are.
- A new page of the Ground Control section appears in the sidebar under "More" until an
  admin lists it in `src/docs.config.mjs`.
- `_gcs/` is filled from `apx-gcs` by `scripts/import-gcs.mjs`. A page that describes how
  the program works must say what the program really does: when unsure, say so to the
  person instead of guessing.

## Rules for what the site says

- English only.
- Nothing is promised that the released Ground Control does not do. A feature of an
  unreleased branch is not described as available.
- No prices, no delivery terms, no customer names.
- UAVOS takes ™, never ®. The product names are "APX Autopilot" and "APX Ground Control"
  ("GCS" after the first reference).
- Parameter names, Mandala paths, menu names and file names are written exactly as the
  program shows them, in `code` style.

## Voice

Concise, technical, credible — engineering language, no hype. The reader is an operator or
an integrator who wants to know what the system can do and how to do it: say what a thing
is for first, then how it is used. Sentence case for headings. U.S. spelling. Units as the
program shows them.
