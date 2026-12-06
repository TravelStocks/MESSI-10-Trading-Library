const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../book');

for (const filename of ['index.html', 'complete.html']) {
  test(`${filename}: chapter six separates position and execution without losing original material`, () => {
    const html = fs.readFileSync(path.join(root, filename), 'utf8');
    const chapter = html.slice(html.indexOf('id="ch06"'), html.indexOf('id="ch07"'));
    assert.match(chapter, /06 个股地位与交易准则/);
    assert.equal((chapter.match(/class="subsection chapter-part"/g) || []).length, 2);
    for (const id of ['ch06-position', 'ch06-trading']) {
      assert.match(html, new RegExp(`class="toc-chapter-sub" href="#${id}"`));
      assert.match(html, new RegExp(`class="contents-subsection"><a href="#${id}"`));
      assert.match(chapter, new RegExp(`id="${id}"`));
    }
    for (const id of ['ch06-classify', 'ch06-leader', 'ch06-daily']) assert.ok(chapter.includes(`id="${id}"`));
    for (const text of ['第一性', '领涨性', '主动性', '抗跌性', '价值性', '市场性', '唯一性',
      '核心量能节奏与共振', '预期差与超预期', '监管压力与连板高度限制',
      '赚钱效应最重要', '情绪周期次重要', '市场主导风格', '按顺序形成交易计划',
      '先定最大亏损，再分配仓位', '哪一天、哪个分时节点进场', '卖点与失效动作提前写清',
      '择日', '分时', '首波前3/4', '后1/4']) assert.ok(chapter.includes(text), text);
    assert.doesNotMatch(chapter, /<details/);
    assert.match(chapter, /当周单位净值高点回撤达到5%/);
    assert.match(chapter, /盘前明确定义的冰点转暖强信号/);
    assert.match(chapter, /其他更严风控优先/);
    assert.match(chapter, /月亏15%是谨慎警戒，不自动停止开仓/);
    assert.match(chapter, /模式侧重，不是仓位配额/);
    assert.match(chapter, /当日相对昨收涨幅达到5%/);
    assert.match(chapter, /三项同日成立，尾盘确认不提前/);
    assert.match(html, /href="book-chapter-six.css"/);
  });
}
