// Navigation built from the documentation map (docs.config.mjs), the page
// lists of src/data/<section>.yml and the pages found in the sources.
import { sections, site } from '../docs.config.mjs';
import { getPages, sectionPages } from './sources.mjs';

export interface NavItem {
  id: string;
  title: string;
  href: string;
  badge?: string | null;
  /** `order` of the front matter: plugin pages with it go first */
  order?: number;
  /** a link to a page of another group: that group stays the home of the page */
  alias?: boolean;
}
export interface NavGroup {
  title: string;
  /** page the title of the group links to, if not its first page */
  href?: string;
  items: NavItem[];
  subgroups: { title: string; items: NavItem[] }[];
}
export interface NavSection {
  name: string;
  title: string;
  icon?: string;
  href: string;
  /** the section is one page, without a sidebar */
  single: boolean;
  /** index.md of the section */
  home: NavItem | null;
  items: NavItem[];
  groups: NavGroup[];
}

const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

/** Site URL of a page id or of a path inside the site ('' is the home page). */
export const href = (id = '') => (id ? `${base}${id.replace(/^\/|\/$/g, '')}/` : base);
/** Site URL of a file (no trailing slash). */
export const fileHref = (p: string) => `${base}${p.replace(/^\//, '')}`;

/** Index of the Ground Control plugins, src/pages/gcs/plugin-reference.astro */
export const PLUGIN_INDEX = 'gcs/plugin-reference';

const words = (s: string) => s.replace(/([a-z])([A-Z])/g, (_, a, b) => `${a} ${b.toLowerCase()}`);
const byTitle = (a: NavItem, b: NavItem) =>
  (a.order ?? 100) - (b.order ?? 100) || a.title.localeCompare(b.title);

export function getNav(): NavSection[] {
  const pages = getPages() as any[];
  const item = (e: any): NavItem => ({ id: e.id, title: e.title, href: href(e.id), badge: e.badge, order: e.fm.order });

  return (sections as any[]).map((s) => {
    const sec: NavSection = {
      name: s.name,
      title: s.title,
      icon: s.icon,
      href: href(s.doc ?? s.name),
      single: !!s.doc,
      home: null,
      items: [],
      groups: [],
    };
    if (s.doc) return sec;

    const own = pages.filter((p) => p.section === s.name);
    const find = (label: string) => own.find((p) => p.label === label && !p.plugin);
    const home = own.find((p) => p.id === s.name);
    if (home) sec.home = item(home);
    const used = new Set<string>(home ? [home.id] : []);

    if (s.groups) {
      for (const g of s.groups) {
        const group: NavGroup = { title: g.title, items: [], subgroups: [] };
        if (g.auto === 'plugins') {
          const map = new Map<string, NavItem[]>();
          for (const e of own.filter((p) => p.plugin)) {
            used.add(e.id);
            if (!map.has(e.group)) map.set(e.group, []);
            map.get(e.group)!.push(item(e));
          }
          group.subgroups = [...map.entries()]
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([title, items]) => ({ title: words(title), items: items.sort(byTitle) }));
          group.href = href(PLUGIN_INDEX);
        } else {
          const list = (labels: (string | { link: string; title: string })[] = []) => {
            const items: NavItem[] = [];
            for (const label of labels) {
              if (typeof label !== 'string') {
                const to = own.find((p) => p.id === `${s.name}/${label.link}`);
                if (to) items.push({ ...item(to), title: label.title, alias: true });
                continue;
              }
              const e = find(label);
              if (!e) continue; // listed, but the file is not there (yet)
              used.add(e.id);
              items.push(item(e));
            }
            return items;
          };
          group.items = list(g.pages);
          group.subgroups = (g.subgroups ?? [])
            .map((sg: any) => ({ title: sg.title, items: list(sg.pages) }))
            .filter((sg: any) => sg.items.length);
        }
        if (group.items.length || group.subgroups.length) sec.groups.push(group);
      }
      const rest = own.filter((p) => !used.has(p.id));
      if (rest.length) sec.groups.push({ title: 'More', items: rest.map(item), subgroups: [] });
    } else {
      // the order the build of the section's repository wrote
      for (const label of sectionPages(s.name) ?? []) {
        const e = find(String(label));
        if (e && !used.has(e.id)) {
          used.add(e.id);
          sec.items.push(item(e));
        }
      }
    }
    return sec;
  });
}

/** Pages of a section in reading order. */
export const flat = (s: NavSection): NavItem[] => [
  ...(s.home ? [s.home] : []),
  ...s.items,
  ...s.groups.flatMap((g) => [...g.items, ...g.subgroups.flatMap((sg) => sg.items)]),
].filter((i) => !i.alias);

/** The section a page id belongs to. */
export function sectionOf(id: string | undefined, nav = getNav()) {
  if (!id) return undefined;
  return nav.find((s) =>
    s.single ? s.href === href(id) : id === s.name || id.startsWith(`${s.name}/`),
  );
}

/** The group of a section a page is in. */
export const groupOf = (s: NavSection | undefined, id: string) =>
  s?.groups.find(
    (g) =>
      g.items.some((i) => i.id === id && !i.alias) ||
      g.subgroups.some((sg) => sg.items.some((i) => i.id === id && !i.alias)) ||
      (id === PLUGIN_INDEX && g.href === href(PLUGIN_INDEX)),
  );

export { site };
