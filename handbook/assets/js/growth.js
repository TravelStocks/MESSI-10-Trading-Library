(() => {
  const section = document.getElementById('learning-progress');
  if (!section) return;

  const archive = 'https://travelstocks.github.io/weekly-monthly-quarterly-yearly-trading-review/';
  const initial = '2026-12-07_2026-12-11';
  const stages = ['入门', '绝望之谷', '成长期', '谦逊平原'];
  const boundaries = [0, 16, 49, 76, 100];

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

  function update(html, folder, current) {
    const template = document.createElement('template');
    template.innerHTML = html;
    const panel = template.content.querySelector('#learning-progress');
    if (!panel) return false;
    const active = panel.querySelector('li[aria-current="step"]');
    const stage = stages.indexOf(active?.textContent.trim());
    const evidence = panel.querySelectorAll('.learning-evidence > div');
    const sources = [panel.querySelector('h2'), panel.querySelector(':scope > p'), evidence[0], evidence[1], panel.querySelector('.practice')];
    if (stage < 0 || sources.some(el => !el?.textContent.trim())) return false;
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
    return true;
  }

  async function get(path) {
    const response = await fetch(archive + path, { cache: 'no-store', credentials: 'omit', signal: AbortSignal.timeout(10000) });
    if (!response.ok) throw Error('周报暂不可用');
    return response;
  }

  async function sync() {
    const overview = await (await get('weekly-trading-review/overview-data.json')).json();
    const folders = overview.weeks.map(w => /^\.\.\/(\d{4}-\d\d-\d\d_\d{4}-\d\d-\d\d)\/$/.exec(w.href)?.[1])
      .filter(folder => folder >= initial).sort().reverse();
    if (!folders.length) throw Error('缺少周报索引');
    if (folders[0] === initial) return;
    position(initial, 1, 43, false);
    find('[data-period]').textContent = '沿用上次研判';
    for (const folder of folders.filter(folder => folder > initial).slice(0, 4)) {
      try {
        const report = await get(folder + '/');
        if (update(await report.text(), folder, folder === folders[0])) {
          if (folder !== folders[0]) find('[data-period]').textContent = '沿用上次研判';
          break;
        }
      } catch { /* Try the preceding review if this one cannot be read. */ }
    }
  }
  sync().catch(() => {
    find('[data-period]').textContent = '归档研判 · 周报暂时无法同步';
    find('.growth-plot b').textContent = '归档位置';
  });
})();
