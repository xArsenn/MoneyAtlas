# MoneyAtlas · 项目结构 / Project structure

[中文首页](../README.zh-CN.md) · [English](../README.md)

三个 HTML 入口保留原网址。直接打开 index.html 即可使用，发布到 GitHub Pages 时保留相对目录。
The three root HTML files are stable entry points. No bundler or server is required.

| Directory | 职责 | Responsibility |
| --- | --- | --- |
| src/field | 双语专题、市场目录和情境练习 | Bilingual guides, market directory and exercises |
| src/core | 首页、搜索、路由、语言切换 | Home, search, hash navigation and language |
| src/payments | 汇款、企业支付、银行卡和支付路径 | Payment walkthroughs and route catalogue |
| src/accounting | 账簿、清算、导出 | Ledger, netting and exports |
| src/systems | 金融体系、地图与模拟 | Financial systems, maps and simulations |
| src/compare | 双语计算器共用的费率、公式和界面逻辑 | Shared illustrative transfer quotes and rendering |
| src/styles | 主站与计算器样式 | Atlas and calculator stylesheets |
| assets | 插画与标识 | Artwork |
| cases / docs | 案例、资料与设计规范 | Case studies and reference material |
| data | 导出示例与 JSON 规范 | Fixtures and export schema |
| scripts / tests | 离线打包、回归测试 | Packaging and regression checks |

## 新增内容 / Adding features

1. 业务逻辑放在对应功能目录。主站按 index.html 中的 defer 顺序加载，atlas.js 最后执行。Add feature scripts before the core renderer in index.html. Classic scripts share global scope.
2. 新增双语入口时同步维护 src/core/discover.js 中的搜索和路由。Keep both languages and deep links in sync.
3. 计算器使用独立页面。修改模拟费率时同步核对两种语言的计算说明。Update both method descriptions when sample assumptions change.
4. 发布前按 [测试说明](../tests/README.md) 和 [发布检查](release.md) 检查。Run the regression suite and package the offline edition before release.
