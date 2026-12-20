(() => {
  const section = document.getElementById('mode-map');
  if (!section) return;

  const review = 'https://travelstocks.github.io/weekly-monthly-quarterly-yearly-trading-review/2026-12-07_2026-12-11/';
  const week = 'https://travelstocks.github.io/weekly-monthly-quarterly-yearly-trading-review/2026-12-14_2026-12-18/';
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
    ['无主线 · 企稳后轮动或防御抱团', '主线二',
      '仅在大盘止跌、天时不再弱时观察。题材有新预期，找有资金记忆的老龙；防御抱团，看能独立走强的抱团龙。等平台突破或断板反包，横住没跌不算启动。',
      [['dongfang-turns', '东方海洋双拐点'], ['kelai-review', '克来反抽对照']]],
    ['天时弱 · 不论地利', '空仓观望',
      '不新开仓。已有仓位按退出预案处理，等环境企稳后再判断。不因一只票逆势上涨就提前恢复交易。',
      [['cs-1211', '退潮信号复盘']]]
  ];

  const heading = section.querySelector('h3');
  heading.id = 'mode-map-title';
  section.setAttribute('aria-labelledby', heading.id);
  const meta = document.createElement('div');
  meta.className = 'map-meta';
  meta.innerHTML = '<span>盘前选择 · 先分级，再选模式</span>' +
    '<a href="#grade-modes">查看六种交易情形 ↓</a>';
  section.prepend(meta);
  const lead = document.createElement('p');
  lead.innerHTML = '<strong>大盘有没有一起走强？分歧时，是一只票在拉，还是整个题材有人接？</strong>前者决定主线预期，后者决定这次回流能不能延续。';
  section.append(lead);
  section.insertAdjacentHTML('beforeend', `
    <div id="theme-grade" role="region" aria-labelledby="grade-signals">
      <div class="grade-grid">
        <div>
          <h4 id="grade-signals">主线级别速查表</h4>
          <table id="theme-levels" aria-labelledby="grade-signals">
            <thead><tr><th scope="col">天时</th><th scope="col">地利</th><th scope="col">主线级别</th></tr></thead>
            <tbody>
              <tr><td>强</td><td>强</td><td>大主线</td></tr>
              <tr><td>强</td><td>中</td><td>中大主线</td></tr>
              <tr><td>中</td><td>强</td><td>中主线</td></tr>
              <tr><td>中</td><td>中</td><td>中小主线</td></tr>
              <tr><td>中</td><td>弱</td><td>小主线</td></tr>
              <tr><td>弱</td><td>任意</td><td>无主线，空仓等待</td></tr>
            </tbody>
          </table>
          <p class="grade-note"><strong>天时</strong>看大盘、量能、情绪和监管压力。<strong>地利</strong>看题材强度、容量和持续性。天时强、地利弱，暂未定级。</p>
        </div>
        <div>
          <h4>分歧之后，谁还在接力？</h4>
          <dl>
            <div><dt>大主线</dt><dd><strong>指数放量上行，板块成片修复。</strong>对照机器人（大业股份、克来机电）和华为/算力（常山北明）：不只前排涨停，中军和多只容量股也一起走强。常见节奏是“强强弱强”。</dd></div>
            <div><dt>中主线</dt><dd><strong>指数横盘，题材连续走强。</strong>对照传智教育的 AI 应用、时代万恒和第 35 周的机器人：可能强弱交替，也可能一直不弱。连强两三天先列候选，分歧后再看梯队能否接上。</dd></div>
            <div><dt>小主线</dt><dd><strong>强弱切换快，回流偏轮动。</strong>启动偏弱，高潮时迅速强化，分化、分歧后又回流，常见“强弱强弱”。对照光伏的闽发铝业，龙头晋级时板块已收缩。中军和后排接不住，就不把一次高潮当成持续主升。</dd></div>
          </dl>
          <p class="grade-note"><strong>同样是“强强弱强”，中、大主线都可能走出来。</strong>比较指数放量、涨停覆盖面、中军表现和修复持续性。节奏不是固定天数，同一题材换一轮也要重判。</p>
        </div>
      </div>
      <div class="grade-grid grade-actions">
        <p><strong>模式和买点</strong>小主线聚焦明确的龙头，没机会就放弃。中主线核对唯一性和跟随。大主线才另看主动走强、有承接的非龙头核心。龙头等合格回封，核心只看低吸。</p>
        <p><strong>仓位和卖点</strong>主线级别不直接决定仓位。先核天时、账户回撤和已有风险。主升分歧看回流；大主线后期，公认核心跌停或出现深水信号，清仓，放弃龙头尾段做 T。</p>
      </div>
      <details>
        <summary>浙大网新卖点复盘：同伴回封，还要不要等？</summary>
        <p><strong>09:49:03 航锦回封，09:49:34 我卖出浙大网新。</strong>当时常山仍弱，浙大自身的承接还不明确。10:11 后越过昨收是后来才看到的，不能反推卖出时已经确认修复。</p>
        <p><strong>同伴继续走强、回踩有承接：</strong>在原退出条件未触发时，观察下一次冲高是否乏力。<strong>核心持续深水、反弹无人接：</strong>先保住退出机会，不为等翻红而撤掉保护。</p>
        <div class="grade-links">
          <a href="${week}#chip-rotation" target="_blank" rel="noopener">筹码逻辑 ↗</a>
          <a href="${week}#wangxin-exit" target="_blank" rel="noopener">卖点回放 ↗</a>
          <a href="${week}#wangxin-ledger" target="_blank" rel="noopener">盈亏核对 ↗</a>
        </div>
      </details>
      <div class="grade-links">
        <a href="${week}#theme-grade" target="_blank" rel="noopener">第 35 周 · 主线分级原文 ↗</a>
        <a href="#mainline-continuation">回流失效与后期退出</a>
      </div>
    </div>
    <div class="map-meta" id="grade-modes">
      <h4>四种环境，六种交易情形</h4>
      <a href="${review}#mode-map" target="_blank" rel="noopener">第 34 周 · 模式原文 ↗</a>
    </div>`);
  document.querySelector('#wv-place .wv-lead, #terrain-checks .worldview-pillar-title p')
    ?.insertAdjacentHTML('beforeend', ' <a href="#theme-grade">天时 × 地利：主线级别速查表</a>');
  const table = document.createElement('table');
  table.setAttribute('aria-labelledby', 'grade-modes');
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
  section.append(table);

  // Both editions place this decision table after the five phases and the exit rule.
  const exitRule = document.querySelector('#mainline-rhythm > ol + p');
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
        <p>持有、加仓、卖清后重买，分别核对条件。后来的回封不能补成早盘加仓的理由，风控限制始终优先。<a href="${week}#news-plan">利好后的四档预案 ↗</a> · <a href="#peer-pk">同身位 PK 对照</a></p>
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

  const coreDip = document.getElementById('core-dip-buying');
  if (coreDip) {
    const strategy = document.getElementById('mode-comparison')
      ? '../MESSI-10-Trading-Library/handbook/strategy-6-rebound/'
      : './strategy-6-rebound/';
    coreDip.insertAdjacentHTML('afterend', `
      <div id="first-ma10" role="region" aria-labelledby="ma10-title">
        <div class="ma-meta"><b>战法 7 · 超跌修复模式</b><a href="${week}#first-ma10" target="_blank" rel="noopener">第 35 周复盘原文 ↗</a></div>
        <h3 id="ma10-title">高辨识度龙头首触十日线</h3>
        <p class="ma-rule"><strong>首触只看位置，低吸先看承接，次日按修复预案兑现。</strong>只看超跌后的一段反抽，不预设龙头二波，不把高位退潮改成低吸机会。</p>
        <ol class="ma-plan">
          <li><h4>01　择日：旧题材稳住了吗？</h4>
            <p>没有更合适的新主线，再看旧题材里辨识度高、地位明确的连板龙头。先核对观察期内是否首次触线。核心仍在补跌、负反馈还在扩散，放弃。</p></li>
          <li><h4>02　买点：收回后，再探能稳住吗？</h4>
            <p>观察下探后能否收回、再次回踩是否有承接、同题材能否一起修复。只有单票急拉、再探仍破低点，取消低吸预案。次日走强另记，不补算首触买点。</p></li>
          <li><h4>03　仓位：今天允许开仓吗？</h4>
            <p>先核对盘前计划、天时和周累计亏损。周报里的一至两成是试仓设想，不是固定仓位或新增额度。只退不开时不买；周累计亏损达到 5% 后，触及十日线不构成例外。</p></li>
          <li><h4>04　卖点：修复到哪一步就走？</h4>
            <p>按原设想，次日平盘附近或冲高时兑现。下单前写明未修复时的退出信号和最迟等待时间；未写清就不做。触发保护按可卖数量执行，不等回本、不加仓摊低。</p></li>
        </ol>
        <h4>首触当天与次日修复，分开记</h4>
        <table aria-label="2026 年 12 月首触十日线样本，价格单位为元">
          <thead><tr><th scope="col">个股</th><th scope="col">日期</th><th scope="col">最低价</th><th scope="col">动态十日线</th><th scope="col">当日判断</th></tr></thead>
          <tbody>
            <tr><th scope="row">常山北明</th><td>12/14</td><td>22.70</td><td>23.125</td><td>首触，老主线退潮</td></tr>
            <tr><th scope="row">西安饮食</th><td>12/17</td><td>8.07</td><td>8.083</td><td>首触，收回线上</td></tr>
            <tr class="ma-next"><th scope="row">西安饮食</th><td>12/18</td><td>8.88</td><td>8.545</td><td>次日修复，未触线</td></tr>
            <tr><th scope="row">浙大网新</th><td>12/18</td><td>7.56</td><td>7.894</td><td>首触，收回后再探</td></tr>
          </tbody>
        </table>
        <p class="ma-basis">动态十日线＝（前九个交易日收盘价之和＋当时价格）÷ 10。表中用当日最低价还原低点时的均线，单位为元。首次低于或等于该线记为首触，不用收盘均线倒推买点。</p>
        <details>
          <summary>三只股票，为什么不能算成三笔合格买点？</summary>
          <p><strong>常山北明 · 11/27 起观察。</strong>12/14 首触，收回到 25.18 元，次日收跌停。当天有反弹，不代表老主线退潮结束，也不能据此接回做 T。</p>
          <p><strong>西安饮食 · 12/09 起观察。</strong>12/17 首触后收在 9.48 元。18 日最低仍在十日线上方，竞价想买但没有成交。错过的修复不能算收益。</p>
          <p><strong>浙大网新 · 12/10 起观察。</strong>12/18 开盘已在线下，09:35 站回，10:20 和 10:25 两个五分钟区间又探到 7.56 元。已买入，但缺逐笔，不能断定买在承接确认后。</p>
          <p><strong>当周执行复核：</strong><a href="${week}#preflight" target="_blank" rel="noopener">从周一开盘前算</a>，周二 09:45 累计亏损 1.41%，周三 09:55 为 3.77%，是周一至周四采样中的最大亏损，未触及 5%。周五缺盘中净值。当天原定只退出，重新买入的理由仍需对照预案核实。</p>
          <a href="${week}data/first-ma10-replay.json" target="_blank" rel="noopener">核对观察期与逐日价格 ↗</a>
        </details>
        <div class="ma-links">
          <a href="#preorder-check">周风险与买前四问</a>
          <a href="${strategy}index.html#first-ma10">战法 7 · 反抽与首触的区别</a>
        </div>
      </div>`);
    const entry = '<a class="ma-entry" href="#first-ma10">超跌修复 · 高辨识度龙头首触十日线</a>';
    document.querySelector('#mode-comparison-note')?.insertAdjacentHTML('beforeend', ' ' + entry);
    section.querySelector('#theme-grade > .grade-links')?.insertAdjacentHTML('beforeend', entry);
  }

  // The compact edition stacks its pillars; the full edition needs both columns for the comparison.
  const people = document.querySelector('#wv-people > .wv-list, #worldview-pillars');
  if (!people) return;
  const cases = [
    {
      title: '九月传媒', verdict: '三进四收盘分胜负，次日开盘验证',
      names: ['龙版传媒', '欢瑞世纪', '大晟文化'],
      opens: [
        ['09/02', '+1.46%', '+9.94%', '+10.08%'],
        ['09/03', '+1.01%', '+5.19%', '平开'],
        ['09/04', '+0.57%', '−6.10%', '−9.91%']
      ],
      before: '9 月 3 日欢瑞高开最多，三只都触板。我在板上买欢瑞时，对手还没出局。收盘只有龙版封住四板。',
      after: '9 月 4 日龙版接近平开，两只对手深水低开。开盘验证了前晚的结果，后来欢瑞反包也补不回断掉的连板。'
    },
    {
      title: '十月机器人', verdict: '三只并列四板，四进五开盘才分胜负',
      names: ['襄阳轴承', '赛福天', '多伦科技'],
      opens: [
        ['10/26', '+7.26%', '+9.95%', '+9.95%'],
        ['10/27', '+4.74%', '+10.01%', '+10.06%'],
        ['10/28', '+5.93%', '−6.97%', '−3.55%']
      ],
      before: '10 月 27 日襄阳换手追上两只涨停开盘的对手，三只都封住四板。我当天买襄阳，仍是在猜谁会赢。',
      after: '10 月 28 日只有襄阳高开，两只对手同时低开，随后只有襄阳晋级五板。同一只股票，前一天买和这天买，依据不同。'
    }
  ];
  const stages = ['二进三', '三进四', '四进五'];
  const renderCase = ({ title, verdict, names, opens, before, after }) => `
    <div class="pk-example">
      <h5>${title}</h5>
      <p class="pk-verdict">${verdict}</p>
      <table aria-label="${title}开盘相对前收涨跌幅">
        <thead><tr><th scope="col">节点</th>${names.map(name => `<th scope="col">${name}</th>`).join('')}</tr></thead>
        <tbody>${opens.map(([date, ...rates], i) => `
          <tr><th scope="row">${date} <span>${stages[i]}</span></th>${rates.map(rate =>
            `<td class="${rate.startsWith('+') ? 'pk-up' : rate.startsWith('−') ? 'pk-down' : ''}">${rate}</td>`).join('')}</tr>`).join('')}
        </tbody>
      </table>
      <p><strong>三进四：</strong>${before}</p>
      <p><strong>四进五：</strong>${after}</p>
    </div>`;
  people.insertAdjacentHTML('afterend', `
    <div id="peer-pk" role="region" aria-labelledby="peer-pk-title">
      <div class="pk-meta"><b>人和 · 经典案例</b><a href="${week}#peer-pk" target="_blank" rel="noopener">第 35 周复盘原文 ↗</a></div>
      <h4 id="peer-pk-title">同身位 PK：开盘差距明显，才算分出胜负</h4>
      <p class="pk-rule"><strong>先上板只算领先，对手掉队才算胜出。</strong>一只平开或高开，其余明显低开，开盘后仍追不上，我才认定同身位 PK 有了结果。对手追平，就回到未决。</p>
      <div class="pk-pair">${cases.map(renderCase).join('')}</div>
      <p class="pk-source">2026 年开盘涨跌幅，均相对前收。节点标记当天争取的板数，只比较表内三只。样本涨跌幅不是固定门槛。</p>
      <p class="pk-check"><strong>分出胜负，只确定看谁。</strong>还要看领先者能否主动封板、承受抛压，核心和中军有没有响应。孤立高标不能证明题材仍在主升，开盘差距也不是买点。</p>
    </div>`);

  const link = '<a class="pk-link" href="#peer-pk">同身位 PK：龙版传媒与襄阳轴承</a>';
  document.querySelector('.worldview-people .worldview-signal-list section p')?.insertAdjacentHTML('beforeend', ' ' + link);
  document.querySelector('#case-pk .handbook-note')?.insertAdjacentHTML('afterend',
    `<p class="handbook-note"><strong>第 35 周补充：</strong>暂时炸板不算出局。看开盘是否明显拉开差距，对手能否追平。 ${link}</p>`);
  document.querySelector('.case-directory a[href="#case-pk"]')?.insertAdjacentHTML('afterend',
    '<a href="#peer-pk"><span>经典对照 · 同身位 PK</span><strong>龙版传媒与襄阳轴承：四进五的开盘差距</strong><i aria-hidden="true">↗</i></a>');
  document.querySelector('#preorder-check .preorder-stop')?.insertAdjacentHTML('beforeend', ' ' + link);
})();
