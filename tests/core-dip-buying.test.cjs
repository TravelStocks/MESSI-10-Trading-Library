const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');

test('the current handbook gives core dip buying its own scope without inventing an allocation', () => {
  const html = read('handbook/index.html');
  const section = html.slice(html.indexOf('id="core-dip-buying"'), html.indexOf('<!-- weekly-execution-essence:start -->'));
  const title = '主线二之三：核心与龙头的高抛低吸，越后期越只做龙头';
  assert.ok(section.includes(title));
  for (const phrase of ['首次放量开板', '回封失败不接', '高抛', '卖出与接回分开判断', '停止接回']) assert.ok(section.includes(phrase), phrase);
  for (const phrase of ['主线二之三', '大级别题材', '低吸', '不追高', '不在板上追求确认', '择日', '分时', '仓位', '未设独立', '更严']) {
    assert.ok(section.includes(phrase), phrase);
  }
  assert.doesNotMatch(section, /仅作研究|只能观察|必须.*平台突破/);
  const catalog = JSON.parse(read('catalog.json'));
  assert.equal(catalog.filter(item => item.url.endsWith('#core-dip-buying')).length, 1);
  assert.equal(catalog.find(item => item.url.endsWith('#core-dip-buying')).title, title);
  assert.match(read('handbook/docs/2026-12-06-core-dip-buying.md'), /2026-12-06/);
});

for (const filename of ['index.html', 'complete.html']) {
  test(`${filename}: chapter six and the execution chapter agree on the new branch`, () => {
    const html = read('book/' + filename);
    const chapter6 = html.slice(html.indexOf('id="ch06"'), html.indexOf('id="ch07"'));
    assert.match(chapter6, /大级别题材不只做龙头/);
    assert.match(chapter6, /不倒推12月3日证通电子/);
    const branch = html.slice(html.indexOf('id="ch10-core-dip"'), html.indexOf('id="ch11"'));
    for (const phrase of ['主线二之三', '大级别题材', '买点 · 择日', '买点 · 分时', '卖点 · 择日', '卖点 · 分时', '右侧不等于打板', '不套用主升龙头板上大单确认', '尚未设独立侧重或固定仓位', 'T+1']) assert.ok(branch.includes(phrase), phrase);
    assert.match(html, /class="toc-chapter-sub" href="#ch10-core-dip"/);
    assert.match(html, /原四项模式侧重/);
    assert.match(html, /新增核心低吸/);
  });
}
