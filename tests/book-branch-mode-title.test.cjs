const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

for (const file of ['index.html', 'complete.html']) {
  test(`${file}: chapter eleven uses the branch-mode title throughout`, () => {
    const html = fs.readFileSync(path.join(__dirname, '../book', file), 'utf8');
    const title = '\u652f\u7ebf\u6a21\u5f0f\uff1a\u8865\u6da8\u4e09\u677f\u9f99';
    const section = html.match(/<section\b[^>]*\bid="ch11"[^>]*>/)?.[0];
    assert.ok(section?.includes(`data-title="${title}"`));
    assert.ok(html.includes(`<h2>11 ${title}</h2>`));
    const links = [...html.matchAll(/<a\b[^>]*href="#ch11"[^>]*>([\s\S]*?)<\/a>/g)];
    assert.equal(links.filter(([, label]) => label === `11 ${title}`).length, 2,
      'Both navigation and contents use the chapter title');
    assert.ok(html.includes('id="ch11-catchup"'));
    assert.ok(html.includes('id="ch11-history"'));
  });
}
