const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process');
const root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,'handbook/index.html'),'utf8').replace(/\r\n/g,'\n');
test('the premarket map covers six situations and preserves the weekly case references', () => {
 const map = fs.readFileSync(path.join(root,'handbook/assets/js/mode-map.js'),'utf8');
 assert.equal(html.split('<a class="toc-link toc-sub" href="#mode-map">主线级别与交易模式</a>').length - 1, 2);
 assert.ok(html.includes('<section id="mode-map"><h3>主线级别与交易模式对照表</h3></section>'));
 assert.equal((map.match(/^    \['/gm)||[]).length, 6);
 for (const id of ["cs-1127","robot-1020","kelai-1126","counterflow","robot-second","cs-1207","md-cases","md-reacceleration","mf-reseal","reclaim","dongfang-turns","kelai-review","cs-1211"]) assert.ok(map.includes("['" + id + "',"), id);
 for (const rule of ['越后期越只做龙头，退潮不接回','竞争未决不做','仍属主升再加速','横住没跌不算启动','空仓观望']) assert.ok(map.includes(rule), rule);
});

test('the six grade rows keep an ungraded combination and distinguish weak markets from rotation', () => {
 const map = fs.readFileSync(path.join(root,'handbook/assets/js/mode-map.js'),'utf8');
 const table = map.match(/<table id="theme-levels"[\s\S]*?<\/table>/)[0];
 const rows = [...table.matchAll(/<tr><td>([^<]+)<\/td><td>([^<]+)<\/td><td>([^<]+)<\/td><\/tr>/g)];
 assert.deepEqual(rows.map(row=>row.slice(1)), [
  ['强','强','大主线'], ['强','中','中大主线'], ['中','强','中主线'],
  ['中','中','中小主线'], ['中','弱','小主线'], ['弱','任意','无主线，空仓等待']
 ]);
 for (const rule of ['天时强、地利弱，暂未定级','天时不再弱时观察','主线级别不直接决定仓位','不为等翻红而撤掉保护','#wangxin-exit','#wangxin-ledger']) assert.ok(map.includes(rule),rule);
});

test('continuation separates failed breadth, reversal and defensive exits in both editions', () => {
 const map = fs.readFileSync(path.join(root,'handbook/assets/js/mode-map.js'),'utf8');
 const start = map.indexOf('id="mainline-continuation"');
 assert.ok(start > 0);
 const decision = map.slice(start);
 assert.deepEqual([...decision.matchAll(/<dt>([^<]+)<\/dt>/g)].map(m=>m[1]), ['没等到回流','回流后又失守','大主线后期']);
 for (const text of ['停止按连板加速预期新增','优先退出可卖仓位','公认核心跌停或出现深水信号','清仓，放弃龙头尾段做 T','已卖清就不买回','不等第三天','不是买点','#mainline-continuation','#repair-context']) assert.ok(decision.includes(text),text);
});

test('week 35 measures cumulative loss from Monday, separately from the Friday exit plan', () => {
 const map = fs.readFileSync(path.join(root,'handbook/assets/js/mode-map.js'),'utf8');
 assert.match(map, /从周一开盘前算.*周二 09:45 累计亏损 1\.41%.*周三 09:55 为 3\.77%.*未触及 5%.*周五缺盘中净值.*只退出/);
 assert.doesNotMatch(map, /周二已采样到超过 5%|5\.24% 的周内回撤/);
});

test('peer PK distinguishes an overnight result from a four-to-five opening split', () => {
 const map = fs.readFileSync(path.join(root,'handbook/assets/js/mode-map.js'),'utf8');
 assert.match(map, /#wv-people > \.wv-list, #worldview-pillars/);
 assert.ok(map.includes('id="peer-pk"'));
 assert.ok(map.includes('${week}#peer-pk'));
 assert.match(map, /龙版传媒', '欢瑞世纪', '大晟文化'[\s\S]*?'09\/04', '\+0\.57%', '−6\.10%', '−9\.91%'/);
 assert.match(map, /襄阳轴承', '赛福天', '多伦科技'[\s\S]*?'10\/28', '\+5\.93%', '−6\.97%', '−3\.55%'/);
 for (const rule of ['三进四收盘分胜负，次日开盘验证','三只并列四板，四进五开盘才分胜负','对手追平，就回到未决','样本涨跌幅不是固定门槛','开盘差距也不是买点']) assert.ok(map.includes(rule),rule);
});

test('full handbook separates leader reseal, core dip and passive repair exits',()=>{
 const match=html.match(/<!-- weekly-execution-essence:start -->[\s\S]*?<!-- weekly-execution-essence:end -->\n/);assert.ok(match);
 const fragment=match[0];
 for(const text of ['weekly-execution-essence','弃子争先','龙头一字的时候低吸核心，龙头开板的时候只能做龙头回封','被动修复','减仓','不追高','四屏','六屏','梯队','对流盘','T+1','5%'])assert.ok(fragment.includes(text),text);
 assert.match(fragment,/不是|不等于/);assert.match(fragment,/首板/);assert.match(fragment,/大盘量能/);
 assert.ok(fragment.includes('2026-12-06-weekly-execution-essence.md'));
 const baseline=cp.execFileSync('git',['-c','safe.directory='+root,'show','adee4c47197d3807574438f96542b880f75387aa:handbook/index.html'],{encoding:'utf8',cwd:root,maxBuffer:10000000}).replace(/\r\n/g,'\n');
 const rhythm=html.match(/<section class="weekly-rules" id="mainline-rhythm"[\s\S]*?<\/section>\n/)[0];
 const link='<a class="toc-link toc-sub" href="#mainline-rhythm">大主线的标准节奏</a>';
 assert.equal(html.split(link).length-1,2,'desktop and mobile both link to the new rhythm');
 // The final table and calculator in admission now sync independently from the strategy page.
 const withoutReturns=page=>page.replace(/^.*(?:href|src)="\.\/life-strategy\/weekly-returns\.(?:css|js)".*\n/gm,'')
   .replace('app.js?v=20261213-weekly','app.js?v=20261128-inline')
   .replace(/(<div class="step2-result"[^\n]+\n<\/div>\n)[\s\S]*?(?=<\/section>\n<!-- life-strategy-inline:end -->)/,'$1');
 // Translate only the superseded weekly rule in the frozen reference before comparing.
 const fixedWeek = baseline
   .replace('现行周回撤口径已按本定稿更新','周累计亏损以周一开盘前的单位净值为基准')
   .replace('以当周最高单位净值计算，周初净值计入高点','以周一开盘前的单位净值为固定基准，周内盈利先抵亏损')
   .replaceAll('周初净值计入当周高点','以周一开盘前的单位净值为固定基准')
   .replace('现行周线按当周净值高点回撤5%执行','周风险按当周累计亏损5%执行')
   .replace(/当周单位净值从当周高点回撤|距?当周(?:单位净值|净值)?高点回撤/g,'当周累计亏损')
   .replace('周单位净值高点回撤','周累计亏损')
   .replaceAll('周回撤5%','周亏损5%');
 const unchanged=page=>withoutReturns(page)
   // Only the dated training block and the labels that count it differ from the archived checklist.
   .replace('leader-study.css?v=focus5','leader-study.css?v=front')
   .replace('leader-study.js?v=20261225','leader-study.js')
   .replaceAll('周复盘9项训练','周复盘4项训练')
   .replace('已完成 0 / 24</output>','已完成 0 / 19</output>')
   .replace(/<p class="study-intro">[^\n]*weekly-focus[^\n]*<\/p>/,'<p class="study-intro">前15项按《龙头信仰》读书提纲整理，后4项为11/23–11/27周复盘重点训练。每项都用真实案例检验：我能否说清当时的判断、依据，以及看错后怎么处理？</p>')
   .replace('<div class="study-subhead"><h3>《龙头信仰》15项基础</h3></div>\n','')
   .replace('id="leader-study-week-1127">重点训练','id="leader-study-week-1127">本周重点训练')
   .replace(/<div class="study-subhead">\n<h3 id="leader-study-week-1225">[\s\S]*?<\/ol>\n/,'')
   .replace('<link href="./assets/css/mode-map.css" rel="stylesheet"/>\n<script defer src="./assets/js/mode-map.js"></script>\n','')
   .replaceAll('<a class="toc-link toc-sub" href="#mode-map">主线级别与交易模式</a>','')
   .replace('<section id="mode-map"><h3>主线级别与交易模式对照表</h3></section>\n','')
   .replace('<link href="./assets/css/growth.css" rel="stylesheet"/>\n<script defer src="./assets/js/growth.js"></script>\n','')
   .replaceAll('<a class="toc-link toc-sub" href="#learning-progress">交易成长</a>','')
   .replace('<section id="learning-progress" aria-label="交易成长"><a href="https://travelstocks.github.io/weekly-monthly-quarterly-yearly-trading-review/2026-12-07_2026-12-11/">交易成长 · 查看交割周报</a></section>\n','')
   .replace(/<tr data-tier="repair" id="ma10-comparison">[\s\S]*?<\/tr>\n/,'')
   .replace(/<div id="core-dip-buying"[\s\S]*?\n<\/div>/,'')
   .replace(/<th scope="row">[^\n]*主线二之三[\s\S]*?<\/tr>/,'')
   .replace(/<p class="label">个人执行口径 \/ 2026.11.28模式侧重[^<]*<\/p>/,'')
   .replace(/<article><small>主线二 \/ [\s\S]*?<\/article>/,'')
   .replace(/<p\b[^>]*>(?:(?!<\/p>)[^\n])*?href="#core-dip-buying"[^\n]*?<\/p>/g,'');
 assert.equal(unchanged(html.replace(match[0],'').replace(rhythm,'').replaceAll(link,'')),unchanged(fixedWeek),'old rules, examples and history remain unchanged');
 assert.equal((rhythm.match(/<li>/g)||[]).length,5);
 assert.match(rhythm,/05　后期：[\s\S]*一个公认核心跌停或出现深水信号，就清仓，放弃龙头尾段做 T.*已清仓.*可卖部分.*同一风险来源.*2026-12-14_2026-12-18\/#exit-clock/);
 assert.ok(html.includes('href="#late-mainline-exit"'));
 assert.deepEqual([...rhythm.matchAll(/<li>\s*<h4>\d+\s+([^<]+)<\/h4>/g)].map(m=>m[1]),
   ['前期：启动＋高潮','前中期：高潮＋分化','中期：分化＋分歧→回流','中后期：分歧→回流＋分歧延续','后期：轮动分歧接回流']);
 for(const text of ['首次放量开板','回封失败不接','不等尾盘','没有二阶段补涨龙','退潮就停止接回','龙头抱团为主，题材轮动为辅','没有参与这次启动','2026-12-07_2026-12-11/#theme-cycle']) assert.ok(rhythm.includes(text),text);
 const source=fs.readFileSync(path.join(root,'handbook/docs/2026-12-06-weekly-execution-essence.md'),'utf8');
 assert.ok(source.includes('本人本次原话'));assert.ok(source.includes('50/30/15/5'));assert.ok(source.includes('不是所有核心回流都应卖'));
});
