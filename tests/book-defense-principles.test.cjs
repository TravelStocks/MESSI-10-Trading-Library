const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
for (const file of ['index.html', 'complete.html']) {
  test(`${file}: guiding maxims lead to two detailed defense principles in chapter twelve`, () => {
    const html = fs.readFileSync(path.join(__dirname, '../book', file), 'utf8');
    const chapter = html.slice(html.indexOf('id="ch12"'), html.indexOf('id="ch13"'));
    const guiding = html.slice(html.indexOf('id="guiding-principles"'), html.indexOf('id="frontmatter"'));
    for (const [id, title] of [['ch12-attack-defense', '攻彼顾我'], ['ch12-no-greed', '不得贪胜']]) {
      assert.ok(guiding.includes(`href="#${id}">${title}</a>`));
      assert.ok(chapter.includes(`id="${id}"`));
      assert.ok(html.includes(`class="toc-chapter-sub" href="#${id}"`));
    }
    for (const phrase of ['位置理论', '压力区', '监管异动区', '低吸方式小仓位加仓', '高位加速', '一定不能追高加仓', '最多持仓观望', '观望也不是死拿', '立新能源', '大业股份', '由盈利转为亏损', '不可承受的大亏', '不是市场100%确定', '上限不是任务']) assert.ok(chapter.includes(phrase), phrase);
    assert.match(chapter, /不新增仓位比例、止损幅度或胜率门槛/);
    assert.match(chapter, /未补造具体轮次、日期、金额或成交/);
    assert.match(chapter, /当周单位净值高点回撤≥5%/);
    assert.match(chapter, /月度警戒和账户\/退潮红牌动作不同/);
    assert.match(chapter, /核心低吸尚未分配独立侧重/);
  });
}
