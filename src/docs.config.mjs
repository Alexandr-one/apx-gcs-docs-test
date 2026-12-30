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
  // The autopilot firmware: the card of the Autopilot pages shows its latest release,
  // asked from GitHub; `version` is shown when GitHub does not answer.
  firmware: { repo: 'uavos/apx-ap', version: '11.2.23' },
  // An absolute link (/subscribe) to a page this site does not have goes to
  // the old documentation site.
  legacy: 'https://docs.uavos.com',
  company: 'https://www.uavos.com',
  // A test copy must not get into search engines. Set to false on the real site.
  noindex: true,
  // The sign-in window of a test copy: SHA-256 of `login:password`, made by
  //   printf 'login:password' | sha256sum
  // Set to null on the real site: no window then.
  access: '2176e16a27e3dbb1faba44ba279b4021041842ffd4e85784558abe77f2c4a7fb',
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
        pages: ['install', 'whatsnew-11-2-33'],
        subgroups: [
          {
            title: 'Releases',
            // the versions before the latest one, the newest first
            pages: [
              'release-11-2-32',
              'release-11-2-31',
              'release-11-2-30',
              'release-11-2-29',
              'release-11-2-28',
              'release-11-2-27',
              'release-11-2-26',
            ],
          },
        ],
      },
      {
        title: 'Main window',
        pages: ['efis', 'control', 'datalink', 'numbers', 'warnings'],
        subgroups: [
          {
            title: 'Preferences',
            pages: [
              'preferences',
              'preferences-language',
              'preferences-graphics',
              'preferences-plugins',
            ],
          },
        ],
      },
      { title: 'Plugins', auto: 'plugins' },
      { title: 'Simulation', pages: ['sim', 'sim-ex'] },
      { title: 'Data exchange', pages: ['data-exchange', 'httpservice', 'scriptcompiler', 'altnav', 'nmea'] },
      {
        title: 'Development',
        pages: ['development', 'plugins', 'architecture', 'contributing'],
      },
      // a page that is not listed is still built and shows up under "More"
    ],
  },
  {
    name: 'ap',
    title: 'Autopilot',
    icon: 'cpu',
    groups: [
      {
        title: 'Shiva: flight control',
        pages: ['shiva'],
        subgroups: [
          {
            title: 'Flight modes',
            pages: ['emg', 'rpv', 'uav', 'wpt', 'stby', 'taxi', 'takeoff', 'landing'],
          },
          {
            title: 'Regulators',
            pages: ['reg', 'reg-tilt', 'reg-yaw', 'reg-hdg', 'reg-tecs', 'reg-eng', 'reg-taxi', 'reg-wing', 'reg-hover'],
          },
          {
            title: 'Mission and safety',
            pages: ['mission', 'geofence', 'safety', 'perf', 'guide', 'cam', 'estimators', 'init'],
          },
        ],
      },
      {
        title: 'Modules',
        pages: ['ins', 'sensors', 'controls', 'ats', 'swarm', 'script', 'identity', 'telemetry', 'vcp', 'protocols', 'shell'],
      },
      {
        // the pages of the old Integration section that have no newer page
        title: 'Data and core',
        pages: ['mandala', 'mdb', 'mod'],
      },
      {
        title: 'Nodes',
        pages: ['nodes', 'boards', 'nav', 'gps', 'cas', 'com', 'ifc', 'servo', 'ghanta', 'sim'],
      },
    ],
  },
  {
    // the integration manual: instructions, in the order the work is done; the reference
    // is in the two sections above
    name: 'fw',
    title: 'Integration',
    icon: 'sliders',
    groups: [
      { title: 'Before you start', pages: ['plan', 'connect'] },
      { title: 'On the vehicle', pages: ['sensors', 'outputs', 'link'] },
      { title: 'Before the flight', pages: ['airframe', 'bench', 'flights'] },
    ],
  },
  { name: 'contacts', title: 'Contacts', doc: 'contacts' },
];
