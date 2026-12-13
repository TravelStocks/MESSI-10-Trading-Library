const test = require('node:test');
const assert = require('node:assert/strict');
const { load, byMonday } = require('../life-strategy/weekly-returns.js');

const week = (i, weekPct = 0) => {
  const date = offset => new Date(Date.UTC(2026, 4, 18 + 7 * i + offset)).toISOString().slice(0, 10);
  return { href: '../' + date(0) + '_' + date(4) + '/', weekPct };
};
const read = (weeks, extra) => async url => {
  if (url.endsWith('overview-data.json')) return { weeks };
  if (!extra) throw Error('Missing daily detail');
  return extra;
};

test('growth includes April, keeps May 8 separate and compounds only the complete May week', async () => {
  const weeks = [
    { href: '../2026-04-20_2026-04-24/', weekPct: 0 },
    { href: '../2026-05-08_2026-05-16/', weekPct: 50 },
    { href: '../2026-05-15_2026-05-22/', label: '05.18-05.22', weekPct: 3 }
  ];
  const days = [8, 11, 12, 13, 14, 15].map((day, i) => ({
    date: '2026-05-' + String(day).padStart(2, '0'),
    income: { kind: 'recorded', source: '2026-05-08_2026-05-16/index.html#daily', rate: [-2, 10, -10, 0, 0, 0][i] }
  }));
  const get = () => byMonday({ weeks }, '2026-04-20', read(weeks, { days }));
  const result = await get();
  assert.equal(result.get('2026-04-20').rate, 0);
  assert.ok(!result.has('2026-04-27'));
  assert.equal(result.get('2026-05-04').rate, null);
  assert.equal(result.get('2026-05-04').dayRate, -2);
  assert.equal(result.get('2026-05-11').rate.toFixed(2), '-1.00');
  assert.equal(result.get('2026-05-18').rate, 3);
  days[2].income.kind = 'estimated';
  assert.equal((await get()).get('2026-05-11').rate, null);
  days.pop();
  assert.equal((await get()).get('2026-05-11').rate, null);
  assert.equal((await load(read(weeks))).length, 1);
});

test('a new report rolls off the oldest week without resetting the NAV peak', async () => {
  const weeks = Array.from({ length: 12 }, (_, i) => week(i));
  weeks[0].weekPct = 10;
  weeks[1].weekPct = -10;
  const first = await load(read(weeks));
  assert.equal(first.at(-1).mean, 0);
  assert.equal(first.at(-1).compound.toFixed(2), '-1.00');
  weeks.push(week(12, 5));
  const next = await load(read(weeks.reverse()));
  assert.equal(next.length, 12);
  assert.equal(next[0].start, '2026-05-25');
  assert.equal(next.at(-1).mean, -5 / 12);
  assert.equal(next.at(-1).compound.toFixed(2), '-5.50');
  assert.equal(next.at(-1).nav.toFixed(4), '1.0395');
  assert.equal(next.at(-1).drawdown.toFixed(2), '5.50');
});

test('missing, provisional, conditional and invalid returns never become flat weeks', async () => {
  const weeks = Array.from({ length: 12 }, (_, i) => week(i));
  for (const replacement of [null, { weekPct: null }, { provisional: true }, { conditional: true },
    { coveredThrough: '2026-05-26' }, { weekPct: -101 }, { closedOnly: true }]) {
    const copy = weeks.slice();
    if (replacement) copy[1] = { ...week(1), ...replacement };
    else copy.splice(1, 1);
    const rows = await load(read(copy));
    assert.equal(rows[1].rate, null);
    assert.equal(rows.at(-1).mean, undefined);
    assert.equal(rows.at(-1).nav, undefined);
  }
  const estimated = { ...week(0, 2), provisional: true, conditional: false,
    equityStatus: '本人确认', coveredThrough: '2026-05-22' };
  assert.equal((await load(read([estimated])))[0].basis, '全周暂估');
  await assert.rejects(load(read([week(0), week(0)])), /重复/);
  await assert.rejects(load(read([{ href: 'https://invalid.test/' }])), /地址/);
});

test('merged archive: split at Monday, compound basis points, never use the arithmetic sum', async () => {
  const weeks = [{ href: '../2026-05-15_2026-05-29/', label: '05.18-05.29（合并）', dailySource: true, weekPct: 1 }];
  const days = {
    weeklyControls: [
      { start: '2026-05-18', end: '2026-05-22', count: 2, rateBasisPoints: 0 },
      { start: '2026-05-25', end: '2026-05-29', count: 1, rateBasisPoints: 100 }
    ],
    rows: [
      { date: '2026-05-18', rateBasisPoints: 1000 }, { date: '2026-05-19', rateBasisPoints: -1000 },
      { date: '2026-05-25', rateBasisPoints: 100 }
    ]
  };
  const rows = await load(read(weeks, days));
  assert.deepEqual(rows.map(r => r.rate.toFixed(2)), ['-1.00', '1.00']);
  assert.equal(rows[0].url, rows[1].url);
  days.rows.pop();
  assert.equal((await load(read(weeks, days)))[1].rate, null);
  assert.equal((await load(read(weeks)))[0].rate, null);
});

test('merged account summaries use daily percentages and verify trading dates', async () => {
  const weeks = [{ href: '../2026-05-21_2026-05-29/', rateBasis: '日收益率相加', weekPct: 22 }];
  const days = {
    weeks: [{ dates: ['2026-05-21', '2026-05-22'] }, { dates: ['2026-05-25'] }],
    account: { days: [{ date: '2026-05-21', returnRate: 10 }, { date: '2026-05-22', returnRate: 10 },
      { date: '2026-05-25', returnRate: 2 }] }
  };
  const rows = await load(read(weeks, days));
  assert.deepEqual(rows.map(r => r.rate.toFixed(2)), ['21.00', '2.00']);
  assert.equal(rows[1].nav.toFixed(4), '1.2342');
  days.account.days[0].date = '2026-05-22';
  assert.equal((await load(read(weeks, days)))[0].rate, null);
});
