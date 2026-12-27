[Home](../README.md) · [简体中文](card.zh-CN.md)

# 03　Why did my available credit fall before my bill changed?

An issuer can reserve credit when it approves a purchase. The charge increases your current balance when it posts. An issued statement records a balance at a particular closing date.

Fictional USD credit card · Sources checked 2026-12-27

## Follow a $240 purchase

Open Cards and choose Refund after close. Assume a $2,000 limit, $300 on the last statement and $300 outstanding. There are no other transactions, payments, fees or interest. The captured amount matches the authorisation.

| Event | Available credit | Pending hold | Current balance | Last statement |
| --- | ---: | ---: | ---: | ---: |
| Before purchase | 1,700 | 0 | 300 | 300 |
| Issuer approves | 1,460 | 240 | 300 | 300 |
| Merchant captures, before posting | 1,460 | 240 | 300 | 300 |
| Purchase posts | 1,460 | 0 | 540 | 300 |
| Cycle closes | 1,460 | 0 | 540 | 540 |
| Merchant requests refund | 1,460 | 0 | 540 | 540 |
| Refund posts | 1,700 | 0 | 300 | 540 |

**Why does available credit stay at $1,460 when the purchase posts?** A $240 hold disappears as the posted balance increases by $240. In this model subtract the current balance and holds from the limit. Subtracting the statement again would count part of the debt twice.

## Who handles the instruction?

The merchant requests issuer approval through its acquirer and the card network. Capture submits the purchase for processing. Posting to the card account, settlement between institutions and the merchant payout are separate events. This table follows the cardholder only.

## What if the merchant cancels before capture?

Choose Reversal. Once the issuer releases the hold, available credit returns to $1,700. The current balance stays at $300 throughout. Both paths end with the same available credit, but only the post-close refund path leaves a $540 statement.

These are illustrative paths. Some early refunds may appear as reversals. Check the issuer’s current information for credit availability, minimum payments and the amount due.

## Sources

- Capital One on [pending charges](https://www.capitalone.com/help-center/credit-cards/card-pending-transactions/) and [statement versus current balance](https://www.capitalone.com/learn-grow/money-management/statement-balance-vs-current-balance/).
- Stripe on [authorisation and capture](https://docs.stripe.com/payments/place-a-hold-on-a-payment-method) and [refunds and reversals](https://docs.stripe.com/refunds). These examples do not imply universal processing times.
