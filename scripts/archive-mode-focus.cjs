const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const file = path.join(root, 'handbook/index.html');
const html = fs.readFileSync(file, 'utf8');
const start = html.indexOf('<section class="section weekly-focus" id="mode-focus-priority"');
const end = html.indexOf('<section class="section framework-entry"', start);
if (start < 0 || end < 0) throw new Error('Historical module not found');
const section = html.slice(start, end).trim();
if (!section.includes('旧确认分档')) throw new Error('Refusing to archive a redesigned module');
const destination = path.join(root, 'handbook/history/mode-budgets-2026-11-22.html');
if (fs.existsSync(destination)) throw new Error('Archive already exists; do not overwrite it');
const archive = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<base href="../index.html">
<title>历史模式与仓位分档 | MESSI-10 资料库</title>
<link rel="stylesheet" href="./assets/css/weekly-lessons.css">
<style>body{margin:0;background:#f6f7f5;color:#1c2925;font:16px/1.8 system-ui,sans-serif;letter-spacing:0}main{max-width:1080px;margin:auto;padding:32px 24px;background:white}a{color:#075fad;text-underline-offset:3px}h1{font-size:28px;line-height:1.4}h2{font-size:24px}.archive-warning{padding:16px 0;border-block:1px solid #cbd7d1;color:#932b3b}a:focus-visible{outline:2px solid #075fad;outline-offset:4px}*{box-sizing:border-box;overflow-wrap:anywhere}@media(max-width:700px){main{padding:24px 16px}.weekly-mode-grid{display:block}.weekly-mode-grid>section{margin-top:24px}}</style>
</head>
<body><main>
<nav aria-label="返回现行手册"><a href="./index.html#mode-focus-priority">返回现行执行摘要</a> · <a href="https://travelstocks.github.io/MESSI-10-Trading-System/#mode-comparison">主站买前对照表</a></nav>
<h1>历史模式与仓位分档</h1>
<p class="archive-warning"><strong>历史记录，不用于当前下单。</strong>以下保留2026年11月28日重整前的模块，包含11月22日及更早的仓位分类。旧“唯一主模式”“共用两成”不代表现行规则；50%／30%／15%／5%是模式侧重，不能作为仓位配额。</p>
${section}
</main></body></html>
`;
fs.mkdirSync(path.dirname(destination), {recursive:true});
fs.writeFileSync(destination, archive);
console.log('Archived the original module without changing its content.');
