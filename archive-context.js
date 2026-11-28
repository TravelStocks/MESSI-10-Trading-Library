(() => {
  const main = document.querySelector('main') || document.body;
  const notice = document.createElement('aside');
  notice.setAttribute('aria-label', '资料版本与返回入口');
  notice.style.cssText = 'font:14px/1.7 sans-serif;color:#334b47;background:#eff5f2;border:1px solid #c9d9d2;padding:12px 16px;margin:12px 0 24px;max-width:100%;box-sizing:border-box';
  const archived = /\/handbook\/(?:index\.html)?$/.test(location.pathname);
  const text = document.createElement('p');
  text.style.margin = '0 0 4px';
  text.textContent = archived
    ? '2026-11-28 完整手册归档：保留历史演进与旧版参数，不代表所有旧规则同时有效。现行模式看主手册，五级风控以人生战略风险章为准。'
    : '完整学习与复盘资料。案例是历史观察，不是收益保证；涉及旧模式或旧仓位时，以当前主手册及五级风控为准。';
  const home = document.createElement('a');
  home.href = 'https://travelstocks.github.io/MESSI-10-Trading-System/';
  home.textContent = '返回当前交易手册';
  home.style.color = '#145b49';
  const catalog = document.createElement('a');
  catalog.href = 'https://travelstocks.github.io/MESSI-10-Trading-Library/';
  catalog.textContent = '资料分类目录';
  catalog.style.cssText = 'margin-left:20px;color:#145b49';
  notice.append(text, home, catalog);
  main.prepend(notice);
})();
