[Home](../README.md) · [简体中文](routes.zh-CN.md)

# Payment routes

Open Routes in the interactive edition. Select United States, USD, Business and Cross-border wire. Only 01 should remain. Change USD to CNY to see an empty result. This means no matching example is indexed. Reset filters to see the full collection.

| ID | Example region | Original payer | Currency | Walkthrough |
| --- | --- | --- | --- | --- |
| 01 | Mainland China → United States | Business | USD | [Shenzhen to New York](../cases/wire.md) |
| 02A | Mainland China | Business | CNY | [Online banking](../cases/suppliers.md) |
| 02B | Mainland China | Business | CNY | [Batch file](../cases/suppliers.md) |
| 02C | Mainland China | Business | CNY | [Host-to-host](../cases/suppliers.md) |
| 03A | US (assumed) | Individual | USD | [Purchase](../cases/card.md) |
| 03B | US (assumed) | Individual | USD | [Reversal](../cases/card.md) |
| 03C | US (assumed) | Individual | USD | [Post-close refund](../cases/card.md) |
| 04A | United States | Business | USD | [Same-bank transfer](../cases/ledger.md) |
| 04B | United States | Business | USD | [Interbank transfer](../cases/ledger.md) |

## Reading results

- Region matches either endpoint. Currency refers to the transaction. Refunds retain the original purchaser as payer.
- Entries 02A–C compare submission channels for one batch. Entries 03A–C explore three outcomes for one card payment. 04A and 04B compare two settlement paths. Nine entries cover four cases.
- Search either language. Every space-separated term must match. Switching languages and returning via Routes retain filters until reload.
- Sources reviewed 2026-12-27. Examples imply no product availability or fees. Rule effective dates do not apply. Expand Sources and dates to open references online.

## Maintenance

[Catalogue records](../routes.js) load offline. Each has a stable ID, regions, currency, original payer, type, bilingual title and summary, source references, review date and effective date. Verify the target page and variant and add tests when extending the list. Keep review dates distinct from regulatory effective dates.
