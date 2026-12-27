[Home](../README.md) · [简体中文](ledger.zh-CN.md)

# 04 · Which bank’s reserves change when a buyer pays $10,000?

Both parties have recorded a $30,000 invoice. The buyer banks at A and pays $10,000 today. Open Ledger lab, hold the amount fixed and change only where the supplier banks.

| Books (USD) | 04A · Both at A | 04B · Supplier at B |
| --- | --- | --- |
| Buyer | Deposit 50,000 → 40,000, payable 30,000 → 20,000 | Same |
| Supplier | Deposit 10,000 → 20,000, receivable 30,000 → 20,000 | Same |
| Bank A | Buyer deposit falls, supplier deposit rises equally, reserves stay at 60,000 | Buyer deposit falls, reserves 60,000 → 50,000 |
| Bank B | No entry, reserves stay at 40,000 | Reserves 40,000 → 50,000, supplier deposit rises |
| Federal Reserve | No entry | Debit A’s reserve account and credit B’s by 10,000 each |

The buyer’s deposit is an asset to the buyer and a liability to A. When the buyer credits its deposit asset, A debits its deposit liability. With both customers at A, the bank can complete the transfer on its own books. Across banks, B takes on a larger deposit liability and receives an equal amount in reserves. Combined reserves remain $100,000.

**Try $30,000.** The payable and receivable both reach zero. The supplier exchanges one asset for another. Collecting the invoice generates no second sale.

## Scope and sources

These independent US examples place the supplier’s opening deposit at different banks and adjust other liabilities accordingly. Both banks settle directly through Fedwire in 04B. The model compares opening and fully posted balances, omitting fees, transit items and netting. All figures are fictional. Sources for on-us payments and Fedwire respectively, reviewed 2026-12-27.

- [BIS · Working Paper 1259](https://www.bis.org/publ/work1259.htm)
- [Federal Reserve · Fedwire Funds Service](https://www.federalreserve.gov/paymentsystems/fedfunds_about.htm)
