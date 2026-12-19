// Site settings and the documentation map.
//
// The structure repeats the apx-docs site (docs.uavos.com): the sections of
// the top menu, a sidebar per section, pages at /<section>/<page>/.

export const site = {
  title: 'APX Autopilot',
  by: 'UAVOS',
  description:
    'APX Autopilot by UAVOS Inc. Technical documentation and hardware integration manual.',
  // Where the Ground Control Markdown is published, for the "Edit this page"
  // links and for links to source files.
  repo: 'https://github.com/uavos/apx-gcs',
  branch: 'main',
  releases: 'https://github.com/uavos/apx-gcs/releases/latest',
  // An absolute link (/subscribe) to a page this site does not have goes to
  // the old documentation site.
  legacy: 'https://docs.uavos.com',
  company: 'https://www.uavos.com',
  // The page the "Quickstart" button of the home page opens.
  quickstart: 'gcs/sim',
  // A test copy must not get into search engines. Set to false on the real site.
  noindex: true,
};

// Sections of the top menu, as `_data/sections.yml` of apx-docs.
//
//   name    folder of the section: pages are /<name>/<page>/, /<name>/ is its index.md
//   doc     the section is a single page (_docs/<doc>.md)
//   groups  sidebar of the section, in groups; `pages` are file names without .md
//   (no groups)  the sidebar is the `pages` list of _data/<name>.yml, written by
//                the build of the repository the section comes from
//
// Where the pages come from:
//   gcs      _gcs/ of this repository, a copy of the apx-gcs pages: docs/pages/*.md and the READMEs under src/
//            (a README with `page: plugins` is /gcs/plugins/<dir>/, `auto: 'plugins'`
//            lists them by their folder)
//   fw, hw   _docs/<name>/ of this repository
export const sections = [
  {
    name: 'gcs',
    title: 'Ground Control',
    icon: 'monitor',
    groups: [
      { title: 'Getting started', pages: ['install'] },
      { title: 'Simulation', pages: ['sim', 'sim-ex'] },
      { title: 'Data exchange', pages: ['nmea', 'altnav', 'httpservice', 'scriptcompiler'] },
      {
        title: 'Development',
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
      { title: 'Plugins', auto: 'plugins' },
      // a page that is not listed is still built and shows up under "More"
    ],
  },
  { name: 'fw', title: 'Integration', icon: 'sliders' },
  { name: 'hw', title: 'Hardware', icon: 'cpu' },
  { name: 'contacts', title: 'Contacts', doc: 'contacts' },
];

// apx-gcs files that must not become pages.
export const exclude = [];

// Page name for an apx-gcs file, when the default one is taken or unsuitable.
export const overrides = {
  'src/Plugins/README.md': 'user-plugins',
};
