(() => {
  const section = document.getElementById('mode-map');
  if (!section) return;

  const review = 'https://travelstocks.github.io/weekly-monthly-quarterly-yearly-trading-review/2026-12-07_2026-12-11/';
  const rows = [
    ['大主线 · 启动与续强', '主线二之三',
      '龙头封一字买不到，先看资金有没有流向主板核心和弹性核心。只等主动走强的核心回踩企稳、有力拉回；跟着板块被动反弹的不接。',
      [['cs-1127', '常山锁板与润和'], ['robot-1020', '大业与凡拓']]],
    ['大主线 · 分歧与高位震荡', '主线一 ＋ 主线二之三',
      '首次大分歧，按主线一等龙头充分换手、主动回封。进入轮动后，仍能主动带队的核心才保留主线二之三的低吸预案。已有底仓做 T，分歧看承接，修复冲高转弱就减仓。越后期越只做龙头，退潮不接回。后期只要一个公认核心跌停或出现深水信号，即使龙头仍强，也要清仓，放弃龙头尾段做 T。',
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

  // Both editions place this decision table after the five phases and the exit rule.
  const exitRule = document.querySelector('#mainline-rhythm > ol + p');
  const week = 'https://travelstocks.github.io/weekly-monthly-quarterly-yearly-trading-review/2026-12-14_2026-12-18/';
  exitRule?.insertAdjacentHTML('afterend', `
    <div id="mainline-continuation" aria-labelledby="continuation-title">
      <h4 id="continuation-title">回流之后，谁还在接力？</h4>
      <p><strong>连强两天，先列候选。龙头回封，只确认个股。</strong>第一次大分歧后，核心修复、中军企稳、低位重新接力，才有依据判断题材进入主升二。这是同一轮主升的延续，不是龙头断板后的二波。下次分歧重新验证。</p>
      <dl>
        <div><dt>没等到回流</dt>
          <dd>只有龙头晋级，中位断层，低位没补上。</dd>
          <dd><strong>停止按连板加速预期新增。</strong>原预案失效就撤掉本轮连板预期，不临时改做趋势。</dd></div>
        <div><dt>回流后又失守</dt>
          <dd>昨日涨停股的溢价回吐，龙头反复开板，昨日强票下杀。反抽仍带不回板块。</dd>
          <dd><strong>按预案优先退出可卖仓位。</strong>不用等溢价翻绿，也不为等二次回封推迟止损。</dd></div>
        <div class="late-exit"><dt>大主线后期</dt>
          <dd>冲高越来越弱、回落越来越急，先收缩。只要一个公认核心跌停或出现深水信号，就执行清仓预案，不等龙头补跌。总龙首次触及跌停也直接退出。</dd>
          <dd><strong>清仓，放弃龙头尾段做 T。</strong>不等反抽，该线可卖部分先退，未成交按原计划处理。已卖清就不买回，也不换到同一风险来源的支线。</dd></div>
      </dl>
      <p><strong>低位转段失败和高位退潮，分开看。</strong>低位支线先避开老主线的连带卖压。等卖压缓解、回踩有承接、同伴能独立走强，才另评修复。高位退潮后的拉起先按反抽看，不重启原交易。</p>
      <details>
        <summary>有利好时，盘前怎么写预案？</summary>
        <p><strong>先写谁该强、谁该跟。</strong>竞价和封单用来筛候选。同身位竞争未决，不押赢家；领先者能否封稳、板块能否接力，分开检查。</p>
        <p><strong>比预期强：</strong>前排和梯队一起走强，不因消息追高。<strong>符合预期：</strong>开板后有人接，同伴及时回流，按原计划观察。</p>
        <p><strong>不及预期：</strong>修复偏慢但仍有承接，暂停新增。<strong>严重不及预期：</strong>前排普遍丢掉溢价，最强的也回封无力，取消买入，按预案退出可卖仓位。</p>
        <p>持有、加仓、卖清后重买，分别核对条件。后来的回封不能补成早盘加仓的理由，风控限制始终优先。<a href="${week}#news-plan">利好后的四档预案 ↗</a> · <a href="${week}#peer-pk">同身位竞争 ↗</a></p>
      </details>
      <details>
        <summary>两个“三天”从哪天算？</summary>
        <p><strong>看接力，从首次强度收缩算起。</strong>若分化后承接持续变差，到第三个观察日尾盘仍无有效回流，就撤掉本轮连板预期。风控或退潮信号先到，先退，不等第三天。</p>
        <p><strong>看退潮后的反抽，从总龙首次触及跌停当天算起。</strong>前三个交易日以防守为主。跌停打开先看退出机会，第四天只是重新观察，不是买点。这是个人复盘窗口，不是固定周期。</p>
      </details>
      <p class="continuation-ref">第 35 周复盘
        <a href="${week}#mainline-continuation">北纬与首开：两种回流失效 ↗</a>
        <a href="${week}#repair-context">浙大与常山：修复还是反抽 ↗</a>
      </p>
    </div>`);
})();
