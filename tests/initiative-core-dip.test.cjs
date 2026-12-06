const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const dir=path.join(__dirname,'../handbook/cases/leader-initiative-2026-12');
test('initiative case separates leader reseal and independent core dip entries',()=>{
  const html=fs.readFileSync(path.join(dir,'index.html'),'utf8');
  const rule=JSON.parse(fs.readFileSync(path.join(dir,'data/core-dip-rule-2026-12-06.json'),'utf8'));
  const study=JSON.parse(fs.readFileSync(path.join(dir,'data/case-study.json'),'utf8'));
  assert.equal(study.coreDipSupplement.title,'主线二之三：核心低吸');
  assert.match(rule.premise,/独立审核/);assert.match(rule.coreEntry,/不追高/);
  assert.ok(html.includes('id="core-dip-boundary"'));
  for(const text of ['主线二之三：核心低吸','不追高','板上确认','回踩','独立审核','core-dip-rule-2026-12-06.json'])assert.ok(html.includes(text),text);
  assert.ok(html.includes(rule.manualUrl));
  assert.match(study.whyLeaderFirst.at(-1).text,/存在龙头不等于禁止做核心/);
  assert.match(study.decisionSequence.at(-1),/不以错过龙头为必要前提/);
  const data=JSON.parse(fs.readFileSync(path.join(dir,'data/trade-evidence.json'),'utf8'));
  assert.equal(data.trades.length,7);assert.equal(data.leaderTradesInCompleteWeek,0);assert.equal(data.holding.costPrice,9.947);
});
