const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process');
const root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,'handbook/index.html'),'utf8').replace(/\r\n/g,'\n');
test('full handbook separates leader reseal, core dip and passive repair exits',()=>{
 const match=html.match(/<!-- weekly-execution-essence:start -->[\s\S]*?<!-- weekly-execution-essence:end -->\n/);assert.ok(match);
 const fragment=match[0];
 for(const text of ['weekly-execution-essence','弃子争先','龙头一字的时候低吸核心，龙头开板的时候只能做龙头回封','被动修复','减仓','不追高','四屏','六屏','梯队','对流盘','T+1','5%'])assert.ok(fragment.includes(text),text);
 assert.match(fragment,/不是|不等于/);assert.match(fragment,/首板/);assert.match(fragment,/大盘量能/);
 assert.ok(fragment.includes('2026-12-06-weekly-execution-essence.md'));
 const baseline=cp.execFileSync('git',['-c','safe.directory='+root,'show','adee4c47197d3807574438f96542b880f75387aa:handbook/index.html'],{encoding:'utf8',cwd:root,maxBuffer:10000000}).replace(/\r\n/g,'\n');
 assert.equal(html.replace(match[0],''),baseline,'old rules, examples and history remain unchanged');
 const source=fs.readFileSync(path.join(root,'handbook/docs/2026-12-06-weekly-execution-essence.md'),'utf8');
 assert.ok(source.includes('本人本次原话'));assert.ok(source.includes('50/30/15/5'));assert.ok(source.includes('不是所有核心回流都应卖'));
});
