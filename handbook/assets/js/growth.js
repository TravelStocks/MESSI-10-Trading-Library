(() => {
  const section = document.getElementById('learning-progress');
  if (!section) return;

  const archive = 'https://travelstocks.github.io/weekly-monthly-quarterly-yearly-trading-review/';
  const initial = '2026-12-07_2026-12-11';
  const stages = ['入门', '绝望之谷', '成长期', '谦逊平原'];
  const boundaries = [0, 16, 49, 76, 100];

  // One entry per Monday, including gaps. A report can cover more than one week.
  const firstMonday = Date.UTC(2026, 3, 20);
  const day = 86400000;
  const phases = [
    { from: 1, label: '入门收尾', tone: 'entry', note: '最早一份周报里已有龙头框架，能复盘偏差。更早的起点无从确认。' },
    { from: 2, tone: 'pending' },
    { from: 3, label: '绝望之谷前段', tone: 'early', note: '能把经验写成规则，盘中仍会放弃核心、抢在确认前买入。' },
    { from: 18, tone: 'pending' },
    { from: 23, label: '绝望之谷中段', tone: 'middle', note: '按天时、地利、人和、交易排出顺序。能停手，切换时仍会反复。' },
    { from: 31, label: '绝望之谷后段', tone: 'late', note: '有了盘前三问和交易清单，开始提前写条件，盘中仍会抢早或犹豫。' }
  ];
  const history = [
    ['2026-04-20_2026-04-24/#reflection-section', '已有龙头框架，能指出明知负反馈仍逆势操作。'],
    ['', '未找到这周的独立或合并周报，不作判断。', '缺报'],
    ['2026-05-08_2026-05-16/#daily', '这周仅见 5 月 8 日的记录，能核对一次早盘退出。', '单日'],
    ['2026-05-08_2026-05-16/#kiss', '能辨认主线，却也会放弃核心、转去后排。'],
    ['2026-05-15_2026-05-22/#reflection2', '开始逐日区分哪些交易符合体系，哪些偏离主线。'],
    ['2026-05-25_2026-05-29/#rules', '把条件单检查、题材内排序列进待改清单。'],
    ['2026-06-01_2026-06-05/#weekly-reflection', '从看一只票强不强，转向比较它在题材里的地位。'],
    ['2026-06-08_2026-06-12/#weekly-reflection', '收窄交易范围，开始区分有龙头和没有龙头的情况。'],
    ['2026-06-15_2026-06-20/#rules', '复盘提出前一晚标出低吸位，尚不能确认盘中执行。'],
    ['2026-06-22_2026-06-26/#second-review', '从亲身经历中分出两类熟悉机会，补上启动条件。'],
    ['2026-06-29_2026-07-04/#weekly-reflection', '看懂趋势方向，却没在退潮时及时退出。'],
    ['2026-07-06_2026-07-10/#weekly-reflection', '能指出买卖节奏的差别：买入时没有等到企稳。'],
    ['2026-07-10_2026-07-18/#daily', '能看到分批加仓，还不能核实加仓时的确认信号。', '待核'],
    ['2026-07-20_2026-07-24/#daily', '弱市选择空仓，错过反弹后又在复盘中质疑选择。'],
    ['2026-07-24_2026-08-01/#rules', '成交显示重新参与熟悉标的，当时是否重新确认仍待核。', '待核'],
    ['2026-07-31_2026-08-08/#rules', '能核对试错后退出，缺少当时的理由。', '待核'],
    ['2026-08-10_2026-08-15/#rules', '能辨别高标抱团的唯一性，但在另一方向仍有追高。'],
    ['2026-08-16_2026-08-23/#daily', '有成交记录，缺少当时的决策依据。', '待核'],
    ['2026-08-23_2026-08-30/#daily', '有成交记录，缺少当时的决策依据。', '待核'],
    ['2026-08-30_2026-09-06/#daily', '能确认期末没有持仓，不能倒推出清仓理由。', '待核'],
    ['2026-09-07_2026-09-11/#rules', '日记已区分主线与分支，也承认条件单和卖点没有落实。'],
    ['2026-09-13_2026-09-20/#daily', '有成交记录，缺少当时的决策依据。', '待核'],
    ['2026-09-21_2026-09-30/#second-review', '合并复盘提出：仓位和持有耐心都要跟随市场环境。'],
    ['2026-09-21_2026-09-30/#second-review', '退出后能停下来，9 月 29 日全天没有成交。'],
    ['2026-10-08_2026-10-16/#second-review', '能回看分次参与的过程，并与下一周的退出对照。'],
    ['2026-10-08_2026-10-16/#priority-improvement', '复盘发现补涨机会看到了，但没有提前做好次日准备。'],
    ['2026-10-19_2026-10-23/#reflection', '把抱团误判和退出偏慢分开复盘，开始核对全局条件。'],
    ['2026-10-26_2026-10-30/#reflection', '主动收缩不熟悉的模式，把事后机会和实际交割分开。'],
    ['2026-11-02_2026-11-06/#weekly-verdict', '把三个错误和一次错过改写成下周盘前四问。'],
    ['2026-11-09_2026-11-13/#second-review', '周五清仓后没再买，回头追问前一天为什么切换。'],
    ['2026-11-16_2026-11-20/#preflight', '把风控、心态、买点与仓位列为盘前三问，配上三份交易清单。'],
    ['2026-11-23_2026-11-27/#core-lessons', '明确认出计划外跟风，把执行质量和交易结果分开。'],
    ['2026-11-30_2026-12-04/#execution-review', '能把同一笔偏差拆成入场太早和仓位偏重。'],
    [initial + '/#day-8', '前一晚已写出不同条件，次日却在买和卖上两次等反。', '首次定位']
  ];

  function weekOf(date) {
    return 1 + Math.floor((Date.parse(date) - firstMonday) / (7 * day));
  }

  function dateOf(week, offset = 0) {
    return new Date(firstMonday + ((week - 1) * 7 + offset) * day).toISOString().slice(0, 10);
  }

  function weekRange(start, end) {
    return '第 ' + start + (end === start ? '' : '–' + end) + ' 周';
  }

  function dateRange(start, end) {
    const a = rateAt(start)?.start || (start === 3 ? '2026-05-08' : dateOf(start));
    const friday = dateOf(end, 4);
    const through = rateAt(end)?.end;
    const b = through && through < friday ? through : friday;
    const year = a.slice(0, 4) !== b.slice(0, 4);
    const format = d => d.slice(year ? 0 : 5).replaceAll('-', '.');
    return a === b ? format(a) : format(a) + ' – ' + format(b);
  }

  // Keep the first assessment available even if a weekly report is reorganized.
  section.innerHTML = '<div class="growth-meta"><span>交易成长 · <span data-period>首次定位 · 近四周复盘研判</span></span>' +
    '<a data-report></a></div>' +
    '<h2>第 2/4 段：绝望之谷后段，<span>向成长期过渡</span></h2>' +
    '<p data-summary><strong>认知已到成长期初段，执行还没跟稳。</strong>你能在盘前写出不同条件，盘中却有时该等没等，该行动时又想再等等。</p>' +
    '<figure><div class="growth-plot" aria-hidden="true">' +
    '<svg viewBox="0 0 1000 100" preserveAspectRatio="none">' +
    '<rect x="160" width="330" height="100" fill="#fff6df"></rect>' +
    '<path d="M160 0V100 M490 0V100 M760 0V100" fill="none" stroke="#bac6d1" stroke-dasharray="3 4" vector-effect="non-scaling-stroke"></path>' +
    '<path d="M0 6 C85 85 180 92 350 92 Q400 92 430 91 C610 85 825 55 1000 14" fill="none" stroke="#304e73" stroke-width="3" vector-effect="non-scaling-stroke"></path>' +
    '</svg><b>本周位置</b></div><ol aria-label="个人学习的四个阶段"></ol>' +
    '<figcaption>曲线示意学习反馈的变化。位置按决策记录估计，不代表账户收益或累计练习时长。</figcaption></figure>' +
    '<div class="growth-history" aria-labelledby="growth-history-title">' +
    '<div class="history-heading"><h3 id="growth-history-title">交割复盘 · 阶段回看</h3><strong data-asof></strong></div>' +
    '<div class="week-strip" aria-hidden="true"></div><div class="growth-phases"></div>' +
    '<p class="history-key" data-rate-note>周均为本阶段完整周收益率的算术平均，含标注的估算值。单日和缺报不计入，盈亏不用于成长定级。</p>' +
    '<div id="growth-weeks" hidden></div>' +
    '<details class="growth-gaps"><summary>第 2 周缺报 · 第 18–22 周依据不足，暂不分段</summary>' +
    '<div class="gap-weeks"></div></details>' +
    '<p class="history-key">从 2026.04.20 起按自然周编号，一格一周。空格为缺报，斜纹为依据有限。' +
    '第 34 周首次正式定位，此前各段由周报回看估计。</p></div>' +
    '<div class="growth-evidence"><div><h3>进步：判断开始写在交易前</h3>' +
    '<p><a href="' + archive + '2026-11-30_2026-12-04/index.html#execution-review">上周复盘</a>指出证通入场太早、仓位偏重。' +
    '<a href="' + archive + initial + '/#day-8">12 月 8 日晚</a>已写明：拓维冲高偏卖，长虹要等板块弱分歧且个股有承接。周五你判断主线退潮，' +
    '<a href="' + archive + initial + '/#friday">收盘已空仓</a>，具体卖点仍待核实。</p></div>' +
    '<div><h3>卡点：同一天，两次等反了</h3><p><a href="' + archive + initial + '/#wed-review">12 月 9 日</a>，按本人复盘，拓维冲高回落时想卖，却又等下一次冲高；长虹还没确认回拉，就先挂了单。' +
    '<a href="' + archive + initial + '/#trades">当天交割</a>只有 13:00 买入长虹，没有卖出。</p></div></div>' +
    '<p class="growth-practice"><strong><a href="' + archive + initial + '/#kiss">下周只练一件事</a>：卖或继续拿，先说清理由。</strong>' +
    '每次面临退出选择，先记一行「时间｜原定条件｜眼前信号｜卖或等的理由」。下次逐条对照交割，分清按计划、偏离和缺记录。连续几周在不同情境下都能做到，再判断是否站稳成长期。</p>';

  const find = selector => section.querySelector(selector);
  const plot = find('.growth-plot');
  const steps = stages.map(label => {
    const item = document.createElement('li');
    item.textContent = label;
    find('ol').append(item);
    return item;
  });

  function position(folder, stage, x, current) {
    const report = find('[data-report]');
    report.href = archive + folder + '/' + (folder === initial ? '' : '#learning-progress');
    report.textContent = folder.replace('_', ' 至 ') + ' · 交割周报';
    steps.forEach((step, index) => {
      if (stage === index) step.setAttribute('aria-current', 'step');
      else step.removeAttribute('aria-current');
    });
    find('rect').setAttribute('x', boundaries[stage] * 10);
    find('rect').setAttribute('width', (boundaries[stage + 1] - boundaries[stage]) * 10);
    // No within-stage point is inferred from returns, elapsed weeks or completed tasks.
    plot.classList.toggle('has-point', x >= boundaries[stage] && x < boundaries[stage + 1]);
    if (plot.classList.contains('has-point')) {
      const curve = find('path:last-child');
      let low = 0, high = curve.getTotalLength();
      for (let i = 0; i < 14; i++) {
        const mid = (low + high) / 2;
        if (curve.getPointAtLength(mid).x < x * 10) low = mid;
        else high = mid;
      }
      const y = curve.getPointAtLength(low).y;
      plot.style.setProperty('--point-x', x + '%');
      plot.style.setProperty('--point-y', y + '%');
      plot.classList.toggle('label-below', y < 50);
    }
    find('.growth-plot b').textContent = current ? '本周位置' : '上次位置';
  }
  position(initial, 1, 43, true);

  const block = find('.growth-history');
  const strip = find('.week-strip');
  const cards = find('.growth-phases');
  const details = find('#growth-weeks');

  function element(tag, text) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    return node;
  }

  // Join by Monday, not by report index. Returns never enter the stage assessment.
  let returns;
  const rateAt = week => returns?.get(dateOf(week));

  function rateText(value) {
    if (!Number.isFinite(value)) return returns === undefined ? '读取中' : '待补';
    const rounded = Number(value.toFixed(2));
    return (rounded > 0 ? '+' : '') + rounded.toFixed(2) + '%';
  }

  function writeRate(node, value) {
    node.textContent = rateText(value);
    node.dataset.sign = value >= 0.005 ? 'gain' : value <= -0.005 ? 'loss' : 'flat';
  }

  function weekRate(node) {
    const n = Number(node.dataset.week);
    const row = rateAt(n);
    const value = element('em');
    writeRate(value, row?.rate ?? row?.dayRate);
    const basis = row?.basis || (!history[n - 1][0] ? '缺报' : '周收益率');
    node.replaceChildren(value, element('small', basis));
    node.previousElementSibling.textContent = dateRange(n, n);
  }

  function phaseRate(node) {
    const from = Number(node.dataset.from), end = Number(node.dataset.end);
    const rates = [];
    for (let n = from; n <= end; n++) {
      const rate = rateAt(n)?.rate;
      if (Number.isFinite(rate)) rates.push(rate);
    }
    const value = element('em');
    writeRate(value, rates.length ? WeeklyReturns.mean(rates) : null);
    const sample = returns === undefined ? '' : '计入 ' + rates.length + '/' + (end - from + 1) + ' 周';
    node.replaceChildren('周均 ', value, element('small', sample));
    node.previousElementSibling.textContent = dateRange(from, end);
  }

  function refreshRates() {
    block.querySelectorAll('.phase-rate').forEach(phaseRate);
    block.querySelectorAll('.week-rate').forEach(weekRate);
    for (const [i, cell] of [...strip.children].entries()) {
      const row = rateAt(i + 1);
      cell.title = weekRange(i + 1, i + 1) + ' · ' + (row?.basis || '周收益率') + ' ' + rateText(row?.rate ?? row?.dayRate);
    }
  }

  function unavailable() {
    returns = null;
    find('[data-rate-note]').textContent = '周收益暂时无法同步，未计入阶段均值。';
    refreshRates();
  }

  async function syncRates(overview) {
    try {
      returns = await WeeklyReturns.byMonday(overview, dateOf(1));
    } catch {
      return unavailable();
    }
    refreshRates();
  }

  function addWeeks(target, start, end) {
    for (let n = start; n <= end; n++) {
      const [path, note, status] = history[n - 1];
      const row = element('div');
      const source = element(path ? 'a' : 'span', status || '周报原文');
      if (path) {
        source.href = archive + path;
        source.setAttribute('aria-label', '第 ' + n + ' 周 · ' + (status || '周报原文'));
      }
      const rate = element('span');
      rate.className = 'week-rate';
      rate.dataset.week = n;
      row.append(element('b', weekRange(n, n)), element('small'), rate, element('span', note), source);
      weekRate(rate);
      target.append(row);
    }
  }

  function showWeeks(button, start, end) {
    const open = button.getAttribute('aria-expanded') === 'false';
    for (const item of cards.children) item.setAttribute('aria-expanded', String(open && item === button));
    details.replaceChildren();
    details.hidden = !open;
    if (!open) return;
    details.append(element('strong', button.querySelector('b').textContent + ' · 周收益率与复盘依据'));
    addWeeks(details, start, end);
  }

  function drawHistory(lastRated) {
    const expanded = cards.querySelector('[aria-expanded="true"]')?.dataset.from;
    const focused = cards.contains(document.activeElement);
    strip.replaceChildren();
    cards.replaceChildren();
    find('.gap-weeks').replaceChildren();
    details.hidden = true;
    find('[data-asof]').textContent = '最近定位 · 第 ' + lastRated + ' 周';
    phases.forEach(({ from, label, tone, note }, index) => {
      const end = (phases[index + 1]?.from || history.length + 1) - 1;
      for (let n = from; n <= end; n++) {
        const cell = element('i');
        cell.dataset.tone = tone;
        const [path, , status] = history[n - 1];
        if (!path) cell.classList.add('no-report');
        else if (!label || ['待核', '单日'].includes(status)) cell.classList.add('partial');
        if (n === lastRated) cell.classList.add('last-rated');
        strip.append(cell);
      }
      if (!label) return addWeeks(find('.gap-weeks'), from, end);
      const button = element('button');
      button.type = 'button';
      button.dataset.from = from;
      button.dataset.tone = tone;
      button.setAttribute('aria-expanded', 'false');
      button.setAttribute('aria-controls', details.id);
      if (from <= lastRated && end >= lastRated) button.setAttribute('aria-current', 'step');
      const average = element('span');
      average.className = 'phase-rate';
      average.dataset.from = from;
      average.dataset.end = end;
      button.append(element('b', label), element('strong', weekRange(from, end)),
        element('small'), average, element('span', note));
      button.addEventListener('click', () => showWeeks(button, from, end));
      cards.append(button);
    });
    if (expanded) {
      const button = cards.querySelector('[data-from="' + expanded + '"]');
      button?.click();
      if (focused) button?.focus({ preventScroll: true });
    }
    refreshRates();
  }
  drawHistory(history.length);

  // Import only text, emphasis and links to the weekly archive, never the source page's markup.
  function copyText(from, to, url) {
    for (const node of from.childNodes) {
      if (node.nodeType === 3) to.append(node.textContent);
      if (node.nodeType !== 1 || !['A','B','STRONG','SPAN','BR','EM'].includes(node.tagName)) continue;
      const child = document.createElement(node.localName);
      if (node.tagName === 'A') {
        const target = new URL(node.getAttribute('href'), url);
        if (target.href.startsWith(archive)) child.href = target.href;
      }
      copyText(node, child, url);
      to.append(child);
    }
  }

  function update(html, folder, current, display) {
    const template = document.createElement('template');
    template.innerHTML = html;
    const panel = template.content.querySelector('#learning-progress');
    if (!panel) return false;
    const active = panel.querySelector('li[aria-current="step"]');
    const stage = stages.indexOf(active?.textContent.trim());
    const evidence = panel.querySelectorAll('.learning-evidence > div');
    const sources = [panel.querySelector('h2'), panel.querySelector(':scope > p'), evidence[0], evidence[1], panel.querySelector('.practice')];
    if (stage < 0 || sources.some(el => !el?.textContent.trim())) return false;
    if (![...evidence].slice(0, 2).every(el => el.querySelector('h3') && el.querySelector('p'))) return false;
    const title = sources[0].textContent.trim();
    const valley = stage === 1 && title.match(/绝望之谷\s*([前中后])[段期]/)?.[1];
    const rating = {
      label: valley ? '绝望之谷' + valley + '段' : stages[stage],
      tone: valley ? { 前: 'early', 中: 'middle', 后: 'late' }[valley] : ['entry', 'middle', 'growth', 'plain'][stage],
      note: (sources[1].querySelector('strong') || sources[1]).textContent.trim()
    };
    if (!display) return rating;
    const url = archive + folder + '/';
    const fields = [find('h2'), find('[data-summary]'), ...section.querySelectorAll('.growth-evidence > div'), find('.growth-practice')];
    const content = sources.map((source, i) => {
      const fragment = document.createDocumentFragment();
      if (i === 2 || i === 3) {
        for (const name of ['h3', 'p']) {
          const child = document.createElement(name);
          copyText(source.querySelector(name), child, url);
          fragment.append(child);
        }
      } else copyText(source, fragment, url);
      return fragment;
    });
    const marker = panel.querySelector('.learning-plot b')?.style.left ||
      [...template.content.querySelectorAll('style')].map(el => el.textContent).join('\n')
        .match(/\.learning-plot\s+b\s*\{[^}]*\bleft:\s*([\d.]+%)/)?.[1];
    const x = marker?.endsWith('%') ? parseFloat(marker) : NaN;
    fields.forEach((field, i) => field.replaceChildren(content[i]));
    find('[data-period]').textContent = panel.querySelector('.eyebrow')?.textContent.replace(/^交易成长\s*·\s*/, '') || '交割复盘研判';
    position(folder, stage, x, current);
    return rating;
  }

  async function get(path, cache = 'no-store') {
    const response = await fetch(archive + path, { cache, credentials: 'omit', signal: AbortSignal.timeout(10000) });
    if (!response.ok) throw Error('周报暂不可用');
    return response;
  }

  // A merged report rates its closing week only. Earlier weeks need their own evidence.
  function extendHistory(reviews) {
    let lastRated = history.length;
    const latest = Math.max(...reviews.keys());
    for (let n = history.length + 1; n <= latest; n++) {
      const { folder, rating } = reviews.get(n) || {};
      const note = rating?.note || (folder ? '周报暂未取得有效的成长研判。' : '未见单独周报，不推断阶段。');
      const label = rating?.label || '待研判';
      if (rating) lastRated = n;
      history.push([folder ? folder + (rating ? '/#learning-progress' : '/') : '', note, rating ? '' : folder ? '待核' : '缺报']);
      if (phases.at(-1).label !== label) {
        phases.push({ from: n, label, tone: rating?.tone || 'pending', note });
      }
    }
    drawHistory(lastRated);
  }

  async function sync() {
    const overview = await (await get('weekly-trading-review/overview-data.json')).json();
    syncRates(overview);
    const folders = overview.weeks.map(w => /^\.\.\/(\d{4}-\d\d-\d\d_\d{4}-\d\d-\d\d)\/$/.exec(w.href)?.[1])
      .filter(folder => folder >= initial).sort().reverse();
    if (!folders.length) throw Error('缺少周报索引');
    if (folders[0] === initial) return;
    const reviews = new Map();
    const thisWeek = weekOf(new Date(Date.now() + 8 * 3600000).toISOString().slice(0, 10));
    for (const folder of folders) {
      const week = weekOf(folder.slice(11));
      if (week > history.length && week <= thisWeek + 1 && !reviews.has(week)) reviews.set(week, { folder });
    }
    if (!reviews.size) return;
    position(initial, 1, 43, false);
    find('[data-period]').textContent = '沿用上次研判';
    let displayed = false;
    for (const entry of reviews.values()) {
      try {
        const report = await get(entry.folder + '/', displayed ? 'default' : 'no-store');
        const current = entry.folder === folders[0];
        entry.rating = update(await report.text(), entry.folder, current, !displayed);
        if (entry.rating && !displayed) {
          if (!current) find('[data-period]').textContent = '沿用上次研判';
          displayed = true;
        }
      } catch { /* A missing assessment is not evidence of progress or regression. */ }
    }
    extendHistory(reviews);
  }
  // The detailed handbook also loads the returns calculator as a deferred script.
  function start() {
    sync().catch(() => {
      find('[data-period]').textContent = '归档研判 · 周报暂时无法同步';
      find('.growth-plot b').textContent = '归档位置';
      if (returns === undefined) unavailable();
    });
  }
  document.addEventListener('DOMContentLoaded', start, { once: true });
})();
