// Site settings and the documentation map.
// The pages themselves live in the apx-gcs repository (see src/lib/sources.mjs).

export const site = {
  title: 'APX Ground Control',
  short: 'GCS Docs',
  description:
    'Documentation of the APX Ground Control software: installation, simulation, plugins and integration.',
  // Where the Markdown sources are published, for the "Edit this page" links
  // and for links to source files.
  repo: 'https://github.com/uavos/apx-gcs',
  branch: 'main',
  releases: 'https://github.com/uavos/apx-gcs/releases/latest',
  // Links that start with "/" (/hw, /fw, /contacts) point to sections of the
  // old documentation site that are not part of this repository.
  legacy: 'https://docs.uavos.com',
  company: 'https://www.uavos.com',
  // A test copy must not get into search engines. Set to false on the real site.
  noindex: true,
};

// Sidebar and header navigation. `pages` are page ids:
//   docs/pages/<name>.md        -> <name>   (index -> overview)
//   src/**/<Dir>/README.md      -> <dir>    (lower case)
//   README with `page: plugins` -> plugins/<dir>, collected by `auto: 'plugins'`
// A page that is not listed here still gets built and shows up under "More".
export const sections = [
  {
    title: 'Getting started',
    description: 'What the ground station is and how to install it.',
    pages: ['overview', 'install'],
  },
  {
    title: 'Simulation',
    description: 'Fly a simulated aircraft with X-Plane, no hardware needed.',
    pages: ['sim', 'sim-ex'],
  },
  {
    title: 'Integration',
    description: 'Exchange data with other systems: NMEA, HTTP, scripts.',
    pages: ['nmea', 'altnav', 'httpservice', 'scriptcompiler'],
  },
  {
    title: 'Development',
    description: 'Architecture of the application and how to extend it.',
    pages: [
      'architecture',
      'plugins',
      'user-plugins',
      'protocols',
      'mandala',
      'database',
      'api',
      'contributing',
    ],
  },
  {
    title: 'Plugins',
    description: 'Reference of the plugins that come with the application.',
    auto: 'plugins',
  },
  {
    title: 'About this site',
    menu: false, // sidebar only
    pages: ['writing-docs'],
  },
];

// Files that must not become pages.
export const exclude = ['docs/pages/intro.md'];

// Page id for a source file, when the default one is taken or unsuitable.
export const overrides = {
  'src/Plugins/README.md': 'user-plugins',
};
