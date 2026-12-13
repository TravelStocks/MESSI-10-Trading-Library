const assert = require('node:assert/strict');

module.exports = function assertHandbookOrder(html) {
  const main = html.slice(html.indexOf('<main class="content" id="main-content">'));
  const intro = main.slice(0, main.indexOf('<section class="trading-discipline"'));
  const sections = [...intro.replace(/<!-- life-strategy-inline:start -->[\s\S]*?<!-- life-strategy-inline:end -->/, '')
    .matchAll(/<section\b[^>]*\bid="([^"]+)"/g)].map(match => match[1]);
  assert.match(main, /<section class="trading-discipline"/);
  assert.match(intro, /id="life-strategy-entry"[\s\S]*<!-- life-strategy-inline:start -->[\s\S]*<!-- life-strategy-inline:end -->\s*<section id="leader-essence"/);
  assert.deepEqual(sections, ['life-strategy-entry', 'leader-essence', 'mode-map', 'weekly-execution-essence', 'mainline-rhythm', 'leader-study', 'learning-progress']);
};
