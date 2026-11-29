const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');

test('catalog, embedded data and no-script entries share the four current modes', () => {
  const catalog = JSON.parse(read('catalog.json'));
  const html = read('index.html');
  assert.deepEqual(JSON.parse(html.match(/<script id="catalog-data" type="application\/json">([\s\S]*?)<\/script>/)[1]), catalog);
  const modes = catalog.filter(item => item.category === '龙头模式');
  assert.deepEqual(modes.map(item => Number(item.title.match(/(\d+)%/)[1])), [50, 30, 15, 5]);
  const fallback = html.slice(html.indexOf('<div id="catalog-static-fallback">'));
  for (const item of catalog) {
    assert.ok(fallback.includes(item.title), item.title);
    assert.ok(fallback.includes(item.description), item.title);
  }
});

test('current summaries use 50/30/15/5 and separate emphasis from account risk', () => {
  for (const file of ['handbook/index.html', 'handbook/framework-model/index.html', 'handbook/life-strategy/index.html', 'index.html']) {
    const html = read(file);
    const notes = [...html.matchAll(/<p[^>]*data-current-mode-allocation="2026-11-28"[^>]*>([\s\S]*?)<\/p>/g)].map(match => match[1]).join('\n');
    for (const percent of ['50%', '30%', '15%', '5%']) assert.ok(notes.includes(percent), file + percent);
    assert.match(notes, /45%/);
    assert.match(notes, /不是.*仓位|不等于.*仓位/);
    assert.doesNotMatch(html, /(?<![\d:])8\s*[：:∶]\s*2(?![\d:])|(?<![\d:])6\s*[：:∶]\s*3\s*[：:∶]\s*1(?![\d:])|侧重\s*80%|侧重\s*12%|侧重\s*6%|侧重\s*2%/);
  }
});

test('deep links explain current mode status without changing historical rules', () => {
  const html = read('handbook/index.html');
  for (const [id, name, percent] of [['strategy-5', '龙头二波', '30%'], ['strategy-9-model', '抱团龙', '15%'], ['strategy-7', '补涨三板龙', '5%']]) {
    const opening = html.slice(html.indexOf(`id="${id}"`), html.indexOf(`id="${id}"`) + 1400);
    assert.ok(opening.includes(`现行侧重：${name}${percent}`));
    assert.match(opening, /历史对照|历史分类/);
    assert.match(opening, /MESSI-10-Trading-System\/#mode-comparison/);
  }
  for (const text of ['首次收盘跌幅达到或超过5%', '至少减掉该持仓3/4', '相对昨收涨幅≥5%', '七至八成']) assert.ok(html.includes(text), text);
  const historical = read('handbook/docs/2026-11-22-signal-logic-notion.md');
  assert.match(historical, /历史/);
  assert.match(historical, /50%/);
  assert.match(historical, /80\/12\/6\/2/);
});
