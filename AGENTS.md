# APX documentation site — instructions for agents

The technical documentation of the APX autopilot and its Ground Control: a static Astro site
built from the Markdown kept in this repository. README.md says how it is run and built.

## Where things are

- `src/content/` — all the content, one folder per section of the site:
  `src/content/<section>/<name>.md` is the page `/<section>/<name>/`, `index.md` is the
  section home, `intro.md` is the paragraph of the section on the home page.
  The sections are `gcs` (Ground Control), `ap` (Autopilot) and `fw` (Integration).
- What goes where: **Autopilot** is the reference of the firmware, a page per module, flight mode
  or node: what it does and what its parameters mean. **Integration** is the manual: instructions
  in the order the work is done, which link to the reference and do not repeat it.
  The pages describe the modules of the firmware, not the hardware.
- `src/content/gcs/plugins/<name>.md` — the page of a Ground Control plugin,
  `/gcs/plugins/<name>/`; `group` of its front matter is the group it is listed in.
- `src/content/<section>/assets/` — the pictures, drawings and PDF of a section.
- `src/content/home.md` is the home page, `src/content/contacts.md` the contacts;
  `src/content/assets/` holds the pictures of the top level pages.
- `src/data/` — the old sidebars of the Integration and Hardware sections and the tables written by
  the firmware build (parameters, nodes, the Mandala tree). Not text: a draft does not change it.
- `src/docs.config.mjs` — the title of the site, the top menu and the Ground Control sidebar.
  The rest of `src/` is the code of the site, not content.

## Editing content

- A page is a Markdown file. Its title is its first `# Heading`; the front matter is
  optional (`title`, `description`, `badge`, `group`), see `src/content.config.ts`.
- Link to another page by the relative path of its file (`[Simulation](sim.md)`,
  `[the radio](../ap/com.md)`): the site turns it into the address. A link to the source
  code is a full link to the repository on GitHub. The code of the firmware is not open: the
  Autopilot and Integration pages do not name its source files.
- A picture goes to the `assets` folder of the section and is referenced by a relative path.
- Diagrams and labeled screenshots are SVG files with real text: a picture alone in its paragraph
  is put into the page inline, so its text can be translated. Their generators (screens-src) are
  not in this repository; edit the text of an SVG directly.
- Notes are written as `> [!NOTE]`, `> [!TIP]`, `> [!IMPORTANT]`, `> [!WARNING]`,
  `> [!CAUTION]`; diagrams as a `mermaid` code block.
- Keep the Liquid tags the old pages use (`{{ site.time }}`, `{% include ... %}`) as they are.
- A new page of the Ground Control section appears in the sidebar under "More" until an
  admin lists it in `src/docs.config.mjs`.
- A page that describes how the program works must say what the program really does: when
  unsure, say so to the person instead of guessing.
- The pages of `src/content/gcs` are copies: they are kept in the `apx-gcs` repository
  (`docs/gcs`, branch `docs-site`) and copied here by its workflow on every push there, which
  replaces what was changed here. A lasting change to one of them is made in `apx-gcs`.

## Product pages

The home page (`src/content/home.md`) and the Ground Control home (`src/content/gcs/index.md`)
are product pages for a buyer: after them the reader must know whether the product suits
them. Such a page is described by `landing` in the front matter: the hero (`eyebrow`,
`headline`, `lead`, `actions`, `image` or `shot`) and a list of `blocks`, shown in the
order they are written. `src/content.config.ts` lists the kinds of blocks and their fields:
`figures` (key numbers), `fit` (who it suits and who it does not), `tiles`, `features`
(capabilities, with screenshots), `cards`, `text` (the text of the file itself), `band`,
`specs`, `cta`. To add a block, copy one of the same kind and change its words.

- A link is written as in the text: the path of a Markdown file, `#id` or a full address.
- A picture is a path from the file (`assets/x.webp`). Pictures are WebP, not wider than 1600 px. A screenshot of Ground Control goes to
  `src/content/gcs/assets/screens/`; a `features` item whose screenshot is not there yet is
  shown without it.
- Every number and every claim of a product page must have a source: the company website,
  a press release or the documentation itself. The "look at other options" list stays honest.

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
