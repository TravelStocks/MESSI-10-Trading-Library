(() => {
  const section = document.getElementById('mode-map');
  if (!section) return;

  const review = 'https://travelstocks.github.io/weekly-monthly-quarterly-yearly-trading-review/2026-12-07_2026-12-11/';
  const rows = [
    ['大主线 · 启动与续强', '主线二之三',
      '龙头封一字买不到，先看资金有没有流向主板核心和弹性核心。只等主动走强的核心回踩企稳、有力拉回；跟着板块被动反弹的不接。',
      [['cs-1127', '常山锁板与润和'], ['robot-1020', '大业与凡拓']]],
    ['大主线 · 分歧与高位震荡', '主线一 ＋ 主线二之三',
      '首次大分歧，按主线一等龙头充分换手、主动回封。进入轮动后，仍能主动带队的核心才保留主线二之三的低吸预案。已有底仓做 T，分歧看承接，修复冲高转弱就减仓。越后期越只做龙头，退潮不接回。后期只要一个公认核心跌停，即使龙头仍强，也放弃尾段做 T。',
      [['kelai-1126', '克来首次换手'], ['counterflow', '常山与对流盘']]],
    ['大主线 · 二周期或补涨', '主线一 或 补涨三板龙',
      '第一轮结束，先看低位有没有新梯队。新一轮主升有独立领涨者，重新按主线一判断；若总龙趋势还在、低位接力补涨，才核对二进三的唯一性。竞争未决不做，错过不追四板。',
      [['robot-second', '襄阳接力'], ['cs-1207', '常山断板后']]],
    ['中小主线 · 回封与反包', '主线一 / 主线二',
      '连板未断，一字后的分歧回封看主线一。原龙头断板后重新带队，按主线二另核反包。题材在连板途中二次发酵，仍属主升再加速。',
      [['md-cases', '中主线四组对照'], ['md-reacceleration', '传智二次加速'], ['mf-reseal', '闽发五板回封'], ['reclaim', '反包对照']]],
    ['无主线 · 轮动或防御抱团', '主线二',
      '先看大盘是否止跌，确认已不在下跌波段。题材有新预期，找有资金记忆的老龙；防御抱团，看能独立走强的抱团龙。等平台突破或断板反包，横住没跌不算启动。',
      [['dongfang-turns', '东方海洋双拐点'], ['kelai-review', '克来反抽对照']]],
    ['天时、地利都极弱', '空仓观望',
      '指数和情绪都弱，题材也没有承接，就不新开仓。已有仓位按退出预案处理，等环境企稳后再判断。不因一只票逆势上涨就提前恢复交易。',
      [['cs-1211', '退潮信号复盘']]]
  ];

  const heading = section.querySelector('h3');
  heading.id = 'mode-map-title';
  section.setAttribute('aria-labelledby', heading.id);
  const meta = document.createElement('div');
  meta.className = 'map-meta';
  meta.innerHTML = '<span>盘前选择 · 四种环境，六种情形</span>' +
    '<a href="' + review + '#mode-map" target="_blank" rel="noopener">周复盘原文 ↗</a>';
  section.prepend(meta);
  const lead = document.createElement('p');
  lead.innerHTML = '<strong>先判断市场给了什么机会，再选模式。</strong>同样是龙头封一字，大主线前期看核心有没有承接，中小主线等龙头自己开板回封。没有主线，先分清是企稳轮动，还是下跌途中的反抽。';
  const table = document.createElement('table');
  table.setAttribute('aria-labelledby', heading.id);
  const body = table.createTBody();
  for (const [situation, mode, plan, cases] of rows) {
    const row = body.insertRow();
    const th = document.createElement('th');
    th.scope = 'row';
    th.textContent = situation;
    const label = document.createElement('strong');
    label.textContent = mode;
    th.append(label);
    row.append(th);
    const cell = row.insertCell();
    cell.textContent = plan;
    const links = document.createElement('div');
    for (const [id, title] of cases) {
      const link = document.createElement('a');
      link.href = review + '#' + id;
      link.textContent = title;
      link.target = '_blank';
      link.rel = 'noopener';
      links.append(link);
    }
    cell.append(links);
  }
  section.append(lead, table);
})();
