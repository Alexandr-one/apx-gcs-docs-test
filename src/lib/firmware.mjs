// The latest release of the autopilot firmware, for the card of the Autopilot pages.
// It is asked from GitHub once per build; without the network the version of
// `firmware` in src/docs.config.mjs is shown. The page asks GitHub again in the
// browser, so a new release shows up before the next build too.

import { site } from '../docs.config.mjs';

let cached;

export function firmwareRelease() {
  cached ??= load();
  return cached;
}

async function load() {
  const { repo, version } = site.firmware;
  const fallback = {
    version,
    url: `https://github.com/${repo}/releases/latest`,
    download: `https://github.com/${repo}/releases/latest`,
  };
  try {
    const headers = { Accept: 'application/vnd.github+json' };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    const res = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
      headers,
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const r = await res.json();
    const v = String(r.tag_name ?? '').replace(/^release-/, '');
    if (!v) throw new Error('no tag');
    const zip = (r.assets ?? []).find((a) => a.name.endsWith('.zip'));
    return { version: v, url: r.html_url, download: zip?.browser_download_url ?? r.html_url };
  } catch (e) {
    console.warn(`[firmware] latest release of ${repo} is not known (${e.message}), showing ${version}`);
    return fallback;
  }
}
