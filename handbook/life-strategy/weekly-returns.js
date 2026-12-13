/* The archive uses percentage points for weekPct and returnRate, basis points for daily-income. */
const WeeklyReturns = (() => {
  const base = 'https://travelstocks.github.io/weekly-monthly-quarterly-yearly-trading-review/';
  const firstWeek = '2026-05-18'; // First continuous run of comparable weekly reports.
  const day = 86400000;
  const iso = time => new Date(time).toISOString().slice(0, 10);
  const valid = rate => Number.isFinite(rate) && rate >= -100;
  const compound = rates => (rates.reduce((p, rate) => p * (1 + rate / 100), 1) - 1) * 100;
  const mean = rates => rates.reduce((s, rate) => s + rate, 0) / rates.length;

  function monday(date) {
    const time = Date.parse(date);
    if (!Number.isFinite(time) || iso(time) !== date) throw Error('周报日期无效');
    return iso(time - ((new Date(time).getUTCDay() + 6) % 7) * day);
  }

  function period(w) {
    const path = /^\.\.\/(\d{4}-\d\d-\d\d)_(\d{4}-\d\d-\d\d)\/$/.exec(w.href);
    if (!path) throw Error('周报地址无效');
    // Some folders include the previous Friday. The archive label is the actual period.
    const label = /^(\d\d)\.(\d\d)-(\d\d)\.(\d\d)/.exec(w.label);
    const start = label ? path[1].slice(0, 4) + '-' + label[1] + '-' + label[2] : path[1];
    const end = label ? path[2].slice(0, 4) + '-' + label[3] + '-' + label[4] : path[2];
    if (start < path[1] || end > path[2] || start > end) throw Error('周报区间不一致');
    return { w, start, end, url: new URL(w.href, base + 'weekly-trading-review/').href };
  }

  function dailyRate(report, daily, summary) {
    const { start, end, w } = report;
    let rates;
    if (w.dailySource) {
      const control = daily?.weeklyControls?.find(c => monday(c.start) === monday(start) && c.end <= end);
      if (!control) return null;
      const rows = daily.rows.filter(r => r.date >= start && r.date <= end);
      if (!rows.length || rows.length !== control.count || new Set(rows.map(r => r.date)).size !== rows.length ||
          rows.some(r => !Number.isInteger(r.rateBasisPoints)) ||
          rows.reduce((s, r) => s + r.rateBasisPoints, 0) !== control.rateBasisPoints) return null;
      rates = rows.map(r => r.rateBasisPoints / 100);
      report.end = rows.map(r => r.date).sort().at(-1);
    } else {
      const dates = summary?.weeks?.flatMap(group => group.dates).filter(date => date >= start && date <= end);
      const rows = summary?.account?.days?.filter(r => r.date >= start && r.date <= end);
      if (!dates?.length || dates.length !== rows?.length || new Set(dates).size !== dates.length ||
          new Set(rows.map(r => r.date)).size !== rows.length || rows.some(r => !dates.includes(r.date))) return null;
      rates = rows.map(r => r.returnRate);
      report.start = dates.sort()[0];
      report.end = dates.at(-1);
    }
    return rates.every(valid) ? compound(rates) : null;
  }

  async function readJSON(url) {
    const response = await fetch(url, { cache: 'no-store', credentials: 'omit', signal: AbortSignal.timeout(15000) });
    if (!response.ok) throw Error('周报读取失败');
    return response.json();
  }

  // The May archive starts on Friday. Its calendar carries one recorded day
  // followed by five full sessions; don't mix in reconstructed spring estimates.
  function mayRate(row, calendar) {
    const single = row.start === '2026-05-08';
    const dates = single ? ['2026-05-08'] : ['2026-05-11', '2026-05-12', '2026-05-13', '2026-05-14', '2026-05-15'];
    const days = calendar?.days?.filter(d => dates.includes(d.date));
    if (days?.length !== dates.length || new Set(days.map(d => d.date)).size !== dates.length ||
        days.some(d => d.income?.kind !== 'recorded' || !valid(d.income.rate) ||
          !d.income.source?.startsWith('2026-05-08_2026-05-16/'))) return null;
    row.end = dates.at(-1);
    if (single) {
      row.dayRate = days[0].income.rate;
      return null;
    }
    return compound(days.map(d => d.income.rate));
  }

  async function byMonday(overview, since, read = readJSON) {
    const reports = overview.weeks.map(period).filter(r => r.end >= since);
    if (!reports.length) throw Error('没有周报');
    const byWeek = new Map();
    const daily = reports.some(r => r.w.dailySource)
      ? read(base + 'weekly-trading-review/daily-income.json').catch(() => null) : null;
    await Promise.all(reports.map(async report => {
      const { w, start, end, url } = report;
      const split = monday(start) !== monday(end);
      const useDays = split || w.dailySource || w.rateBasis === '日收益率相加';
      const earlyMay = start === '2026-05-08' && end === '2026-05-16' && !w.dailySource;
      const detailUrl = earlyMay ? base + 'large-loss-review/calendar-data.json' : url + 'data/summary.json';
      const summary = useDays && !w.dailySource ? await read(detailUrl).catch(() => null) : null;
      // A provisional report can cover the full week, with an estimated closing balance.
      const completeEstimate = w.conditional === false && w.coveredThrough === end && /本人确认/.test(w.equityStatus);
      const pending = w.conditional || (w.provisional && !completeEstimate) || w.closedOnly ||
        (w.coveredThrough && w.coveredThrough < end) || !valid(w.weekPct);
      for (let t = Date.parse(monday(start)); t <= Date.parse(end); t += 7 * day) {
        const key = iso(t);
        if (key < since) continue;
        const row = { ...report, start: key > start ? key : start, end: iso(Math.min(t + 6 * day, Date.parse(end))) };
        row.rate = pending ? null : earlyMay ? mayRate(row, summary) : useDays ? dailyRate(row, await daily, summary) : w.weekPct;
        row.basis = valid(row.dayRate) ? '单日，不计均值' : !valid(row.rate) ? '待核对' : w.provisional ? '全周暂估' : /费用前/.test(w.equityStatus) ? '费用前估算'
          : /估算|估值/.test(w.equityStatus) ? '周报估值' : useDays ? '日收益连乘' : '周报收益';
        if (byWeek.has(key)) throw Error('周报区间重复');
        byWeek.set(key, row);
      }
    }));

    return byWeek;
  }

  async function load(read = readJSON) {
    const overview = await read(base + 'weekly-trading-review/overview-data.json');
    const byWeek = await byMonday(overview, firstWeek, read);
    const ledger = [];
    let nav = 1, peak = 1;
    const last = Math.max(...Array.from(byWeek.keys(), key => Date.parse(key)));
    for (let t = Date.parse(firstWeek); t <= last; t += 7 * day) {
      const row = byWeek.get(iso(t)) || { start: iso(t), end: iso(t + 4 * day), rate: null, basis: '缺报' };
      // A missing return invalidates the continuous NAV, but later complete windows can still roll.
      if (nav !== null && valid(row.rate)) {
        nav *= 1 + row.rate / 100;
        peak = Math.max(peak, nav);
        row.nav = nav;
        row.drawdown = (1 - nav / peak) * 100;
      } else {
        nav = null;
      }
      ledger.push(row);
      const window = ledger.slice(-12).map(item => item.rate);
      if (window.length === 12 && window.every(valid)) {
        row.mean = mean(window);
        row.compound = compound(window);
      }
    }
    return ledger.slice(-12);
  }

  return { load, byMonday, mean, compound };
})();
if (typeof module !== 'undefined') module.exports = WeeklyReturns;
