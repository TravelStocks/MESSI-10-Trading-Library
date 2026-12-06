const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const folder = path.join(root, 'handbook/cases/kelai-mainline-2026-11');
const read = file => fs.readFileSync(path.join(folder, file), 'utf8');
const data = JSON.parse(read('data/kelai-case-2026-12-06.json'));
const standard = JSON.parse(read('data/case-standard.json'));

test('six actual fills close 400 shares and 1085 net without duplicating weekly totals', () => {
  assert.equal(data.fills.length, 6);
  let shares = 0, cash = 0;
  for (const fill of data.fills) {
    assert.equal(Math.round(fill.qty * fill.price * 100), Math.round(fill.amount * 100));
    shares += fill.side === '买入' ? fill.qty : -fill.qty;
    cash += Math.round(fill.net * 100);
    assert.equal(shares, fill.sharesAfter);
    assert.equal(cash, Math.round(fill.cumulativeNet * 100));
  }
  assert.equal(shares, 0);
  assert.equal(cash, 108500);
  assert.equal(data.buyCost, 8546.08);
  assert.equal(data.sellProceeds, 9631.08);
  assert.deepEqual(data.fills.slice(1, 4).map(f => f.time), ['09:30:21', '09:36:30', '13:02:48']);
});

test('original chart retains 336 candles and six execution markers', () => {
  const svg = read('data/kelai-case-2026-12-06.svg');
  assert.equal((svg.match(/class="case-candle"/g) || []).length, 336);
  assert.equal((svg.match(/class="case-trade"/g) || []).length, 6);
  assert.equal(data.daily.length, 7);
  assert.equal(data.highAfterSale.price, 24.58);
  assert.equal(data.highAfterSale.barEndTime, '2026-11-30 14:45:00');
});

test('standard is a user-approved training case with four conditional stages', () => {
  assert.equal(standard.title, '克来机电：主线行情下的龙头买卖标准案例');
  assert.equal(standard.process.length, 4);
  assert.equal(standard.pending.length, 4);
  assert.match(standard.riskBoundary, /不放宽/);
  assert.match(standard.process[2].boundary, /前两笔是早盘/);
  assert.match(standard.process[3].boundary, /不是最高点卖出/);
});

test('case page exposes complete evidence, original chart and clear boundaries', () => {
  const html = read('index.html');
  assert.ok(html.includes(standard.title));
  for (const item of standard.process) assert.ok(html.includes(item.title), item.title);
  for (const fill of data.fills) assert.ok(html.includes(fill.time), fill.time);
  for (const day of data.daily) assert.ok(html.includes(day.date), day.date);
  for (const text of ['1,085.00', '8,546.08', '9,631.08', '24.58', '14:45', '5%', '待核']) assert.ok(html.includes(text), text);
  assert.match(html, /data\/kelai-case-2026-12-06\.svg/);
  assert.doesNotMatch(html, /fetch\(/);
  assert.doesNotMatch(html, /letter-spacing:\s*-/);
  assert.doesNotMatch(html, /overflow-x:\s*(?:clip|hidden)/);
  assert.match(html, /\.fact-cell dd\.is-profit/);
  assert.match(html, /\.fact-cell dd\.is-loss/);
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
  assert.equal(new Set(ids).size, ids.length);
  for (const [, url] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|#|mailto:)/.test(url)) continue;
    assert.ok(fs.existsSync(path.resolve(folder, url.split('#')[0])), url);
  }
});

test('catalog and embedded no-script listing expose the same standard case', () => {
  const catalog = JSON.parse(fs.readFileSync(path.join(root, 'catalog.json'), 'utf8'));
  assert.equal(catalog.filter(item => item.url === 'handbook/cases/kelai-mainline-2026-11/index.html').length, 1);
  const index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.ok(index.includes(standard.title));
  const embedded = JSON.parse(index.match(/<script id="catalog-data" type="application\/json">([\s\S]*?)<\/script>/)[1]);
  assert.deepEqual(embedded, catalog);
});
