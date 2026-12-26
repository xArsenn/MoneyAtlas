# Browser checks · 浏览器测试

Run from the repository root with Node.js and Playwright installed. The website itself has no runtime dependencies.

在仓库根目录运行。测试需要 Node.js 和 Playwright，浏览网站无需安装这些工具。

```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium
node tests/smoke.cjs
```

To use an existing Chrome installation, set CHROME_CHANNEL to chrome. 如使用已有 Chrome，可将环境变量 CHROME_CHANNEL 设为 chrome。

The first run passed in Chrome at 390 and 1280 CSS pixels. Both languages covered all five steps, signed amounts, ledger row counts, glossary search, return navigation, replay and play/pause controls.

首批在 Chrome 的 390 与 1280 像素视口测试通过，覆盖双语五步、金额正负、账簿行数、词条查找与返回、重播及播放暂停按钮。