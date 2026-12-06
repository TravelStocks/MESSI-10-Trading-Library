const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),dir=path.join(root,'handbook/cases/leader-initiative-2026-12');
const read=f=>fs.readFileSync(path.join(dir,f),'utf8');
const data=JSON.parse(read('data/trade-evidence.json')),study=JSON.parse(read('data/case-study.json'));
test('seven real core buys, no leader transaction or realized loss invented',()=>{
  assert.equal(data.trades.length,7);assert(data.trades.every(t=>t.side==='买入'));
  assert.equal(data.trades.filter(t=>t.date==='2026-12-02').reduce((s,t)=>s+t.qty,0),200);
  assert.equal(data.trades.filter(t=>t.date==='2026-12-03').reduce((s,t)=>s+t.qty,0),800);
  assert.equal(data.trades.reduce((s,t)=>s+Math.round(-t.net*100),0),994700);
  assert.equal(data.holding.costPrice,9.947);assert.equal(data.leaderTradesInCompleteWeek,0);
  assert.equal(data.holding.thursday.pnl,-217);assert.equal(data.holding.friday.pnl,173);
  assert.equal(Math.round(data.holding.thursday.price*100000)-994700,-21700);
  assert.equal(Math.round(data.holding.friday.price*100000)-994700,17300);
});
test('original annotated image preserved byte for byte',()=>{
  const image=fs.readFileSync(path.join(dir,study.image.path));
  assert.equal(crypto.createHash('sha256').update(image).digest('hex'),study.image.sha256);
  assert.equal(image.readUInt32BE(16),1198);assert.equal(image.readUInt32BE(20),822);
});
test('leader daily archive and personal evidence have distinct provenance',()=>{
  const raw=JSON.parse(read('data/leader-daily-archive.json'));
  const row=raw.data.sz000158.qfqday.find(d=>d[0]==='2026-12-03');
  assert.equal(Number(row[2]),data.dailyComparison.leader.close);
  assert.equal(data.dailyComparison.leader.close,22.36);
  assert.equal(data.dailyComparison.core.close,9.73);
  assert.equal(data.dailyComparison.leader.dayReturnPct.toFixed(2),'9.99');
  assert.equal(data.dailyComparison.core.dayReturnPct.toFixed(2),'-5.81');
  assert.match(data.dailyComparison.boundary,/不是个人收益率/);
  assert.match(study.executionConstraints.sameDayBuys,/800/);
  assert.match(study.executionConstraints.overnight,/仍待核/);
});
test('comparison page covers role, five reasons, actual fills and execution boundaries',()=>{
  const html=read('index.html');
  assert.ok(html.includes(study.title));
  for(const item of study.whyLeaderFirst)assert.ok(html.includes(item.title),item.title);
  for(const t of data.trades)assert.ok(html.includes(t.time),t.time);
  for(const phrase of ['非龙头核心','9,947','217','173','800','5%','待核'])assert.ok(html.includes(phrase),phrase);
  assert.match(html,/leader-core-2026-12-03\.png/);
  assert.ok(html.includes(study.executionConstraints.sourceUrl));
  assert.doesNotMatch(html,/fetch\(|letter-spacing:\s*-|overflow-x:\s*(?:clip|hidden)/);
  const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(ids.length,new Set(ids).size);
  for(const [,url]of html.matchAll(/(?:src|href)="([^"]+)"/g)){
    if(/^(https?:|#)/.test(url))continue;
    assert.ok(fs.existsSync(path.resolve(dir,url.split('#')[0])),url);
  }
});
test('both cases are neighbors in catalog and reciprocally linked',()=>{
  const catalog=JSON.parse(fs.readFileSync(path.join(root,'catalog.json'),'utf8'));
  const first=catalog.findIndex(x=>x.url.includes('cases/kelai-mainline-2026-11'));
  assert.equal(catalog[first+1].url,'handbook/cases/leader-initiative-2026-12/index.html');
  assert.match(read('index.html'),/kelai-mainline-2026-11/);
  assert.match(fs.readFileSync(path.join(root,'handbook/cases/kelai-mainline-2026-11/index.html'),'utf8'),/leader-initiative-2026-12/);
});
