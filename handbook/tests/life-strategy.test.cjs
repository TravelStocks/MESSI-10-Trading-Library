const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const home = read('index.html');
const page = read('life-strategy/index.html');

test('strategy entry comes first and both home navigation variants reach it', () => {
  assert.match(home, /<main class="content" id="main-content">\s*<section id="life-strategy-entry"/);
  assert.equal((home.match(/class="toc-link" href="#life-strategy-entry"/g)||[]).length, 2);
  assert.ok(home.includes('./life-strategy/index.html#risk'));
  for (const id of ['overview', 'roadmap', 'admission']) {
    assert.ok(home.includes(`href="#life-strategy-${id}"`));
    assert.ok(home.includes(`id="life-strategy-${id}"`));
    assert.ok(page.includes(`id="${id}"`));
  }
});

test('all three full chapters are visible before the leader strategy, with one shared checklist', () => {
  const start = home.indexOf('<!-- life-strategy-inline:start -->');
  const end = home.indexOf('<!-- life-strategy-inline:end -->');
  const inline = home.slice(start, end);
  assert.ok(start > home.indexOf('id="life-strategy-entry"'));
  assert.ok(end < home.indexOf('id="leader-essence"'));
  assert.equal((inline.match(/<section\b/g)||[]).length, 3);
  assert.equal((inline.match(/<details\b/g)||[]).length, 0, 'all requested chapter content is expanded');
  assert.match(inline, /<div class="calc-details">/);
  for (const heading of ['一、战略总纲与设定参数', '二、从27岁到30岁的行动路线、反脆弱底盘与资金节点', '五、从验证仓到10万元的准入标准与七项核验清单']) assert.ok(inline.includes(heading));
  for (const text of ['2.1', '2.2', '2.3', '5.1', '5.2', '5.3', '500万元', '50万元', '300万元', '250万', '抽本', '四项准入指标', '满一个月', '盈利最多', '盘前预案', '近 12 周收益与回撤']) assert.ok(inline.includes(text), text);
  for (const html of [home, page]) {
    assert.match(html, /weekly-returns\.js/);
    assert.match(html, /id="weekly-rows"/);
    assert.doesNotMatch(html, /W01（待填）|2, 0, -4.5, 18/);
  }
  assert.equal((inline.match(/class="gate-item"/g)||[]).length, 7);
  assert.equal((home.match(/id="gate-pass-count"/g)||[]).length, 1);
  assert.equal((home.match(/src="\.\/life-strategy\/app.js/g)||[]).length, 1);
  const js = read('life-strategy/app.js');
  assert.match(js, /addEventListener\("storage"/);
  assert.match(js, /addEventListener\("pageshow"/);
  assert.ok(inline.includes('href="./life-strategy/source.html"'));
});

test('current home risk uses fixed weekly opening NAV and the bounded thaw exception', () => {
  assert.doesNotMatch(home, /周(?:内|单位净值|净值)?高点回撤|周初净值计入|当周最高单位净值|周亏按周初权益|以周初账户权益为基准|本周剩余时间停止新开仓/);
  const start = home.indexOf('class="preorder-gate"');
  const gate = home.slice(start, home.indexOf('</div>', start));
  for (const text of ['周一开盘前的单位净值为固定基准', '当周累计亏损达到5%', '盘前明确定义', '冰点转暖强信号', '一至两成', '更严规则优先']) assert.ok(gate.includes(text), text);
  assert.ok(home.includes('切换新开仓预算0'));
});

test('strategy has the complete risk and evidence layers, not just a summary', () => {
  for (const text of ['10万元', '5+5', '零杠杆', '500万元', '250万', '12周', '连乘积', '15%', '8%', '10%', '单笔交易', '自然月度', '扣除交易费用', '剔除出入金', '跨月连续追踪', '可成交', '模式外', '盈利最多', '满一个月', '创出新高', '非收益保证']) assert.ok(page.replace(/\s/g, '').includes(text), text);
  assert.equal((page.match(/class="gate-item" data-id=/g)||[]).length, 7);
  assert.equal((page.match(/class="gate-note-input"/g)||[]).length, 7);
  assert.ok(page.includes('./source.html'));
  const source = read('life-strategy/source.html');
  for (const text of ['2025.12', '2029.12', '557.94', '367.1', '73.44', '70.81', '1.0200']) assert.ok(source.includes(text), text);
});

test('all topic-page local anchors and image paths resolve', () => {
  const ids = [...page.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(ids.length, new Set(ids).size);
  for (const [, id] of page.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(id), id);
  for (const [, src] of page.matchAll(/<img[^>]*src="([^"]+)"/g)) assert.ok(fs.existsSync(path.resolve(root, 'life-strategy', src)), src);
});

test('monthly caution is separate from account and recession drawdown stops', () => {
  const monthly = page.match(/<tr>\s*<th>自然月度<\/th>[\s\S]*?<\/tr>/)?.[0];
  assert.ok(monthly);
  assert.match(monthly, /15%[\s\S]*谨慎警戒/);
  assert.match(monthly, /不自动停止开仓或归零预算/);
  assert.match(monthly, /10%[\s\S]*仓位上限强制折半/);
  assert.doesNotMatch(monthly, /红牌停手|本月新增预算0/);
  const account = page.match(/<tr>\s*<th>账户或退潮阶段[\s\S]*?<\/tr>/)?.[0];
  assert.ok(account);
  assert.match(account, /15%/);
  assert.match(account, /无条件清仓退出，暂停实盘至少 1~2 周/);
  for (const text of [home, page]) {
    assert.match(text, /data-monthly-risk-rule/);
    assert.match(text, /不自动停止开仓/);
    assert.match(text, /月度15%谨慎警戒/);
  }
  const source = read('life-strategy/source.html');
  assert.match(source, /data-monthly-risk-correction/);
  assert.match(source, /2026-11-29 本人更正/);
  assert.ok(source.indexOf('data-monthly-risk-correction') < source.indexOf('达到 15% 时直接执行红牌停手规则'));
  assert.match(source, /达到 15% 时直接执行红牌停手规则/);
});

test('all current handbook views unify weekly 5 percent cumulative loss and historical doc keeps correction notice', () => {
  const framework = read('framework-model/index.html');
  const obsoleteWeekly = /周(?:内|单位净值|净值)?高点回撤|周初净值计入|当周最高单位净值|周亏按周初权益|以周初权益为基准|以周初账户权益为基准|本周剩余时间停止新开仓|本周停止新开仓|周亏停开仓/;
  for (const [name, content] of [['handbook/index.html', home], ['handbook/life-strategy/index.html', page], ['handbook/framework-model/index.html', framework]]) {
    assert.doesNotMatch(content, obsoleteWeekly, name);
    assert.match(content, /周一开盘前的单位净值为固定基准/, name);
  }
  assert.match(page, /1 − 当前单位净值 ÷ 周初单位净值/);
  assert.match(read('life-strategy/source.html'), /data-weekly-risk-correction/);
  const weather = home.slice(home.indexOf('id="weather-budget-1120"'), home.indexOf('id="mode-budget-limits"'));
  for (const phrase of ['扣除交易费用、剔除出入金影响的单位净值', '周一开盘前的单位净值为固定基准', '当周累计亏损达到5%', '暂停本周常规试错与计划外新开仓', '盘前明确定义的冰点转暖强信号', '1–2成', '其他更严风控优先']) {
    assert.ok(weather.includes(phrase), phrase);
  }
  const doc = read('docs/2026-11-22-signal-logic-notion.md');
  assert.match(doc, /更正旁注（2026-11-29）/);
  assert.match(doc, /当周累计亏损达到5%/);
  assert.match(doc, /冰点转暖强信号/);
  assert.match(doc, /周一开盘前的单位净值为固定基准/);
  assert.ok(doc.indexOf('更正旁注（2026-11-29）') < doc.indexOf('周亏仍以周初权益为基准'));
  assert.match(doc, /周亏仍以周初权益为基准，达到5%后本周停止新开仓、预算为0/);
});
