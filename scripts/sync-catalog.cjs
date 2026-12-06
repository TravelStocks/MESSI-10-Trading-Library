const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'catalog.json'), 'utf8'));
const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const groups = new Map();
for (const item of catalog) {
  if (!/^(handbook|book)\//.test(item.url) || item.url.includes('..') || item.url.includes('\\')) throw new Error('Unexpected catalog path');
  if (!groups.has(item.category)) groups.set(item.category, []);
  groups.get(item.category).push(item);
}
const fallback = [...groups].map(([category, items]) => `<section class="cat-group"><h2>${escape(category)}</h2><ul class="entry-list">${items.map(item => `<li class="entry-item"><a class="entry-link" href="${escape(item.url)}">${escape(item.title)}</a><p class="entry-desc">${escape(item.description)}</p></li>`).join('')}</ul></section>`).join('');
const file = path.join(root, 'index.html');
let html = fs.readFileSync(file, 'utf8');
const embedded = /(<script id="catalog-data" type="application\/json">)[\s\S]*?(<\/script>)/;
const staticList = /<div id="catalog-static-fallback">[^\r\n]*<\/div>/;
if (!embedded.test(html) || !staticList.test(html)) throw new Error('Catalog slots missing');
html = html.replace(embedded, (_, start, end) => start + JSON.stringify(catalog).replace(/</g, '\\u003c') + end);
html = html.replace(staticList, () => `<div id="catalog-static-fallback">${fallback}</div>`);
fs.writeFileSync(file, html);
console.log(`Synchronized ${catalog.length} catalog entries and static fallback.`);
