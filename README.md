# MESSI-10 交易资料库

独立资料站承载完整战略、学习材料、案例、模型和历史复盘。每日执行摘要位于 [交易主手册](https://travelstocks.github.io/MESSI-10-Trading-System/)。

- `index.html`、`catalog.json`：分类与检索入口。
- `book/`：2026-12-06 五仓库合编电子书。卷首为十二层三十六条指导思想，接20章正文、知识与案例附录、来源清单及PDF打印版；现行执行仍以交易主手册为准。
- `handbook/`：迁移自 2026-11-28 的完整版本（原仓库提交 `57a1b4160add9f776dd790328ca000ef61e7fac7`）。保留原目录结构、图片、数据、工具、原文和回归测试。
- `handbook/life-strategy/`：战略、五级风险规则与准入核验。
- `handbook/index.html`：完整历史手册，包含规则演变与旧版参数。现行模式以主站摘要为准，现行风险以完整战略风险章为准。

## 数据与兼容

两个站点同属 travelstocks.github.io，原学习进度与核验记录使用相同 localStorage 键；只在同一浏览器、同一来源内共享。买前四问不持久化。

主站旧深链接保留跳转。此仓库的原目录及文件名不随展示标题改动，避免打断历史案例与数据路径。

完整历史内容测试：在 `handbook/` 运行 `node --test tests/*.test.cjs`。资料目录新增与更新后须核对本地文件、锚点与图像。

现行模式侧重（2026-11-28）：主升二阶段连板龙50%、龙头二波30%、抱团龙15%、补涨三板龙5%。这是模式侧重，不是账户仓位；原始文档、行情数据和历史规则保留原文，用版本旁注区分。`archive-context.js` 为资料页提供统一的现行提示。

修改 `catalog.json` 后运行 `node scripts/sync-catalog.cjs`，同步首页内嵌数据与无脚本目录。

`handbook/index.html#mode-focus-priority` 为现行四模式执行摘要。原混排模块完整保存在 `handbook/history/mode-budgets-2026-11-22.html`，旧确认分档与共用额度不再占据当前摘要；历史页仅供追溯，不用于下单。

这是个人研究与执行纪律归档，不是投资建议、收益保证或对第三方业绩的独立审计。
