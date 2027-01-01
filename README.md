**English** · [简体中文](README.zh-CN.md)

<h1 align="center"><img src="assets/masthead.webp" alt="MoneyAtlas" width="100%"></h1>

**[Visit MoneyAtlas](https://xarsenn.github.io/MoneyAtlas/#/en/home) · [Explore](https://xarsenn.github.io/MoneyAtlas/#/en/explore) · [World map](https://xarsenn.github.io/MoneyAtlas/#/en/systems/15) · [Round two](ROADMAP.md#round-two)**

An interactive atlas of how money moves through the global financial system, in English and Chinese.

Press `/` or `Ctrl/⌘ + K` to search the bilingual index. Try “H2H”, “银企直连” or “Fedwire”. Filter by studies, routes, wire steps, glossary, infrastructure or guides. Move with the arrow keys and press Enter to open a result. Use Aa to enlarge text. Queries stay in memory until reload.

Edition 26 brings nine chapters into one bilingual edition. Open the chapter strip on the home page or search the 117 entries. The eight interactive examples have separate balance and process views. Each view opens with an overview and shows the entire sequence on one page. Saved places work in both languages on this browser. Amounts are excluded.

Use the [offline build instructions](docs/release.md) to package the atlas, including the transfer calculator, as a single HTML file. Sources and optional rate refreshes need a connection.

Chapters 23–26 cover international accounts, four calculators, five treasury decisions and a 16-node network. Try reducing the morning inflow in the liquidity calculator. The projected closing balance can stay positive even when a noon payment needs funding.

Chapters 18–22 include a monetary timeline, bank balance changes, a 50-market directory and eight business and personal payment cases. Search for “Bretton Woods”, “Nostro” or “ACH”.

**[Payment routes](docs/routes.md) · 4 cases, 9 walkthroughs**

Open Routes to filter by region, currency, original payer and transaction type. Try “H2H” or “refund”.

**A bank in Shenzhen says “sent.” A supplier in New York says “nothing yet.” Can both be right?**

[Follow a $100,000 payment](cases/wire.md) through the books of the companies and banks involved. Look for three different events along the way — delivery of an instruction, settlement between banks and credit to the supplier.

**Case 02 · [Twenty suppliers and one missing receipt](cases/suppliers.md)**

Open the Business case on the homepage to compare online entry, file upload and direct connectivity, then check the order against the statement.

**Case 03 · [Why did my available credit fall before my bill changed?](cases/card.md)**

Open the Cards case on the homepage to vary the amount and compare a purchase, a reversal and a refund after statement close.

**Case 04 · [Which bank’s reserves change when a buyer pays $10,000?](cases/ledger.md)**

Open Ledger lab to switch between same-bank and interbank payments and inspect five sets of books.

**Financial history 01 · [Why pass a blank ticket at the New York Clearing House?](cases/clearing.md)**

Examine a ticket documented in 1910, then vary three obligations to see how $240 can settle for $40.

**[Open data · Fields and examples](data/README.md)**

Apply an amount in Ledger lab or move the sliders in History. Download the current results as CSV or JSON.

## Run the interactive edition

Download the repository as a ZIP, extract it and open [index.html](index.html) in a browser. Keep the full directory structure. No installation, server or account is required. Select EN in the upper right.

Open the ledger at step 04. Compare the two entries, then visit the Fedwire entry and return to the walkthrough. What evidence would you still need before marking the invoice paid?

[Project structure](docs/architecture.md) · [Transfer calculator](compare-en.html) · [Release plan](ROADMAP.md) · [Test instructions](tests/README.md) · [Offline packaging and release checks](docs/release.md)

## Mission

Help people understand money by following transactions they recognise. For every step, show who made a decision, what information changed hands and whose balance changed.

## Vision

Build a bilingual reference where a reader can travel from one line on a bank statement to the institutions behind it, check the evidence and compare ways to make the same payment.

## Explore the first edition

| If you want to… | Start here |
| --- | --- |
| Understand a cross-border wire | [Case 01 · Shenzhen to New York](cases/wire.md) |
| Find a topic or propose a missing one | [Atlas map](docs/map.md) |
| See how the site will look and work | [Brand mark and design notes](docs/design.md) |
| Check a claim or contribute a case | [Contributor guide](CONTRIBUTING.md) |

## Licensing and credit

[Code · MIT](LICENSE) · [Original articles · CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Scope and artwork](RIGHTS.md)

Four exercises cover wires, supplier payments, card purchases and transfer accounting. The masthead is an adaptation of the selected emblem.
