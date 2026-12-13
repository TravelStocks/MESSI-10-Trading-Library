const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const puppeteer = require('puppeteer-core');

const fixture = '<section id="learning-progress"><h2>第 3/4 段：成长期初段</h2>' +
  '<p>新周判断</p><ol><li aria-current="step">成长期</li></ol>' +
  '<div class="learning-evidence"><div><h3>进步</h3><p>按计划</p></div>' +
  '<div><h3>卡点</h3><p>未执行</p></div></div><p class="practice">继续核对</p></section>';

async function main() {
  const browser = await puppeteer.launch({
    executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true
  });
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    const url = pathToFileURL(path.join(__dirname, '../index.html')).href + '#learning-progress';
    const weeks = [
      { href: '../2026-12-07_2026-12-11/', weekPct: 0 },
      { href: '../2026-11-16_2026-11-20/', weekPct: -6 },
      { href: '../2026-11-23_2026-11-27/', weekPct: 2, equityStatus: '收盘估值' },
      { href: '../2026-11-30_2026-12-04/', weekPct: 50, conditional: true },
      { href: '../2026-09-14_2026-09-18/', weekPct: 25 }
    ];
    await page.evaluateOnNewDocument(() => { Date.now = () => Date.UTC(2027, 0, 2); });
    await page.setRequestInterception(true);
    page.on('request', request => {
      const target = request.url();
      const headers = { 'Access-Control-Allow-Origin': '*' };
      if (!target.startsWith('http')) return request.continue();
      if (target.endsWith('overview-data.json')) return request.respond({ headers, body: JSON.stringify({ weeks }) });
      if (target.includes('2026-12-14_2026-12-18')) return request.respond({ headers, body: fixture });
      return request.abort();
    });
    for (const width of [1440, 768, 390, 320]) {
      await page.setViewport({ width, height: 980 });
      await page.goto('about:blank');
      await page.goto(url);
      await page.waitForFunction(() => document.querySelector('.growth-phases [aria-current] em')?.textContent === '-1.33%', { timeout: 5000 });
      assert.equal(await page.$eval('.growth-phases [aria-current] .phase-rate small', e => e.textContent), '计入 3/4 周');
      assert.equal(await page.$eval('.gap-weeks > div:last-child em', e => e.textContent), '+25.00%');
      const stats = await page.$eval('#learning-progress', section => {
        const buttons = [...section.querySelectorAll('.growth-phases button')];
        const rows = buttons.map(button => {
          button.click();
          const count = section.querySelectorAll('#growth-weeks div').length;
          const fits = section.scrollWidth <= section.clientWidth + 1;
          button.click();
          return fits ? count : -1;
        });
        return {
          rows, unrated: section.querySelectorAll('.gap-weeks > div').length,
          cells: section.querySelectorAll('.week-strip i').length,
          gap: section.querySelector('.week-strip i:nth-child(2)').className,
          last: section.querySelector('.growth-phases [aria-current] strong').textContent,
          closed: section.querySelector('#growth-weeks').hidden
        };
      });
      assert.deepEqual(stats, { rows: [1, 15, 8, 4], unrated: 6, cells: 34, gap: 'no-report', last: '第 31–34 周', closed: true });
    }
    weeks.push({ href: '../2026-12-14_2026-12-18/', weekPct: 1 }, { href: '../2026-12-21_2026-12-25/' });
    await page.goto('about:blank');
    await page.goto(url);
    await page.waitForSelector('.week-strip i:nth-child(36)', { timeout: 5000 });
    assert.equal(await page.$eval('[data-asof]', el => el.textContent), '最近定位 · 第 35 周');
    assert.equal(await page.$eval('.growth-phases [aria-current] em', el => el.textContent), '+1.00%');
    assert.deepEqual(await page.$$eval('.growth-phases button b', els => els.slice(-2).map(el => el.textContent)), ['成长期', '待研判']);
    assert.deepEqual(errors, []);
  } finally { await browser.close(); }
}

main().catch(error => { console.error(error); process.exitCode = 1; });
