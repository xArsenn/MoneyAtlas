# Browser checks · 浏览器测试

Use Node.js 24.22.3. Run from the repository root. 网站阅读无需安装开发依赖。

```sh
npm ci
npx playwright install chromium
npm run build
npm test
```

Run individual checks with node tests/practice.cjs or node tests/globe.cjs. Set CHROME_CHANNEL=chrome for a locally installed Google Chrome. See [offline checks](../docs/release.md).
