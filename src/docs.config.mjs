// Site settings and the documentation map.
//
// The sections of the top menu, a sidebar per section, pages at
// /<section>/<page>/. The pages themselves are the Markdown files of src/content.

export const site = {
  title: 'APX Autopilot',
  by: 'UAVOS',
  description:
    'APX Autopilot by UAVOS Inc. Technical documentation and hardware integration manual.',
  // The source code of Ground Control: the links of the footer.
  repo: 'https://github.com/uavos/apx-gcs',
  branch: 'main',
  // The latest release: the strip above the header. `notes` is the id of the page about it.
  release: { version: '11.2.33', notes: 'gcs/whatsnew-11-2-33' },
  releases: 'https://github.com/uavos/apx-gcs/releases/latest',
  // An absolute link (/subscribe) to a page this site does not have goes to
  // the old documentation site.
  legacy: 'https://docs.uavos.com',
  company: 'https://www.uavos.com',
  // A test copy must not get into search engines. Set to false on the real site.
  noindex: true,
};

// Sections of the top menu.
//
//   name    folder of the section in src/content: its pages are /<name>/<page>/,
//           index.md of the folder is /<name>/
//   doc     the section is a single page (src/content/<doc>.md)
//   groups  sidebar of the section, in groups; `pages` are file names without .md;
//           `subgroups` are folded lists inside the group, with `title` and `pages`;
//           `auto: 'plugins'` lists the pages of the plugins folder of the section
//           by `group` of their front matter
//   (no groups)  the sidebar is the `pages` list of src/data/<name>.yml
export const sections = [
  {
    name: 'gcs',
    title: 'Ground Control',
    icon: 'monitor',
    groups: [
      {
        title: 'Getting started',
        pages: [
          'install',
          // a page for every version, the newest first
          'whatsnew-11-2-33',
          'whatsnew-11-2-32',
          'whatsnew-11-2-31',
          'whatsnew-11-2-30',
          'whatsnew-11-2-29',
          'whatsnew-11-2-28',
          'whatsnew-11-2-27',
          'whatsnew-11-2-26',
        ],
      },
      {
        title: 'Main window',
        pages: ['efis', 'datalink', 'numbers', 'warnings'],
        subgroups: [
          {
            title: 'Preferences',
            // { link } leads to a page that lives in another group
            pages: [
              'preferences',
              'preferences-language',
              { link: 'plugins/joystick', title: 'Joystick' },
              { link: 'plugins/shortcuts', title: 'Shortcuts' },
              { link: 'plugins/sounds', title: 'Sounds' },
              'preferences-graphics',
              'preferences-plugins',
              { link: 'plugins/appupdate', title: 'Updates' },
            ],
          },
        ],
      },
      { title: 'Plugins', auto: 'plugins' },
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
      // a page that is not listed is still built and shows up under "More"
    ],
  },
  { name: 'fw', title: 'Integration', icon: 'sliders' },
  { name: 'hw', title: 'Hardware', icon: 'cpu' },
  { name: 'contacts', title: 'Contacts', doc: 'contacts' },
];
