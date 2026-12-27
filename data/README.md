[Home](../README.md) · [简体中文](README.zh-CN.md)

# Open data · 1.0.0

Apply an amount in Ledger lab or adjust the sliders in History, then select CSV or JSON. Exports are built locally and work offline. All values are synthetic. No bank accounts are connected. External references require internet access.

| Example | Input | Check |
| --- | --- | --- |
| [Same bank](same-bank.json) | USD 10,000 | Neither bank’s reserves change |
| [Interbank](interbank.json) | USD 10,000 | A loses 10,000 in reserves and B gains 10,000 |
| [Netting](netting.json) | USD 100, 80, 60 | A pays 40 and B and C each receive 20 |

## Format

JSON contains an array of objects. CSV uses UTF-8 with BOM, comma delimiters, CRLF and a matching header. Both languages yield the same data. Amounts are whole US dollars. Use the [JSON Schema](schema.json) for structure and [tests](../tests/README.md) for cross-row checks.

Each row includes schema_version, dataset (ledger or netting), currency (USD), origin (synthetic) and source (model documentation). The source describes the mechanism. Amounts come from the reader or the model. Each file represents one simulation.

## Ledger

One row per entity and account, 20 rows in total. The scenario is same_bank or interbank. Read payment (1 to 30,000) once per file. The entity codes are buyer, supplier, bank_a, bank_b and fed. Labels are entity_zh, entity_en, account_zh and account_en.

- category identifies assets (A), liabilities (L) and equity (E).
- debit and credit are nonnegative. For assets, change equals debit minus credit. Reverse the sign for liabilities and equity.
- opening + change = closing. Balance debits and credits per entity. Summing across entities counts a payment repeatedly.

## Netting

One row per bank. Each bank owes its creditor the amount due. Subtract due from incoming to get net. Positive positions receive and negative positions pay. Read gross_total and net_payable_total once per file. Run this example from the repository root.

```python
import json
from pathlib import Path

rows = json.loads(Path("data/netting.json").read_text(encoding="utf-8"))
assert sum(r["net"] for r in rows) == 0
assert sum(r["due"] for r in rows) == rows[0]["gross_total"] == 240
assert sum(max(0, -r["net"]) for r in rows) == rows[0]["net_payable_total"] == 40
```

Change one net value in a copy of the sample and run the example on that copy. The first assertion should fail.