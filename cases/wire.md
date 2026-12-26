[Home](../README.md) · [简体中文](wire.zh-CN.md)

# 01　Sent in Shenzhen. Why hasn’t it arrived in New York?

**Both companies can be right.** The debit on the sender’s statement shows that its deposit has fallen. The supplier sees the increase when its own bank posts the credit.

Mainland China → United States · USD · Sources checked 2026-12-27

## Open four ledgers

Assume the Shenzhen company already holds $100,000. Its bank has sufficient dollars on deposit at a US correspondent. The correspondent and the receiving bank are distinct direct Fedwire participants. We leave out fees and currency conversion. These steps illustrate one logical sequence. Actual routing and posting times vary.

| Step | What happens | Selected balance change in USD |
| --- | --- | ---: |
| 01 Order | The company submits an order over a direct bank connection. No debit has posted yet. | Payer’s deposit 0 |
| 02 Instruction | The sending bank checks the order, debits the payer and sends a Swift instruction. | Payer’s deposit −100,000 |
| 03 Correspondent | The correspondent debits the sending bank’s dollar deposit. | Sending bank’s deposit −100,000 |
| 04 Settlement | The correspondent initiates a Fedwire payment. The Federal Reserve posts both entries. | Correspondent −100,000, receiving bank +100,000 |
| 05 Credit | The receiving bank completes its checks and credits the supplier. | Supplier’s deposit +100,000 |

The sending bank, correspondent, Federal Reserve and receiving bank keep separate books. The table shows selected balances. Adding the rows would misstate the cost of the payment.

## What makes the cross-border payment possible?

Look at step 03. The sending bank already has a dollar deposit in the United States. That deposit is an asset for the sending bank and a liability for the correspondent. Under their agreement the correspondent can draw on it to pay another bank domestically.

[Swift’s explanation of its role](https://www.swift.com/about-us/who-we-are) clarifies step 02. Swift carries instructions and the participating institutions move the funds. [The Federal Reserve’s Fedwire overview](https://www.federalreserve.gov/paymentsystems/fedfunds_about.htm) explains why the interbank transfer in step 04 is final once processed.

## Pause at step 04

Can you tell the supplier that its account has been credited?

**Not yet.** Step 04 establishes settlement between banks. To verify step 05, look for credit confirmation from the receiving bank or an entry on the supplier’s statement. If a status simply says “sent”, first identify which event it refers to.
