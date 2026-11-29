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
  home.href = 'https://travelstocks.github.io/MESSI-10-Trading-System/#mode-allocation';
  home.textContent = '核对现行四类模式';
  home.style.color = '#145b49';
  const catalog = document.createElement('a');
  catalog.href = 'https://travelstocks.github.io/MESSI-10-Trading-Library/';
  catalog.textContent = '资料分类目录';
  catalog.style.cssText = 'margin-left:20px;color:#145b49';
  const allocation = document.createElement('p');
  allocation.dataset.currentModeAllocation = '2026-11-28';
  allocation.style.margin = '0 0 6px';
  allocation.textContent = '现行模式侧重：题材第一波主升二阶段连板龙50%（最熟悉），龙头二波30%、抱团龙15%（第二熟悉方向，合计45%），补涨三板龙5%。主升与二波、抱团合计近似对半；侧重不是账户仓位、交易频次或收益配额。旧“唯一主模式／二波非主模式”分类仅供历史对照，买卖点与风控另按现行规则执行。';
  notice.append(text, allocation, home, catalog);
  main.prepend(notice);
})();
