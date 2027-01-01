[English](README.md) · **简体中文**

![MoneyAtlas](assets/masthead.webp)

# MoneyAtlas 货币与资金运行图鉴

[进入首页](https://xarsenn.github.io/MoneyAtlas/#/zh/home) · [财务场景](https://xarsenn.github.io/MoneyAtlas/#/zh/tasks) · [市场目录](https://xarsenn.github.io/MoneyAtlas/#/zh/guide/20/1) · [工具](https://xarsenn.github.io/MoneyAtlas/#/zh/tools) · [更新与校核](https://xarsenn.github.io/MoneyAtlas/#/zh/changes)

从顾客付款到门店收到结算款，从出口发票到银行入账，沿着一笔钱查看指令、账簿、凭证与异常处理。正文可连续阅读，账簿和计算练习按需使用。

- [一杯 30 元的咖啡，扫码和拍卡有何不同？](https://xarsenn.github.io/MoneyAtlas/zh/coffee/)
- [德国客户付足 10 万欧元，为什么少到 25 欧元？](https://xarsenn.github.io/MoneyAtlas/zh/de-cn/)
- [银企直连超时怎么办？](https://xarsenn.github.io/MoneyAtlas/zh/connect/)
- [全球支付系统地图](https://xarsenn.github.io/MoneyAtlas/#/zh/systems/15)

目录收录 50 个市场，另有 10 个重点市场及区域指南，其中欧元区按区域介绍。企业和金额为虚构示例。银行准入、时效、监管和财税处理需要按交易实际情况复核。

## 构建和参与

直接打开 index.html 即可阅读交互版。使用 Node 24.22.3 和 npm 构建独立文章与离线版。

```sh
npm ci
npx playwright install chromium
npm run build
npm test
```

编辑 [双语内容](content/) 后运行构建。Astro 输出中英文页面，Zod 校验实务数据，Pagefind 为构建包生成索引。GitHub Pages 从根目录发布，包括生成的 zh/ 和 en/。主页与离线版使用本地双语搜索。参见[发布说明](docs/release.md)与[测试说明](tests/README.md)。

[代码 MIT](LICENSE) · [原创文章 CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [署名与插图范围](RIGHTS.zh-CN.md)
