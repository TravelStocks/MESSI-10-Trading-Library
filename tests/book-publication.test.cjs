const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const root = path.resolve(__dirname, '..');
const book = path.join(root, 'book');
const manifest = JSON.parse(fs.readFileSync(path.join(book, 'publication.json'), 'utf8'));

test('publication includes only reviewed reader assets with matching hashes', () => {
  const actual = fs.readdirSync(book, {recursive:true, withFileTypes:true}).filter(d=>d.isFile()).map(d=>path.relative(book,path.join(d.parentPath,d.name)).replaceAll('\\','/')).sort();
  assert.deepEqual(actual, [...manifest.files.map(f=>f.path), 'publication.json'].sort());
  assert.equal(manifest.files.filter(f=>f.path.endsWith('.pdf')).length, 3);
  for (const file of manifest.files) {
    const data = fs.readFileSync(path.join(book,file.path));
    assert.equal(data.length, file.bytes, file.path);
    assert.equal(crypto.createHash('sha256').update(data).digest('hex'), file.sha256, file.path);
    if (/\.(?:html|css|js|json|csv)$/.test(file.path)) assert.doesNotMatch(data.toString('utf8'), /[A-Z]:[\\/]+Users[\\/]|file:\/\/|github_pat_|gho_[a-zA-Z0-9]{20}/i);
  }
  const versions = JSON.parse(fs.readFileSync(path.join(book,'source-versions.json'),'utf8'));
  assert.equal(versions.length,5);
  versions.forEach(v=>{ assert.ok(!('snapshot' in v)); assert.match(v.sha,/^[a-f0-9]{40}$/); });
});

test('reader and complete edition start with all 36 principles and retain provenance', () => {
  for (const filename of ['index.html','complete.html']) {
    const html = fs.readFileSync(path.join(book,filename),'utf8');
    assert.ok(html.indexOf('id="guiding-principles"') < html.indexOf('id="frontmatter"'));
    assert.equal((html.match(/class="principle-item(?: principle-core)?"/g)||[]).length,36);
    for (const motto of ['舍小就大','攻彼顾我','入界宜缓','不得贪胜']) assert.ok(html.includes(motto));
    assert.ok(html.includes('https://travelstocks.github.io/MESSI-10-Trading-System/'));
    assert.ok(html.includes('https://github.com/TravelStocks/'));
  }
});

test('catalog search data and no-script fallback include the new book destinations', () => {
  const catalog = JSON.parse(fs.readFileSync(path.join(root,'catalog.json'),'utf8'));
  const html = fs.readFileSync(path.join(root,'index.html'),'utf8');
  const embedded = JSON.parse(html.match(/<script id="catalog-data" type="application\/json">([\s\S]*?)<\/script>/)[1]);
  assert.deepEqual(embedded,catalog);
  for (const url of ['book/index.html#guiding-principles','book/complete.html']) {
    assert.equal(catalog.filter(c=>c.url===url).length,1);
    assert.ok(html.includes(`href="${url}"`));
  }
});
