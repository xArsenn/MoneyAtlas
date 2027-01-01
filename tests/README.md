# Browser checks · 浏览器测试

Run from the repository root with Node.js and Playwright installed. The website itself has no runtime dependencies.

在仓库根目录运行。测试需要 Node.js 和 Playwright，浏览网站无需安装这些工具。

```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium
node tests/smoke.cjs
```

To use an existing Chrome installation, set CHROME_CHANNEL to chrome. 如使用已有 Chrome，可将环境变量 CHROME_CHANNEL 设为 chrome。

The first run passed in Chrome at 390 and 1280 CSS pixels. Both languages covered all five steps, signed amounts, ledger row counts, glossary search, return navigation and all steps on one page.

首批在 Chrome 的 390 与 1280 像素视口测试通过，覆盖双语五步、金额正负、账簿行数、词条查找与返回、全流程连续阅读。

Batch 02 also checks the masthead image, footer credits and mobile layout with the licence expanded. 第二批增加了横版图像解码、页脚署名与许可展开后的移动端布局检查。

After packaging, set OFFLINE=1 to repeat the checks against the single HTML file without network access. 打包后设置环境变量 OFFLINE=1，可在断网模式下复测离线版。

Batch 03 checks the 20-item total, three channels, three outcomes, blocked resubmission and expanded panels across language changes. 第三批测试覆盖 20 笔明细、三种渠道、三种结果、重付拦截和语言切换时的面板状态。

Batch 04 tests each card snapshot for three amounts and three paths, manual reset, layout and language switching. 第四批检查三档金额与三条路径的逐步余额、手动重置、排版和语言切换。

Batch 05 verifies four combined filters, zero results, reset, cross-language search, source links, retained filters and seven destinations. 第五批检查四项组合筛选、空结果、重置、跨语言检索、来源链接、筛选保留及七个演示入口。


Batch 06 · Run `node tests/guide.cjs
node tests/motion.cjs
node tests/ledger.cjs` to check both paths for every whole dollar from 1 to 30,000 and six invalid inputs. Browser checks include 04A and 04B. 第六批覆盖两条路径的全部整数金额及六个无效输入，浏览器测试含 04A 与 04B。

Batch 07 · Run `node tests/clearing.cjs` to verify all 151³ input combinations. Browser checks include the ticket, equal cycle, zero gross, language switching and ledger navigation. 第七批核对全部 3,442,951 种组合，浏览器检查核票、等额循环、零交易、语言切换和账簿跳转。


Batch 08 · Run `node tests/data.cjs` for field, balance, sign and fixture checks. `node tests/data.cjs --generate` intentionally regenerates all three JSON samples. Browser checks read downloaded files in both formats. 第八批核对字段、借贷、净额与三份样例。加 --generate 会重写样例。浏览器测试实际下载并读取两种格式。


Round two · Run `node tests/systems.cjs` in addition to the smoke suite. Repeat with OFFLINE=1 after packaging. Tests cover chapter URLs, both languages, calculator outputs, all nine markers and paired selectors. 第二轮在原有测试外新增专题测试。打包后设置 OFFLINE=1 复测深层链接、双语、计算结果、九个点位和系统对比。


## Batch 17 · 阅读与检索

Run `node tests/discover.cjs` with the smoke and systems suites. Repeat with OFFLINE=1 after packaging. Check 117 targets, Chinese and English aliases, mixed-language queries, filters, keyboard navigation, browser Back, saved font size and the empty state. When extending the index, update the group counts and navigation checks together.

在原有测试之外运行 `node tests/discover.cjs`，打包后设置 OFFLINE=1 复测。覆盖 117 个入口、中英文别名、组合关键词、分类、键盘、浏览器返回、字号记忆与空结果。扩展目录时一并更新分类计数和跳转检查。

## Node checks · 无浏览器测试

```sh
node tests/guide.cjs
node tests/motion.cjs
node tests/ledger.cjs
node tests/clearing.cjs
node tests/data.cjs
node tests/compare.cjs
node scripts/package.cjs
```

## Edition 26 · 集成检查

Run `node scripts/package.cjs` and `OFFLINE=1 node tests/guide.cjs`. The Node suite uses simulated DOM elements and rejects automatic step changes. It checks links, calculations, state and both continuous views. Browser tests are separate.

执行离线打包后运行 `OFFLINE=1 node tests/guide.cjs`。该测试验证双语内容、计算、收藏和两种视图的连续阅读，检查是否有意外的定时跳转。另行在桌面和移动浏览器检查布局、表单、段落定位和键盘导航。
