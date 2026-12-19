# APX documentation site — instructions for agents

The technical documentation of the APX autopilot and its Ground Control: a static Astro site
built from the Markdown kept in this repository. README.md says how it is run and built.

## Where things are

- `src/content/` — all the content, one folder per section of the site:
  `src/content/<section>/<name>.md` is the page `/<section>/<name>/`, `index.md` is the
  section home, `intro.md` is the paragraph of the section on the home page.
  The sections are `gcs` (Ground Control), `fw` (Integration) and `hw` (Hardware).
- `src/content/gcs/plugins/<name>.md` — the page of a Ground Control plugin,
  `/gcs/plugins/<name>/`; `group` of its front matter is the group it is listed in.
- `src/content/<section>/assets/` — the pictures, drawings and PDF of a section.
- `src/content/about.md` is the text of the home page, `src/content/contacts.md` the contacts.
- `src/data/` — sidebars of the Integration and Hardware sections and the tables written by
  the firmware build (parameters, nodes, the Mandala tree). Not text: a draft does not change it.
- `src/docs.config.mjs` — the title of the site, the top menu and the Ground Control sidebar.
  The rest of `src/` is the code of the site, not content.

## Editing content

- A page is a Markdown file. Its title is its first `# Heading`; the front matter is
  optional (`title`, `description`, `badge`, `group`), see `src/content.config.ts`.
- Link to another page by the relative path of its file (`[Simulation](sim.md)`,
  `[the radio](../hw/com.md)`): the site turns it into the address. A link to the source
  code is a full link to the repository on GitHub.
- A picture goes to the `assets` folder of the section and is referenced by a relative path.
- Notes are written as `> [!NOTE]`, `> [!TIP]`, `> [!IMPORTANT]`, `> [!WARNING]`,
  `> [!CAUTION]`; diagrams as a `mermaid` code block.
- Keep the Liquid tags the old pages use (`{{ site.time }}`, `{% include ... %}`) as they are.
- A new page of the Ground Control section appears in the sidebar under "More" until an
  admin lists it in `src/docs.config.mjs`.
- A page that describes how the program works must say what the program really does: when
  unsure, say so to the person instead of guessing.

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
