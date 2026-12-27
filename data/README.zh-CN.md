[首页](../README.zh-CN.md) · [English](README.md)

# 开放数据 · 1.0.0

在账簿实验室应用金额，或在金融文明调整滑块，然后选择 CSV 或 JSON。文件在浏览器本地生成，离线也能下载。全部数字均为教学模拟，未接入银行账户。在线参考链接需联网。

| 可直接读取的样例 | 输入 | 可复核的结果 |
| --- | --- | --- |
| [同行](same-bank.json) | 10,000 美元 | 两行准备金均不变 |
| [跨行](interbank.json) | 10,000 美元 | A 行准备金减少 10,000，B 行等额增加 |
| [多边轧差](netting.json) | 100、80、60 美元 | A 净付 40，B 和 C 各净收 20 |

## 文件格式

JSON 是对象数组。CSV 采用 UTF-8 BOM、逗号与 CRLF 换行，首行为相同字段名。两种语言下载的字段和数值相同。所有金额均为整数美元。用 [JSON Schema](schema.json) 检查结构，用 [测试](../tests/README.md) 核算跨行关系。

每行带有 schema_version（格式版本）、dataset（ledger 或 netting）、currency（USD）、origin（synthetic）与 source（模型说明链接）。source 指向案例与机制资料，示例金额由读者或模型提供。每个文件只含一次模拟。

## 账簿 · ledger

每个主体的每个科目占一行，共 20 行。scenario 为 same_bank 或 interbank。payment 为本次付款，1 至 30,000，每行重复，只读取一次。entity 区分 buyer、supplier、bank_a、bank_b 和 fed。entity_zh、entity_en、account_zh 和 account_en 给出双语主体及科目名。

- category 为资产 A、负债 L 或权益 E。
- debit 与 credit 分列非负借贷额。资产变动 change 等于借减贷，负债与权益相反。
- opening + change = closing。按主体核对借贷相等。跨主体累加会重复计算同一笔付款。

## 轧差 · netting

每行是一家银行。bank 欠 creditor 的金额为 due，另有应收 incoming。net 等于应收减应付，正数收款，负数付款。gross_total 和 net_payable_total 是全组总额，各取一次。以下示例从仓库根目录运行。

```python
import json
from pathlib import Path

rows = json.loads(Path("data/netting.json").read_text(encoding="utf-8"))
assert sum(r["net"] for r in rows) == 0
assert sum(r["due"] for r in rows) == rows[0]["gross_total"] == 240
assert sum(max(0, -r["net"]) for r in rows) == rows[0]["net_payable_total"] == 40
```

更改 netting.json 的副本中任一 net 数值，第一条断言应失败。