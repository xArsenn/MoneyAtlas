[English](README.md) · **简体中文**

<h1 align="center"><img src="assets/masthead.webp" alt="MoneyAtlas" width="100%"></h1>

**[打开网站](https://xarsenn.github.io/MoneyAtlas/#/zh/home) · [全站目录](https://xarsenn.github.io/MoneyAtlas/#/zh/explore) · [全球地图](https://xarsenn.github.io/MoneyAtlas/#/zh/systems/15) · [第二轮专题](ROADMAP.zh-CN.md#第二轮)**

一部中英双语的交互式金融图鉴，沿着资金流动的路径，讲清全球金融体系如何运转。

按 `/` 或 `Ctrl/⌘ + K` 打开搜索。试试“银企直连”“H2H”或“Fedwire”。可按专题、支付路径、汇款步骤、金融词条、基础设施筛选，按上下键选择，回车打开。阅读时点击 Aa 放大正文。搜索在本地进行，刷新后不保留关键词。

**[支付路径目录](docs/routes.zh-CN.md) · 4 个案例，9 条演示路径**

在交互版中打开“支付路径”，按地区、币种、原付款方和交易类型筛选。试试搜索“银企直联”或“退款”。

**深圳的银行说“已汇出”，纽约的供应商说“还没到账”。双方说的都可能是真的吗？**

跟随[一笔 10 万美元的汇款](cases/wire.zh-CN.md)，翻开企业和银行的账簿。沿途留意三个不同的时点——付款指令送达、银行之间完成结算、供应商账户入账。

**案例 02 · [20 笔供应商付款，1 笔状态未知](cases/suppliers.zh-CN.md)**

打开首页的“企业付款”案例，比较网银、批量文件和银企直联，查证原单并核对流水。

**案例 03 · [刷卡后额度已降，为什么账单没变？](cases/card.zh-CN.md)**

打开首页的“银行卡”案例，改变消费金额，比较正常入账、授权撤销与出账后退款。

**案例 04 · [付给供应商 1 万美元，哪家银行的准备金会变？](cases/ledger.zh-CN.md)**

打开“账簿实验室”，切换同行与跨行，逐家查看五套账簿的借贷分录。

**金融文明 01 · [纽约清算所为什么要传递空白小票？](cases/clearing.zh-CN.md)**

核对 1910 年报告里的小票样式，再拖动三笔金额，尝试把 240 美元的应付款轧差为 40 美元。

**[开放数据 · 字段与示例](data/README.zh-CN.md)**

在账簿实验室应用金额，或在金融文明中拖动滑块，即可下载当前结果的 CSV 和 JSON。

## 运行交互版

[项目结构](docs/architecture.md) · [汇款成本比较](compare.html)

从 GitHub 下载仓库 ZIP 并解压，保留完整目录，双击 [index.html](index.html)。无须安装软件、启动服务器或注册账户。右上角可以切换语言。

试着在[汇款第 04 步](https://xarsenn.github.io/MoneyAtlas/#/zh/wire/4)展开账簿，比较两条记录，点开 Fedwire 词条再返回。此时，要确认供应商已收款，你还缺哪份凭证？

[分批计划](ROADMAP.zh-CN.md) · [测试方法](tests/README.md) · [离线打包与发布检查](docs/release.md)

## 使命

从读者熟悉的交易出发，把每一步讲清楚。谁做了决定？传递了什么信息？谁的账户余额变了？

## 愿景

让读者从银行流水中的一行记录出发，追溯背后的金融机构与制度，查证原始资料，比较完成同一笔支付的不同方案。

## 第一期导读

| 想了解什么 | 从这里开始 |
| --- | --- |
| 跨境汇款如何完成 | [案例 01 · 从深圳到纽约](cases/wire.zh-CN.md) |
| 查找主题或补充选题 | [图鉴目录](docs/map.zh-CN.md) |
| 网站的徽标、视觉与交互设计 | [品牌标志与设计规范](docs/design.zh-CN.md) |
| 核对资料或贡献案例 | [贡献指南](CONTRIBUTING.zh-CN.md) |

## 授权与署名

[代码 · MIT](LICENSE)　｜　[原创文章 · CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.zh-hans)　｜　[适用范围与图像说明](RIGHTS.zh-CN.md)

当前提供跨境汇款、企业付款、信用卡消费与转账记账四个模拟案例。页面使用根据选定徽章制作的横版衍生图。
