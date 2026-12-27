[Home](../README.md) · [简体中文](suppliers.zh-CN.md)

# 02　Twenty suppliers and one missing receipt

**Hold the payment and trace the original instruction.** A response can go missing after execution. A new order for the same invoice could pay the supplier twice.

Mainland China · CNY · Fictional exercise · Sources checked 2026-12-27

Batch B-017 totals CNY 202,800. Debits for P-001 through P-019 match CNY 190,000. P-020 accounts for the remaining CNY 12,800. Open Business in the interactive edition. Try resubmitting, then check the original order and match the statement. The exercise never connects to a bank.

## Three ways to submit the same instruction

| Channel | Initiation and approval in this example | Evidence for finance |
| --- | --- | --- |
| Portal | An operator enters details. A reviewer checks account and amount against the approval. | Match the bank reference from the order screen to the statement. |
| Upload | An operator uploads the file. A reviewer checks version, all 20 rows and total. | Locate row 20 in the file report and check that item. Avoid resending the batch. |
| Host-to-host | The company approves and signs under its mandate. The system transmits the instruction. | Retain the log, query the original ID and link the bank reference to the payable. |

The bank posts the debit in each route. Acceptance, debit and beneficiary credit require distinct evidence. For a consolidated debit, use the bank’s item report to link the statement to individual orders. Matching on amount alone can mislead.

## Review outcomes

| Bank result | Payer statement | Decision in this exercise |
| --- | --- | --- |
| Executed | REF-7020 matches a 12,800 debit | Block resubmission. Matched total reaches 202,800. Confirm recipient credit separately. |
| Final rejection with no further execution | No matching debit | Record the reason. Rule out pending orders and correct the details. If still payable, link a replacement and seek fresh approval. |
| Pending | No debit yet | Keep on hold. Assign an owner, schedule the next check and escalate after the agreed interval. |

Conflicting results require manual review with the bank. Keep the payable ID, batch and row, original instruction, bank reference, masked accounts, amount, currency, timestamp, owner and decision. Check the actual duplicate protection rules and expiry window before considering retries.

## How systems overlap

Cloud connectivity concerns hosting and operations. SaaS can supply the payment interface. A multi-bank treasury system consolidates accounts and responses. Check who can change beneficiaries, who controls signing credentials, which payments need bank approval and who reviews exceptions. Use a test order to distinguish application approval from bank authorisation.

## Evidence boundaries

[Bank of China, product features 1 and 3](https://www.bankofchina.com/ebanking/bocnet_cb/202611/t20261130_25708439.html) describes messages, files and transaction data retrieval. The [HSBCnet upload guide](https://www.hsbcnet.com/-/media/hsbcnet/client-transition/hsbcnet-file-upload-guide.pdf#page=5) illustrates validation, authorisation and tracking. IDs, roles, statuses and controls here are illustrative. Follow the actual service agreement and bank response.
