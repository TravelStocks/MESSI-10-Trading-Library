const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
for (const file of ['index.html', 'complete.html']) {
  test(`${file}: chapter six carries both handbook case conclusions with execution boundaries`, () => {
    const html = fs.readFileSync(path.join(__dirname, '../book', file), 'utf8');
    const position = html.slice(html.indexOf('id="ch06-position"'), html.indexOf('id="ch06-trading"'));
    const trading = html.slice(html.indexOf('id="ch06-trading"'), html.indexOf('id="ch07"'));
    assert.ok(position.includes('id="ch06-case-position"'));
    assert.ok(trading.includes('id="ch06-case-trading"'));
    for (const name of ['克来机电', '常山北明', '证通电子']) {
      assert.ok(position.includes(name), name);
      assert.ok(trading.includes(name), name);
    }
    for (const text of ['非龙头核心', '不是跟风', '合格']) assert.ok(position.includes(text), text);
    for (const text of ['建仓', '加仓', '退出', '早盘', '午后', '最高点', '800', '200', '5%', '切换']) assert.ok(trading.includes(text), text);
    assert.match(trading, /1,?085(?:\.00)?/);
    assert.match(trading, /两次独立|分别审核|独立决策/);
    for (const section of [position, trading]) {
      for (const slug of ['kelai-mainline-2026-11', 'leader-initiative-2026-12']) assert.ok(section.includes(`https://travelstocks.github.io/MESSI-10-Trading-Library/handbook/cases/${slug}/`));
    }
    assert.equal((html.match(/id="ch06-case-position"/g) || []).length, 1);
    assert.equal((html.match(/id="ch06-case-trading"/g) || []).length, 1);
  });
}
