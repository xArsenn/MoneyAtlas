**English** · [简体中文](README.zh-CN.md)

![MoneyAtlas](assets/masthead.webp)

# MoneyAtlas

[Open the atlas](https://xarsenn.github.io/MoneyAtlas/#/en/home) · [Scenarios](https://xarsenn.github.io/MoneyAtlas/#/en/tasks) · [Market directory](https://xarsenn.github.io/MoneyAtlas/#/en/guide/20/1) · [Tools](https://xarsenn.github.io/MoneyAtlas/#/en/tools) · [Source register](https://xarsenn.github.io/MoneyAtlas/#/en/changes)

Follow money from a customer’s phone to a merchant payout or from a supplier invoice to settlement and reconciliation. The bilingual site combines continuous articles, worked examples and optional interactive ledgers.

- [One coffee paid by QR or tap](https://xarsenn.github.io/MoneyAtlas/en/coffee/)
- [A German invoice €25 short in Shenzhen](https://xarsenn.github.io/MoneyAtlas/en/de-cn/)
- [Recovering a partially accepted bank file](https://xarsenn.github.io/MoneyAtlas/en/connect/)
- [Explore the payment systems map](https://xarsenn.github.io/MoneyAtlas/#/en/systems/15)

The directory covers 50 markets. Ten detailed profiles include the euro area as a regional unit. Examples are fictional. Verify bank eligibility, current rules, cutoffs and tax or accounting treatment independently.

## Build and contribute

Open index.html directly for the interactive reader. With Node 24.22.3 and npm, rebuild static articles and offline distribution.

```sh
npm ci
npx playwright install chromium
npm run build
npm test
```

Edit [paired content](content/) and run the build. Astro renders both languages, Pagefind indexes the distribution and Zod validates practice records. GitHub Pages serves the root, including generated zh/ and en/ directories. The root and single-file edition use a local bilingual search index. See [release checks](docs/release.md) and [tests](tests/README.md).

[Code · MIT](LICENSE) · [Original writing · CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Attribution and artwork](RIGHTS.md)
