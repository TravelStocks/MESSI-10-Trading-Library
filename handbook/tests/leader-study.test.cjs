const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const script = fs.readFileSync(path.join(root, 'assets/js/leader-study.js'), 'utf8');
test('weekly learning assessment preserves its dated evidence and is separate from the checklist', () => {
  const source = fs.readFileSync(path.join(root, 'assets/js/growth.js'), 'utf8');
  assert.equal((html.match(/href="#learning-progress"/g) || []).length, 2);
  assert.match(html, /<section id="learning-progress" aria-label="交易成长">/);
  for (const text of ['2026-12-07_2026-12-11', '第 2/4 段：绝望之谷后段', '向成长期过渡', '时间｜原定条件｜眼前信号｜卖或等的理由', '具体卖点仍待核实', '不代表账户收益或累计练习时长', '沿用上次研判']) {
    assert.ok(source.includes(text), text);
  }
  assert.doesNotMatch(source, /weekPct|localStorage|accountReturn/);
});
const study = html.match(/<section[^>]*id="leader-study"[^>]*>[\s\S]*?<\/section>/)?.[0] || '';
const original = ['philosophy','market','themes','tape','leader','relay','entries','methods','intuition','flow','operators','sizing','self','linkage','risk'];
const added = ['tape-chips-practice','scenario-2-3-days','market-big-picture','minimal-conditional-plan'];
const weekly1225 = ["risk-sizing-1225","invalidation-1225","reentry-1225","mode-purity-1225","mode-stats-1225"];
const values = [...study.matchAll(/<input\b[^>]*type="checkbox"[^>]*value="([^"]+)"/g)].map(match => match[1]);
const key = 'messi10:leader-faith:study:v1';

test('study checklist preserves the previous 19 IDs and leads with five priorities for December 21-25', () => {
  assert.deepEqual(values, [...weekly1225, ...original, ...added]);
  assert.match(study, /已完成 0 \/ 24/);
  assert.match(study, /15\s*项基础/);
  assert.match(study, /9\s*项训练/);
  assert.match(study, /本周重点训练/);
  assert.match(study, /start="16"/);
  assert.ok(study.includes('https://travelstocks.github.io/weekly-monthly-quarterly-yearly-trading-review/2026-11-23_2026-11-27/#style-plan'));
  for (const phrase of ['盘口与筹码','两至三个交易日','大局观','极简条件预案','主导风格','赚钱效应','失效与预算']) assert.ok(study.includes(phrase), phrase);
  assert.doesNotMatch(study, /《龙头信仰》\s*19/);
});

function mount(raw, unavailable = false) {
  const boxes = values.map(value => ({value, checked: false}));
  const output = {textContent: ''};
  const weekly = {textContent: ''};
  let onStorage;
  let onChange, stored = raw, writes = 0;
  const section = {
    querySelectorAll: () => boxes,
    querySelector: () => output,
    addEventListener: (event, callback) => { assert.equal(event, 'change'); onChange = callback; }
  };
  vm.runInNewContext(script, {
    document: {getElementById: id => id === 'leader-study' ? section : id === 'study-week-1225-progress' ? weekly : null},
    window: {addEventListener: (event, handler) => { assert.equal(event, 'storage'); onStorage = handler; }},
    localStorage: {
      getItem: name => { assert.equal(name, key); if (unavailable) throw new Error('storage unavailable'); return stored; },
      setItem: (name, value) => { assert.equal(name, key); if (unavailable) throw new Error('storage unavailable'); stored = value; writes++; }
    }
  });
  return {boxes, output, weekly, sync(data) { stored = data; onStorage({key}); }, change: () => onChange(), saved: () => stored, writes: () => writes};
}

test('old completed items survive new exercises and a reload', () => {
  const page = mount(JSON.stringify(['philosophy', 'tape', 'risk']));
  assert.equal(page.output.textContent, '已完成 3 / 24');
  assert.equal(page.writes(), 0);
  assert.ok(page.boxes.filter(box => added.includes(box.value)).every(box => !box.checked));
  page.boxes.find(box => box.value === added[0]).checked = true;
  page.change();
  assert.equal(page.output.textContent, '已完成 4 / 24');
  assert.deepEqual(JSON.parse(page.saved()), ['philosophy','tape','risk',added[0]]);
  assert.equal(mount(page.saved()).output.textContent, '已完成 4 / 24');
  page.boxes.find(box => box.value === 'tape').checked = false;
  page.change();
  assert.deepEqual(JSON.parse(page.saved()), ['philosophy','risk',added[0]]);
});

test('malformed or unavailable storage does not prevent the 24-item checklist working', () => {
  for (const raw of ['broken json', '{}', null]) assert.equal(mount(raw).output.textContent, '已完成 0 / 24');
  const page = mount(null, true);
  page.boxes[18].checked = true;
  assert.doesNotThrow(() => page.change());
  assert.equal(page.output.textContent, '已完成 1 / 24');
});

test('December 25 tasks keep stable links, priorities, and distinct risk and research exercises', () => {
  const list = study.match(/<ol class="study-focus"[^>]*aria-labelledby="leader-study-week-1225">([\s\S]*?)<\/ol>/)[1];
  assert.equal(new Set(values).size, 24);
  assert.deepEqual([...list.matchAll(/class="study-no">([^<]+)</g)].map(m => m[1]), ['P0','P0','P1','P1','P2']);
  assert.deepEqual([...list.matchAll(/<strong>([^<]+)<\/strong>/g)].map(m => m[1]), ["风险决定仓位","失效条件前置","退出与重新介入","提高模式纯度","建立统计优势"]);
  assert.equal((list.match(/<small>/g) || []).length, 10);
  assert.ok(study.includes('MESSI-10-Trading-System/#weekly-focus'));
  assert.match(study, /本周重点训练 · 12\/21–12\/25/);
  assert.equal((study.match(/<h3[^>]*>本周重点训练/g) || []).length, 1);
  for (const id of ['plan-checks', 'early-leader']) assert.ok(study.includes('2026-12-21_2026-12-25/#' + id));
  for (const phrase of ['十二问','整户','失效','海能达','09:45','首开','圣龙股份','条件单','分仓','二进三','三进四','弱','核心轮动','空仓']) assert.ok(list.includes(phrase), phrase);
});

test('weekly progress survives reload and synchronizes without erasing the other handbook’s IDs', () => {
  const prior = values.slice(5);
  const page = mount(JSON.stringify([...prior, 'other-handbook-only']));
  assert.equal(page.output.textContent, '已完成 19 / 24');
  assert.equal(page.weekly.textContent, '本周已完成 0 / 5');
  page.boxes[0].checked = true;
  page.change();
  const saved = JSON.parse(page.saved());
  assert.deepEqual(saved, [weekly1225[0], ...prior, 'other-handbook-only']);
  assert.equal(mount(page.saved()).weekly.textContent, '本周已完成 1 / 5');
  page.sync(JSON.stringify([...saved, weekly1225[4]]));
  assert.equal(page.weekly.textContent, '本周已完成 2 / 5');
  assert.equal(page.writes(), 1);
  page.boxes[0].checked = false;
  page.change();
  assert.deepEqual(JSON.parse(page.saved()), [weekly1225[4], ...prior, 'other-handbook-only']);
});

