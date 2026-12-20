const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');

test('catalog preserves four allocated modes and adds the unallocated core-dip branch', () => {
  const catalog = JSON.parse(read('catalog.json'));
  const html = read('index.html');
  assert.deepEqual(JSON.parse(html.match(/<script id="catalog-data" type="application\/json">([\s\S]*?)<\/script>/)[1]), catalog);
  const modes = catalog.filter(item => item.category === '龙头模式');
  assert.deepEqual(modes.filter(item => /\d+%/.test(item.title)).map(item => Number(item.title.match(/(\d+)%/)[1])), [50, 30, 15, 5]);
  assert.equal(modes.filter(item => item.url.endsWith('#core-dip-buying')).length, 1);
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

test('the execution summary separates current modes from historical tiers', () => {
  const html = read('handbook/index.html');
  const section = html.slice(html.indexOf('id="mode-focus-priority"'), html.indexOf('id="framework-entry"'));
  const body = section.match(/<tbody>([\s\S]*?)<\/tbody>/)[1];
  assert.equal((body.match(/<tr\b/g) || []).length, 6);
  const text = section.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ');
  for (const phrase of ['相对昨收', '尾盘确认', '七至八成', '五成', '单位净值', '当周累计亏损', '盘前', '冰点转暖']) assert.ok(text.includes(phrase), phrase);
  assert.match(text, /不是.*仓位/);
  assert.match(text, /更严/);
  assert.doesNotMatch(section, /weekly-mode-grid|weekly-budget|旧确认分档|唯一主模式|合计≤20%/);
  const archive = read('handbook/history/mode-budgets-2026-11-22.html');
  assert.match(archive, /<base href="\.\.\/index\.html">/);
  assert.match(archive, /可能唯一≤50% · 确认唯一≤100%/);
  assert.match(archive, /合计≤20%/);
  assert.match(archive, /监管反核 · 少做/);
  assert.match(archive, /不用于当前下单/);
});

test('every mode exposes separate day and intraday entry and exit conditions', () => {
  const html = read('handbook/index.html');
  const section = html.slice(html.indexOf('id="mode-focus-priority"'), html.indexOf('id="framework-entry"'));
  const body = section.match(/<tbody>([\s\S]*?)<\/tbody>/)[1];
  const rows = [...body.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/g)].map(m => m[1]);
  assert.equal(rows.length, 6);
  for (const row of rows) {
    for (const column of ['买点', '卖点']) {
      const cell = row.match(new RegExp(`<td[^>]*data-label="${column}"[^>]*>([\\s\\S]*?)<\\/td>`))?.[1];
      assert.ok(cell, column);
      assert.match(cell, /<dt\b[^>]*>\s*择日\s*<\/dt>/);
      assert.match(cell, /<dt\b[^>]*>\s*分时\s*<\/dt>/);
    }
    assert.match(row, /data-label="仓位"/);
  }
  const text = rows.map(row => row.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' '));
  for (const row of text) assert.match(row, /中等及以上天时/);
  assert.match(text[0], /竞价超预期.*主动点火.*板上大单确认/);
  assert.match(text[0], /断板转弱/);
  assert.match(text[1], /相对昨收涨幅\s*≥\s*5%/);
  assert.match(text[1], /同日/);
  assert.match(text[1], /首次收盘跌幅\s*≥\s*5%.*3\/4/);
  assert.match(text[1], /连续两[日天].*走弱/);
  assert.match(text[1], /低开超过\s*4%/);
  assert.match(text[2], /不套.*二波/);
  assert.doesNotMatch(text[2], /3\/4|收盘跌幅\s*≥\s*5%/);
  assert.match(text[3], /四板.*兑现/);
  assert.match(text[3], /总龙退出/);
  assert.match(text[3], /题材持续/);
  assert.match(text[3], /核验成交/);
  assert.match(text[4], /核心与龙头的高抛低吸.*后期只做龙头/);
  assert.match(text[4], /回流冲高转弱.*退潮不接回/);
  assert.match(text[4], /不追高/);
  assert.match(text[4], /未设独立/);
  assert.match(text[5], /首触十日线.*首触日与次日修复分开记/);
  assert.match(text[5], /不构成风控例外.*不预设龙头二波/);
});

test('the rebound branch distinguishes first touch, next-day repair and unconfirmed execution', () => {
  const guide = read('handbook/assets/js/mode-map.js');
  const mode = guide.split('id="first-ma10"')[1].split('</details>')[0];
  const samples = [...mode.matchAll(/<th scope="row">([^<]+)<\/th><td>([^<]+)<\/td><td>([^<]+)<\/td><td>([^<]+)<\/td><td>([^<]+)<\/td>/g)];
  assert.deepEqual(samples.map(m => m.slice(1,5)), [
    ['常山北明','12/14','22.70','23.125'], ['西安饮食','12/17','8.07','8.083'],
    ['西安饮食','12/18','8.88','8.545'], ['浙大网新','12/18','7.56','7.894']
  ]);
  for (const [, , , low, ma, label] of samples) {
    assert.equal(+low <= +ma, label.startsWith('首触'));
  }
  for (const phrase of ['前九个交易日','没有成交','缺逐笔','当天原定只退出','不预设龙头二波']) assert.ok(mode.includes(phrase), phrase);
  const target = 'handbook/strategy-6-rebound/index.html';
  assert.equal(JSON.parse(read('catalog.json')).filter(row => row.url === target + '#first-ma10').length, 1);
  assert.ok(read(target).includes('id="first-ma10"'));
});
