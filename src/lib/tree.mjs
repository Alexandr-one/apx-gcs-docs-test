// HTML of a parameters tree from src/data/meta: the configuration parameters of
// a module and the Mandala variables. The same output as params_tree.html and
// mandala.html of apx-docs, as nested lists.

import { marked } from 'marked';

const esc = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const capitalize = (s) => {
  const t = String(s);
  return t.charAt(0).toUpperCase() + t.slice(1);
};

/**
 * @param items   `params` of a module or `content` of the Mandala
 * @param link    rewrites the links of the descriptions (they are Markdown)
 */
export function treeHtml(items, link = (url) => url, top = true) {
  const walkTokens = (t) => {
    if (t.type === 'link') t.href = link(t.href);
  };
  const descr = (text) =>
    text
      ? `<div class="tree__descr">${marked.parse(String(text).trim(), { walkTokens })}</div>`
      : '';
  if (!Array.isArray(items) || !items.length) return '';
  let html = top ? '<ul class="tree" role="list">' : '<ul role="list">';
  for (const item of items) {
    if (!item || item.name == null) continue;
    if (item.content) {
      // a group of parameters
      html +=
        `<li class="tree__group"><code class="tree__name">${esc(item.title ?? item.name)}</code>` +
        descr(item.descr) +
        treeHtml(item.content, link, false) +
        '</li>';
      continue;
    }
    const units = item.units != null ? [].concat(item.units).join(',') : null;
    html += `<li><code class="tree__name">${esc(item.name)}</code>`;
    if (item.title) html += ` ${esc(capitalize(item.title))}`;
    html += ' <span class="tree__type">';
    if (item.type) html += `<code>${esc(item.type)}</code>`;
    if (units) html += `<code>[${esc(units)}]</code>`;
    if (item.default != null && item.default !== '') html += `<code>${esc(item.default)}</code>`;
    html += '</span>' + descr(item.descr) + '</li>';
  }
  return html + '</ul>';
}
