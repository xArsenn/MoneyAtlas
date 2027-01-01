// Each item pairs Chinese and English. # section, ! key point, @ interactive figure.
const readings = [
{
  "id": 1,
  "related": "wire/4",
  "refs": [
    "bis",
    "swift",
    "fed",
    "track"
  ],
  "name": ["跨境汇款", "Cross-border payments"],
  "title": ["深圳已扣款，纽约为什么还没收到？", "Debited in Shenzhen. Why is New York still waiting?"],
  "lead": ["买方发来 10 万美元的扣款单，卖方却说账户没动。要判断两人谁说得对，先把问题换成一句更精确的话：此刻，哪家银行欠谁多少钱？", "A buyer sends a debit advice for $100,000. The seller sees no credit. To reconcile the two statements, ask a more precise question. Which bank owes money to whom right now?"],
  "body": [
    ["#先弄清银行账户里放的是什么", "#Start with what a balance represents"],
    ["深圳买方在银行 A 有 125,000 美元。买方把这笔存款列为资产，因为它可以要求 A 付款。A 把同一笔存款列为负债，因为它有义务按约定为客户付款。这一对记录描述的是同一项权利和义务。", "The buyer in Shenzhen has $125,000 at Bank A. The deposit is the buyer’s asset because the buyer can instruct A to pay. A records a liability because it owes the balance to the buyer. Both records describe the same relationship."],
    ["如果买卖双方都在 A 开户，A 只要把对买方的负债减少 100,000，再把对卖方的负债增加 100,000。A 欠所有客户的总额没变，外部银行也无须参与。", "Suppose both firms bank at A. A can reduce what it owes the buyer by $100,000 and increase what it owes the seller by the same amount. Its total deposit liabilities are unchanged. No outside bank has to settle anything."],
    ["#为什么多出一家代理行", "#Why a correspondent enters the picture"],
    ["回到本例，卖方在纽约的银行 B 开户。A 可以改自己的账，却无权改 B 的客户账。B 如果先给卖方增加 100,000 美元可用存款，就要承担相应的付款义务。B 凭什么愿意承担？本例中，它会收到等额的联储账户资金。", "The seller actually banks at B in New York. A can change its own books but cannot post to B’s customer account. If B makes $100,000 available, it takes on an obligation to the seller. What does B receive in return? Here it receives an equal increase in its Federal Reserve balance."],
    ["假设 A 通过美国代理行 C 办理美元支付。A 在 C 有 180,000 美元存款。A 叫它 Nostro，意思是“我方存在你行的钱”。C 叫它 Vostro，意思是“你方存在我行的钱”。这是同一账户的两个视角。", "Assume A uses US correspondent C for dollars. A has $180,000 on deposit with C. A calls this its nostro, “our account with you”. C calls it a vostro, “your account with us”. Only one deposit is involved."],
    ["#跟着四本账走一遍", "#Follow the four sets of books"],
    ["下面把连续业务拆成五个时点。两家美国银行均直接参与 Fedwire，买方已持有美元，无换汇和扣费。为让每一步的借贷都能核平，暂记款用来表示银行已承担、尚未完成的付款义务。真实银行的科目名称和记账先后可能不同。", "The model separates five moments. Both US banks directly participate in Fedwire. The buyer already has dollars and there are no fees. Temporary payables represent obligations taken on but still to be discharged. Actual account names and posting sequences vary by bank."],
    ["@wire", "@wire"],
    ["#为什么看起来扣了三次", "#Why the same number appears three times"],
    ["买方的存款减少 100,000，A 存在 C 的钱减少 100,000，C 的准备金也减少 100,000。三笔减少分别属于买方、A 和 C。核对买方的现金流量，只取买方账户上的一笔 100,000 美元扣款。", "The buyer’s deposit, A’s deposit at C and C’s reserves each fall by $100,000. These assets have three different owners. To reconcile the buyer’s cash flows, count the single $100,000 debit on the buyer’s statement."],
    ["只看美联储的账，C 与 B 的余额总和从 260,000 + 40,000 变成 160,000 + 140,000，始终是 300,000。这里改变的是谁持有这笔央行货币。", "On the Fed’s books, C and B together start with $260,000 + $40,000 and finish with $160,000 + $140,000. The total stays at $300,000. Only the distribution of central bank money changes."],
    ["#停在第 4 步，财务该如何回复", "#What treasury can say at step 4"],
    ["假设 C 已确认这笔 Fedwire 转账处理完成。此时 C 与 B 之间的结算具有最终性。B 的准备金已经增加，暂记款在等待分配，卖方账户仍可能只有原来的 5,000 美元。缺少的是 B 将这笔款项归入卖方账户的证据。", "Suppose C confirms that the Fedwire transfer has been processed. Settlement between C and B is final. B has more reserves, yet its payable can still await allocation and the seller may still see only the original $5,000. The missing evidence is B’s posting to the seller."],
    ["!可以这样回复对方：“我方账户已扣款，已确认银行间结算。请贵方按金额、币种和付款参考号查询入账情况。我方同时请汇出行追踪最终贷记状态。”如果手上只有扣款单，就删去“已确认银行间结算”。", "!A precise update would read, “Our account was debited and interbank settlement has been confirmed. Please check the amount, currency and payment reference with your bank. We have asked our bank to trace the final credit.” Omit the settlement claim if all you hold is a debit advice."],
    ["Swift 报文的 UETR 可以帮助银行定位同一笔付款。它类似查询编号。要看银行依据编号返回的实际状态，以及状态指向哪一环节。收到编号本身不能证明卖方已入账。", "The UETR in a Swift payment message lets banks identify the same payment. Read the status returned against the reference and identify which event it describes. Possession of the identifier alone proves no credit."],
    ["#换掉一个条件，哪一步会消失？", "#Change one assumption and a step disappears"],
    ["假如卖方也在代理行 C 开户，C 可以直接减少对 A 的存款负债，同时增加对卖方的存款负债。没有另一家美国银行要收款，这条简化路径就用不到 C 向 B 发起的 Fedwire 转账。跨境发生在买卖双方之间，结算路径取决于账户开在哪里。", "If the seller also banks at C, C can reduce its deposit owed to A and increase its deposit owed to the seller. With no second US bank to pay, the C-to-B Fedwire leg disappears. The buyer and seller are still in different countries. The account relationships determine the settlement route."]
  ],
  "ask": ["卖方最后只查到 99,975 美元。能否断定代理行扣了 25 美元？", "The seller eventually finds a $99,975 credit. Did C necessarily deduct $25?"],
  "answer": ["只能确定净入账比指令金额少 25 美元。先匹配付款参考号和币种，再分别取得汇出金额、银行间转付金额、收款行毛入账和费用明细。若 B 收到 100,000 后自行扣了 25，就不能把差额归给 C。即使确认了扣费行，还要读合同才能判定谁承担费用。", "Only the $25 shortfall is established. Match the reference and currency, then reconcile the outgoing amount, interbank amount, gross receipt at B and fee entries. B could have received the full $100,000 and charged $25 itself. Even after identifying the charging bank, the contract determines who bears that cost."]
},
{
  "id": 2,
  "related": "systems/9",
  "refs": [
    "loans",
    "fed",
    "intra"
  ],
  "name": ["银行与信用", "Banking and credit"],
  "title": ["银行能创造存款，为什么还要揽储？", "If banks create deposits, why compete for them?"],
  "lead": ["银行发放贷款时，可以在借款人账户中直接记入一笔存款。可一旦借款人把钱付到另一家银行，放贷行就要交出对方愿意接受的结算资产。前一个动作能在行内完成，后一个动作取决于行外的安排。", "A bank can create a deposit by lending. Once the borrower pays someone at another bank, the lender must deliver an asset the other bank accepts in settlement. Creating a balance is an internal entry. Settling it depends on an external arrangement."],
  "body": [
    ["这里用同一种货币计量，只列三家银行参与的几笔业务。准备金是银行在央行账户里的资金，用来向其他银行结算。客户的存款则是商业银行欠客户的钱。", "All figures use one currency and cover selected transactions among three banks. Reserves are balances banks hold with the central bank for settlement. Customer deposits are amounts commercial banks owe their customers."],
    ["#放贷这一刻，谁变富了？", "#Who gets richer when the loan is made?"],
    ["甲银行原有准备金 20、贷款 80，合计资产 100。另一边是客户存款 90、权益 10。现在给一家企业放贷 30，直接记入企业账户。甲新增一项收回贷款的权利，同时新增一项按客户指令付款的义务。资产和负债各增加 30，权益仍为 10。", "Bank A has 20 in reserves and 80 in loans, funded by 90 of deposits and 10 of equity. It lends 30 to a firm by crediting its account. A acquires a right to repayment and takes on an obligation to pay on instruction. Assets and liabilities rise by 30 each. Equity stays at 10."],
    ["企业也一样。它多了 30 存款，同时多了 30 借款。它现在能买设备，但在忽略费用和估值变化时，这笔分录没有给它增加净资产。购买力和净财富要分开看。", "The firm gains 30 of deposits and owes 30 on the loan. It can now buy equipment, yet its net worth is unchanged before fees and valuation effects. The transaction creates spending power without creating net wealth for the borrower."],
    ["#把设备款付到另一家银行", "#Now pay a supplier at another bank"],
    ["如果供应商也在甲开户，30 只是在两户之间转移。换成乙银行，假设甲乙直接用央行准备金结算，没有其他来款，也没有日间透支。甲想支付 30，却只有 20 准备金，缺口为 10。", "If the supplier banks at A, the deposit merely changes hands. Now put the supplier at B. Assume direct settlement in reserves, no incoming payments and no intraday overdraft. A needs 30 but has only 20. The gap is 10."],
    ["假设甲先向另一家银行借 10 准备金，再付出 30。看甲的期末简表，准备金 0，贷款 110。客户存款回到 90，另有同业借款 10，权益 10。两边仍是 110。贷款留在甲，贷款创造出来的存款已经去了乙。", "Suppose A borrows 10 in reserves from another bank, then transfers 30. A now holds zero reserves and 110 in loans. It owes depositors 90 and another bank 10, with 10 of equity. Both sides total 110. A retains the loan while B now holds the new deposit liability."],
    ["!甲的存款余额回到了起点，整个银行体系的客户存款却比原先多 30。分析一家银行和分析整个体系，会得出不同的余额变化。", "!A’s deposits are back where they started, while customer deposits across the banking system are up 30. The unit of analysis changes the answer."],
    ["#这就是银行愿意为存款付息的原因之一", "#Why a bank may pay for funding"],
    ["如果有客户从他行转来稳定存款，甲通常同时得到相应的结算资金，可减少对临时融资的依赖。融资成本会影响贷款是否赚钱。即使流动性充足，借款人违约风险和资本约束仍然存在。期末准备金为零只是为说明缺口刻意设置的极端情形。", "A stable deposit transferred from another bank typically brings settlement assets with it. That can replace temporary funding. Its cost affects the profitability of the loan. Borrower default risk and capital constraints remain even with ample liquidity. Ending with zero reserves is an intentionally extreme illustration."]
  ],
  "ask": ["借款人用在乙的 8 单位存款偿还甲的贷款本金。两家银行和全体系分别发生什么？", "The borrower uses 8 of deposits at B to repay principal at A. What changes?"],
  "answer": ["乙的客户存款与准备金各减 8。甲的准备金加 8，贷款减 8，资产总额不变。两行合计，准备金只换了持有人，客户存款和贷款则各减少 8。若 8 是利息，甲不会冲减贷款本金，因此不能套用相同分录。", "B reduces deposits and reserves by 8 each. A gains 8 of reserves and removes 8 of loans. Its total assets stay constant. Combined reserves have merely moved, while loans and deposits each fall by 8. An interest payment would not reduce principal at A."]
},
{
  "id": 3,
  "related": "guide/24/4",
  "refs": [
    "intra",
    "fed",
    "pfmi"
  ],
  "name": ["日间流动性", "Intraday liquidity"],
  "title": ["日终还有 3,000 元，为什么中午的款付不出去？", "Why can a payment fail at noon when the day ends positive?"],
  "lead": ["两张资金计划，期初、总收款、总付款和期末余额完全一样。第一张需要一笔临时融资，第二张不需要。决定差别的是每笔款项何时真正可用。", "Two cash plans have identical opening cash, receipts, payments and closing cash. Only one needs a bridge. What matters is when each receipt becomes usable."],
  "body": [
    ["#排一次时间顺序", "#Put the cash flows in time order"],
    ["期初 6,000，上午收到 1,000，中午必须付 9,000，下午再收 5,000。按约定时间累加，余额依次是 6,000、7,000、−2,000、3,000。负数表示若要准时付款需要补足的资金。没有透支安排时，银行可能让整笔付款等候，实际账户未必显示负数。", "Start with 6,000, receive 1,000 in the morning, owe 9,000 at noon and collect 5,000 in the afternoon. Scheduled balances are 6,000, 7,000, −2,000 and 3,000. The negative balance measures funding needed to pay on time. Without an overdraft the entire order might wait, leaving the actual account positive."],
    ["!假设每笔钱都能自由调动，且没有最低留存余额。最低临时融资额 = max（0，−全天计划余额的最低值）。本例为 2,000。", "!With freely transferable funds and no minimum balance, required bridge funding equals the greater of zero and the negative of the lowest scheduled balance. Here the requirement is 2,000."],
    ["#晚到的五千能解决什么？", "#What can the afternoon receipt actually fix?"],
    ["若中午借到 2,000，付款后余额为零，下午收款并还掉短债，剩 3,000。若中午付不出去，下午资金到账后再付，也剩 3,000。只拿日终对账单比较，两条路径看似相同，供应商却可能因第二条路径错过交货截止时间。", "Borrow 2,000 at noon and pay on time. The afternoon receipt repays the bridge and leaves 3,000. Alternatively, wait until the afternoon to pay. That also leaves 3,000. Only the second path may miss the supplier’s dispatch deadline."],
    ["能不能直接把上午收款改成 3,000？可以做情景测算，但要同时把下午收款从 5,000 减到 3,000。这样才只改变来款时间。如果下午金额不动，就同时改变了资金总量，无法判断改善究竟来自哪里。", "To test earlier collection, move 2,000 into the morning and reduce the afternoon receipt to 3,000. Holding daily receipts constant isolates timing. Leaving the afternoon amount unchanged would mix timing with a larger inflow."],
    ["#企业的付款困难与银行的结算困难", "#Two different liquidity constraints"],
    ["企业需要的是账户里可动用的存款或授信。银行在本例的全额结算系统里需要的是可用于结算的央行资金。企业看到账户余额够用，只能说明客户这一层有资金。银行仍要管理自身的清算头寸。", "A firm needs usable deposits or credit. In this gross settlement example its bank needs central bank settlement balances. Sufficient customer cash establishes funding at one layer. The bank still has its own intraday position to manage."]
  ],
  "ask": ["要求全天保留 1,000 元安全垫。若能把下午的 1,500 元提前到上午，仍需多少临时融资？", "A minimum balance of 1,000 is required. If 1,500 arrives early, how much bridge funding remains necessary?"],
  "answer": ["中午计划余额由 −2,000 提高至 −500。还要保留 1,000，所以需要 1,500。把最低余额约束纳入公式，就是 max（0，最低留存额 − 全天最低计划余额）。", "The low point rises from −2,000 to −500. Reaching the required floor of 1,000 takes 1,500. In general take the greater of zero and the required floor minus the lowest projected balance."]
},
{
  "id": 4,
  "related": "guide/24/2",
  "refs": [
    "cip",
    "fx",
    "pvp"
  ],
  "name": ["外汇定价", "Foreign exchange"],
  "title": ["欧元远期比即期贵，银行在预测欧元升值吗？", "Does a euro forward premium forecast appreciation?"],
  "lead": ["先把预测拿掉。今天有 111 万美元，恰好可以买 100 万欧元。你可以把钱存成美元，也可以存成欧元并立即锁定一年后卖出欧元的价格。只比较两条路径在同一天能交付多少美元。", "Start with $1.11 million, enough for €1 million at spot. Either invest the dollars or buy euros, invest them and agree today to sell the entire maturity amount forward. Compare dollars delivered on the same future date."],
  "body": [
    ["#第一条路，存美元", "#Route one, invest the dollars"],
    ["设美元一年利率为 4%，欧元一年利率为 2%，即期为每欧元 1.1100 美元。直接存美元，到期拿到 1,110,000 × 1.04 = 1,154,400 美元。", "Use one-year rates of 4% in dollars and 2% in euros. Spot is $1.1100 per euro. The dollar investment pays $1,110,000 × 1.04 = $1,154,400."],
    ["#第二条路，先换欧元，再卖远期", "#Route two, buy euros and sell them forward"],
    ["100 万欧元一年后变成 102 万欧元。若今天锁定的远期汇率为 F，届时收到 1,020,000 × F 美元。要让两条路径结果相等，F 必须等于 1,154,400 ÷ 1,020,000，即 1.1317647 美元／欧元。", "The euro investment grows to €1,020,000. At a forward price F, selling the maturity proceeds delivers $1,020,000 × F. Equality requires F = 1,154,400 ÷ 1,020,000, or about $1.1317647 per euro."],
    ["!远期相对即期高约 217.65 点，每点为 0.0001 美元／欧元。欧元存款少赚了利息，远期换回美元时，每一欧元就要换到更多美元，才能赶上第一条路径。", "!The premium is about 217.65 pips at $0.0001 per euro per pip. Euros earn less interest in this example, so each euro must buy more dollars at maturity for the two routes to match."],
    ["即使两位交易员对一年后的即期汇率看法相反，只要面对相同的借贷利率、现货价格和可成交条件，在这个无摩擦模型里算出的远期价格就相同。推导用到的是今天能锁定的现金流，全程没有代入对未来即期汇率的猜测。", "Two traders can disagree about next year’s spot rate and still obtain the same forward price in this frictionless model. All they need are identical funding and investment rates, a common spot price and the same trading terms. Every cash flow in the calculation is fixed today."],
    ["#如果市场报价是 1.1360 呢？", "#What if the quoted forward is 1.1360?"],
    ["按这个价格卖出 102 万欧元，会收到 1,158,720 美元，比直接存美元多 4,320。这个差额是检验模型假设的起点。若要借入美元复制交易，真正要付的是美元借款利率，还得确认买欧元的即期卖价、卖欧元的远期买价、保证金及资产负债表成本。", "Selling €1,020,000 at 1.1360 delivers $1,158,720, or $4,320 more than the dollar deposit. That difference tests the assumptions. A funded replication requires the actual dollar borrowing rate, the dealer’s spot offer for euros, its forward bid, collateral and balance-sheet costs."],
    ["例如，若借款利率实际为 4.5%，还本付息需要 1,159,950 美元。原先的 4,320 优势立刻变成 1,230 缺口。只用两地存款利率比较，很容易把不可成交的差额当成利润。", "If dollar funding actually costs 4.5%, repaying the borrowing requires $1,159,950. The apparent $4,320 advantage becomes a $1,230 shortfall. Two deposit rates alone cannot establish an executable profit."],
    ["@fx", "@fx"],
    ["#把定价问题换成企业套保问题", "#Now change the question to hedging"],
    ["出口商一年后只会收到 100 万欧元货款，没有那 2 万欧元存款利息。若照搬上面的 102 万欧元远期卖出额，就会多卖 2 万。定价推导用的是投资到期本息，企业套保用的是届时实际可交付的外币现金流。", "An exporter due €1 million has no extra €20,000 of deposit interest. Copying the replication trade would leave the firm €20,000 short. The pricing example sells investment proceeds. A commercial hedge must match the expected deliverable cash flow."]
  ],
  "ask": ["企业以 1.1360 卖出 60 万欧元远期，另外 40 万欧元按到期即期 1.20 卖出。合计收到多少美元？", "The exporter sells €600,000 forward at 1.1360 and the other €400,000 at a maturity spot of 1.20. What are total proceeds?"],
  "answer": ["锁定部分为 681,600 美元，未锁定部分为 480,000 美元，合计 1,161,600。若到期即期每欧元再升 0.01 美元，只有未锁定的 40 万欧元受益，收入增加 4,000 美元。", "The fixed portion delivers $681,600 and the open portion $480,000, for $1,161,600 in total. Another $0.01 per euro at maturity adds $4,000 because only €400,000 remains exposed."]
},
{
  "id": 5,
  "related": "business/3",
  "refs": [
    "file",
    "upload",
    "control"
  ],
  "name": ["企业付款与对账", "Business payments"],
  "title": ["20 笔付款只回了 19 笔，最后一笔能再发吗？", "Only 19 of 20 payments came back. Can we retry the last one?"],
  "lead": ["上午十点，财务系统提交 20 笔货款。前 19 笔各为 1,000 元、2,000 元，依次到 19,000 元。最后一笔 P-020 为 12,800 元。银行返回前 19 笔的成功结果后，连接断了。", "At 10 a.m. treasury submits a batch. The first 19 payments increase from ¥1,000 to ¥19,000 in steps of ¥1,000. The last, P-020, is ¥12,800. The connection drops after 19 successful responses."],
  "body": [
    ["#两个故事，屏幕上看起来完全相同", "#Two histories produce the same screen"],
    ["第一种情况，银行还没收到最后一笔请求，网络就断了。第二种情况，银行已受理 P-020，只是回给企业的消息没送达。财务系统在两种情况下都只看到 19 笔。把超时写成“付款失败”，等于凭空排除了第二种可能。", "In one history, the network fails before the last request reaches the bank. In the other, the bank accepts P-020 and the reply never arrives. Both leave treasury with 19 responses. Recording the timeout as a rejection discards the second possibility without evidence."],
    ["前 19 笔合计 19 × (1,000 + 19,000) ÷ 2 = 190,000 元。加上最后一笔，应付 202,800 元。若银行接受了原单和一张新单，累计会付出 215,600 元。企业仍只欠一笔货款，多出的 12,800 元要另行追回。", "The first 19 sum to 19 × (1,000 + 19,000) ÷ 2 = ¥190,000. The approved total is ¥202,800. If both the original and a fresh instruction execute, ¥215,600 leaves the account. The extra ¥12,800 must be recovered."],
    ["#为什么对上总金额仍可能付错", "#How a correct total can hide a wrong payment"],
    ["假设应付甲、乙各 12,800 元。实际把两笔都打给甲。付款笔数是两笔，银行扣款合计也是 25,600 元。只核对笔数与总额，两项检查都会通过，乙却一分钱没收到。", "Suppose A and B are each owed ¥12,800. Both payments accidentally go to A. Two rows and ¥25,600 in debits pass both aggregate checks while B receives nothing."],
    ["!要核对的是一项债务、一次付款尝试和一条银行流水之间的关系。业务单号回答“为什么欠钱”，指令号回答“发过几次”，银行参考号帮助定位“实际执行了哪次”。", "!Match the obligation, each attempt to pay it and the bank entry. The invoice explains the debt. Instruction IDs distinguish attempts. The bank reference identifies the execution to reconcile."],
    ["#回到 P-020，什么证据能改变决定？", "#What would change the decision on P-020?"],
    ["先锁定这张应付单，保留原指令号。按原号查银行结果，再逐项匹配付款账户、收款账户、币种、金额和银行参考号。若银行合并扣款，要取得该汇总流水对应的明细清单。文件上传成功只证明文件到达，逐笔处理结果还要另查。", "Hold the invoice and preserve its instruction ID. Query the bank with that ID and match the payer, payee, currency, amount and bank reference. For a single batch debit, obtain its line-item breakdown. A file receipt alone says nothing about individual execution."],
    ["银行确认已执行且流水吻合，记录原单已扣款。银行仍在处理，指定跟进人，约定下一次查询时间。只有确认原单最终被拒、不会再执行，并核实这项债务仍未支付，才把更正后的指令关联回原单，重新复核。", "If execution matches the debit, record it against the original. While pending, assign an owner and a follow-up time. After a definitive rejection that cannot execute later, verify the debt is still unpaid, link the replacement to the original and send it for review."],
    ["#系统能不能自动重试？", "#Can software retry automatically?"],
    ["查状态通常不产生新付款。重新提交付款则要看银行约定的防重规则。假设银行只在当天对相同指令号防重，第二天用原号再发也可能被当成新单。先查防重字段、有效期和重复请求的返回含义，才能决定哪些操作可以自动化。", "A status enquiry usually creates no payment. Resubmission depends on the bank’s duplicate controls. If identical IDs are deduplicated only within a day, the same ID tomorrow could create a new payment. Check the matching fields, time window and meaning of the response before automating retries."]
  ],
  "ask": ["十点零五分账户只扣了 190,000 元，是否证明 P-020 没有被受理？", "At 10:05 only ¥190,000 has been debited. Does that rule out acceptance of P-020?"],
  "answer": ["不能。银行可能已受理，仍在等待执行或批次记账。这个余额只能证明截至查询时尚未看见另一笔扣款。先查原指令最终状态，不能用一次余额查询替它下结论。", "No. The bank may be waiting to execute or post the batch. The balance shows only the debits visible at that instant. Check the original instruction for a final outcome."]
},
{
  "id": 6,
  "related": "cards/3",
  "refs": ["hold", "refund"],
  "name": ["银行卡与退款", "Cards and refunds"],
  "title": ["刷卡撤销和商户退款，为什么只有一种能找到入账记录？", "Why can a cancelled card payment disappear without a refund entry?"],
  "lead": ["信用额度 2,000 美元，原来已入账欠款 300 美元。周五在酒店刷了 240 美元，可用额度立刻从 1,700 降到 1,460。退房时订单取消了。哪一份记录能证明这 240 美元已经处理完？", "You have a $2,000 limit and $300 of posted debt. A $240 hotel authorisation on Friday cuts available credit from $1,700 to $1,460. The stay is cancelled. Which record would show that the $240 has been resolved?"],
  "body": [
    ["#先拆开三个数字", "#Three numbers on one screen"],
    ["可用额度回答“还能刷多少”，已入账余额回答“发卡行当前记了多少欠款”，账单则记录结账时点的历史结果。本例假设没有还款、利息、其他占用或新交易，每笔待处理授权都全额占用额度。", "Available credit measures spending room. The posted balance records the debt on the issuer’s books. The statement captures a past closing date. Assume no other holds, purchases, payments or interest, and that each authorisation uses its full amount."],
    ["酒店先取得授权，发卡行为可能到来的扣款预留 240。此时 2,000 − 300 − 240 = 1,460。酒店仍要请款，银行才会按最终金额入账。若最终只请款 210 且其余占用同时释放，欠款变成 510，可用额度回升到 1,490。额度多了 30，却没有一笔 30 美元的退款。", "The issuer reserves $240 in anticipation of capture. That gives $2,000 − $300 − $240 = $1,460. If the hotel captures only $210 and the remaining hold is released, posted debt becomes $510 and available credit rises to $1,490. The $30 improvement requires no $30 refund."],
    ["#路径一，商户没有请款", "#Path one, the hotel never captures"],
    ["商户撤销授权，发卡行随后解除占用。已入账欠款始终为 300，可用额度恢复到 1,700。此时在已入账流水里寻找一正一负两笔 240，可能永远找不到。原先的 240 只占用了额度。", "The hotel voids the authorisation. When the issuer releases the hold, posted debt is still $300 and spending room returns to $1,700. The original $240 affected only the hold. There may be no debit and matching credit to find on the posted ledger."],
    ["#路径二，商户已经请款，且已出账", "#Path two, the charge made the statement"],
    ["回到原来的 240。假设它全额入账，同时解除原授权占用。欠款从 300 升到 540，可用额度仍是 1,460。若把待处理的 240 再减一次，会低估额度。此时同一笔交易只是从待处理转到了已入账。", "Return to the original $240. Full posting replaces the hold. Debt rises to $540 and available credit stays at $1,460. Subtracting a further $240 would count the same purchase twice."],
    ["假设结账日账单列出 540。第二天商户发起退款，几天后发卡行记入 240 贷项，当前欠款回到 300。已生成的账单仍记录结账日的 540。具体最低还款额、应还款和截止日以发卡行更新后的指示为准。", "A statement closes at $540. The next day the hotel initiates a refund. When the issuer posts a $240 credit, current debt returns to $300. The issued statement still records $540 at close. Check the issuer’s updated instructions for required payment, minimum due and deadline."],
    ["!核对时先问原交易有没有正式入账。若只见授权，追踪占用是否解除。若已入账，向商户取得退款凭证和可用的追踪编号，再向发卡行核对贷项。", "!Start with the original posting. For an authorisation alone, follow the hold. For a posted purchase, obtain the merchant’s refund receipt and any available trace reference, then check for the issuer’s credit."]
  ],
  "ask": ["可用额度从 1,460 恢复到 1,700，能判断酒店走了哪条路径吗？", "Available credit returns from $1,460 to $1,700. Which path did the hotel take?"],
  "answer": ["不能。两条路径的期末额度相同。区别在历史记录。第一条只有授权和释放，第二条在本例中有 240 的正式扣款和后续贷项。", "The ending limit cannot distinguish them. The first history has only a hold and release. The second has a posted $240 charge and a later credit in this example."]
},
{
  "id": 7,
  "related": "guide/23/1",
  "refs": ["bpm", "imf8"],
  "name": ["国际收支", "Balance of payments"],
  "title": ["三月出口，五月收款，顺差算在哪个月？", "Goods sold in March, cash in May. Which month gets the surplus?"],
  "lead": ["一家本国企业把价值 10 万美元的设备卖给非居民。三月转移经济所有权，五月买方才付款。出口商说三月完成了销售，出纳说五月才有现金。要把两份记录放进同一张表，得找出中间两个月究竟是谁在给谁融资。", "A resident firm sells $100,000 of equipment to a nonresident. Economic ownership changes in March. Payment comes in May. The seller records a March sale and treasury sees cash only in May. Who financed whom in between?"],
  "body": [
    ["#三月，出口商交出了设备，换回什么？", "#What does the seller receive in March?"],
    ["先假定没有运费差异、利息、汇率变化或其他交易。设备已经属于买方，出口商取得向境外买方收取 10 万美元的权利。买方可以先用设备、两个月后再付款，相当于出口商向它提供了两个月的商业信用。", "Ignore freight adjustments, interest, exchange-rate changes and other transactions. The buyer owns the equipment. The seller now holds a $100,000 claim on a foreign buyer, which can use the equipment for two months before paying. The seller has extended trade credit."],
    ["按这里采用的国际收支口径，三月货物出口为贷方 10 万，经常账户余额增加 10 万。金融账户里，居民对外贸易信贷资产净获得 10 万。只看银行流水会漏掉这次对外融资。", "In the balance of payments, March goods exports are a $100,000 credit, increasing the current account balance by $100,000. Residents also acquire a $100,000 external trade credit asset in the financial account. A bank statement alone misses that financing."],
    ["#为什么两边都写正数还能平衡？", "#How can two positive numbers balance?"],
    ["金融账户余额按“对外金融资产净获得 − 对外负债净发生”计算。这里两项分别为 10 万和零。忽略误差与遗漏，经常账户余额加资本账户余额，等于金融账户余额。代入就是 10 万 + 0 = 10 万。", "The financial account balance equals net acquisition of external financial assets less net incurrence of external liabilities. Here that gives $100,000 less zero. With no errors or omissions, the current plus capital account balance equals the financial account balance. Hence $100,000 + 0 = $100,000."],
    ["!复式记录里，资产增加记借方。统计表里，资产净获得可以列正数。把借贷方向和统计表的正负号混在一起，就会误以为多出一笔收入。", "!An increase in assets is a debit under double entry. Net asset acquisition is positive in the presentation used here. Mixing those conventions can make the claim look like a second sale."],
    ["#五月，银行账户多了钱，出口却是零", "#Why May has a deposit and no exports"],
    ["先假设买方把钱直接汇入出口商在境外银行的账户。出口商对买方的应收款减少 10 万，对境外银行的存款债权增加 10 万。两种对外资产一减一增，金融账户净额为零。设备没有在五月再卖一次，经常账户也没有新增出口。", "The buyer pays the exporter’s account at a nonresident bank. The receivable falls by $100,000 and a deposit claim on that bank rises by $100,000. External asset acquisition nets to zero. The equipment changes hands only once, so there is no May export."],
    ["#若收款账户开在境内呢？", "#What if the deposit is at a resident bank?"],
    ["此时企业对本国银行的存款属于居民之间的债权。假设本国银行通过其境外代理行收款，增加 10 万境外存款，企业同时减少 10 万境外应收款。合并居民部门后，对外资产仍只是换了形态。这一次，持有对外资产的主体也从企业变成了银行。", "The firm’s deposit at a resident bank is a claim between residents. Assume the bank receives the money in its overseas correspondent account. The bank gains a $100,000 external deposit while the firm loses a $100,000 external receivable. Across resident sectors, the external asset changes both form and holder."]
  ],
  "ask": ["如果买方二月就预付全款，三月才取得设备，二月有出口吗？", "If the buyer prepays in February and acquires the equipment in March, is there a February export?"],
  "answer": ["仍没有。假设款项直接进入境外账户，二月出口商新增 10 万境外存款，同时对非居民买方新增 10 万预收款负债。三月交付时确认出口，并结清预收款负债。", "No. Assuming payment into an offshore account, February brings a $100,000 external deposit and an equal liability for the advance. March brings the export and extinguishes the liability."]
},
{
  "id": 8,
  "related": "guide/25/2",
  "refs": ["pvp", "pfmi"],
  "name": ["外汇结算风险", "FX settlement risk"],
  "title": ["换汇只差了一个点，为什么可能损失整笔本金？", "How can a one-pip trade put the entire principal at risk?"],
  "lead": ["甲按每欧元 1.1100 美元买入 100 万欧元，约定今天交割。市场涨到 1.1101。若对手方现在违约，损失是 100 美元还是 111 万美元？先确定甲交出的美元还能不能单方面撤回。", "A buys €1 million at $1.1100 per euro for settlement today. The market rises to $1.1101. If the counterparty fails, is the exposure $100 or $1.11 million? Start by checking whether A can still cancel its dollar payment unilaterally."],
  "body": [
    ["#上午八点，还没交出本金", "#8 a.m. Both payments can still be stopped"],
    ["假设双方均未交付，甲可以安全取消美元付款，并立即找到另一家银行成交。新交易要付 1,110,100 美元，比原合同多 100。这里衡量的是以当前市价重建原交易的额外成本，忽略手续费和买卖价差。", "Assume neither side has delivered. A can safely stop its dollars and replace the deal immediately. The new trade costs $1,110,100, or $100 more. This measures replacement cost, ignoring fees and spreads."],
    ["#十点，美元已付，欧元还在路上", "#10 a.m. Dollars delivered, euros outstanding"],
    ["这次假设甲的 1,110,000 美元已最终支付。对手方此时停业，甲还没收到欧元。要按时向供应商交货款，甲可能还需要筹出 1,110,100 美元再买一遍。第一笔美元已无法由甲自行撤回，对手方能偿还多少尚不确定。", "Now the original $1,110,000 payment is final. The counterparty fails before A receives euros. To pay a supplier on time, A may have to raise another $1,110,100 to buy the euros. A cannot unilaterally reverse the first transfer. Recovery is uncertain."],
    ["!三个数字回答三个问题。100 美元衡量价格变动，111 万美元是已付出且面临风险的本金，1,110,100 美元是重做交易所需的现金。不能把三者加成最终损失。", "!The $100 measures the price move. The $1.11 million is principal at risk. The $1,110,100 is cash needed for a replacement. Adding the three would double count the loss."],
    ["若最终能追回原付款的 60%，本金损失为 1,110,000 × 40% = 444,000 美元。再计入重做交易多出的 100，在忽略资金时间价值和其他费用时，较正常履约多付了 444,100。追回比例只是情景假设。", "If 60% of the original payment is ultimately recovered, principal loss is $1,110,000 × 40% = $444,000. Add the $100 replacement premium and the excess cost over successful performance is $444,100 before funding costs. The recovery rate is hypothetical."],
    ["#同时发出指令为什么仍有缺口？", "#Why simultaneous instructions leave a gap"],
    ["两边同一秒点击发送，两个系统的撤销截止时间、排队和最终结算时间仍可能不同。风险窗口从无法确定能单方面撤回付款时开始，直到确认应收款最终到账。仅对齐两张指令的发送时间，无法约束两个系统的结果。", "Even instructions sent in the same second face different cancellation deadlines, queues and settlement times. Exposure starts when unilateral cancellation is no longer assured and persists until final receipt is confirmed. Matching timestamps cannot bind the outcomes."],
    ["#把两笔最终付款绑在一起", "#Linking the final transfers"],
    ["同步交收（PvP）要求一种货币的最终转移以另一种货币也最终转移为条件。若一方没有备足资金，两边都可能无法完成。这样可以防止在受保护的交易中只交出一边本金，但甲仍可能拿不到今天要付给供应商的欧元，需要准备备用流动性。", "Payment versus payment (PvP) makes final transfer of each currency conditional on final transfer of the other. A funding failure can leave both unsettled. This protects the principal of a covered trade against one-sided delivery. A may still need backup funding to pay its supplier."]
  ],
  "ask": ["如果市价一直停在 1.1100，十点时还有风险吗？", "If the price stays at 1.1100, is there still risk at 10 a.m.?"],
  "answer": ["有。按原价重做交易的价差为零，但已付且无法自行撤回的 111 万美元仍面临对手方不交付的风险。", "Yes. The replacement price difference is zero. The $1.11 million already paid is still exposed to the counterparty’s failure to deliver."]
},
{
  "id": 9,
  "related": "systems/13",
  "refs": ["act", "pool"],
  "name": ["集团资金管理", "Group treasury"],
  "title": ["集团账上有 1,000 万，为什么子公司还在借钱？", "Why borrow when another subsidiary has ¥10 million?"],
  "lead": ["甲公司账上有 1,000 万元活期存款，年利率 1%。乙公司有 600 万元可随时归还的银行借款，年利率 4%。财务总监看到合并净现金 400 万，想把外债全部还掉。先问一个问题，谁能指令银行划走甲账户里的钱？", "Company A has ¥10 million on deposit at 1% a year. B owes ¥6 million on a bank facility at 4%, repayable at will. Net group cash is ¥4 million. The CFO wants the debt gone. Who can instruct the bank to use A’s deposit?"],
  "body": [
    ["#先算可以节约的上限", "#Start with the upper bound"],
    ["假设金额维持一年，按单利计算，不考虑税费和提前还款成本。原来甲收息 10 万，乙付息 24 万，集团对外净付 14 万。若能把 600 万全部调给乙还贷，剩余 400 万产生 4 万利息，集团从净付 14 万变成净收 4 万。改善额是 18 万。", "Assume a full year, simple interest, no tax, fees or prepayment costs. A earns ¥100,000 and B pays ¥240,000, a net cost of ¥140,000. If ¥6 million can be redeployed to repay B’s loan, the remaining ¥4 million earns ¥40,000. The improvement is ¥180,000."],
    ["!利息节约等于实际替代的外债 × 存贷利差。省下了 24 万借款利息，同时也放弃了 6 万存款利息。", "!Savings equal the external debt actually displaced times the rate spread. Avoiding ¥240,000 of interest also sacrifices ¥60,000 of deposit income."],
    ["#钱划出去以后，甲的资产还在吗？", "#What asset does A hold after the sweep?"],
    ["假设各方已批准内部借款，甲直接借给乙 600 万。甲的银行存款减 600 万，对乙的内部债权加 600 万。乙收到存款并确认内部负债，再用存款归还银行贷款。乙仍欠 600 万，只是债权人变成了甲。", "Assume an approved intercompany loan of ¥6 million. A exchanges a bank deposit for a claim on B. B records a deposit and a group liability, then uses the deposit to repay its bank. B still owes ¥6 million, now to A."],
    ["若内部利率为 2.5%，乙一年付甲 15 万。甲合计收息 19 万，较原来多 9 万。乙从付 24 万变为付 15 万，也改善 9 万。合并时内部利息抵销，两家公司各自改善的 9 万正好等于集团节约的 18 万。", "At a hypothetical internal rate of 2.5%, B pays A ¥150,000 a year. A earns ¥190,000 in total, up ¥90,000. B saves ¥90,000. Internal interest cancels on consolidation. The two improvements sum to the external saving of ¥180,000."],
    ["#周五发工资，哪笔钱能用？", "#Which money can meet Friday payroll?"],
    ["若甲必须留 700 万，乙在工资日前也还不上内部借款，甲就只能调出 300 万。乙仍需保留 300 万外债，年化改善降至 9 万。集团抵销了内部往来，银行却不会据此为甲的工资单自动提供资金。", "If A must retain ¥7 million and B cannot repay before payroll, only ¥3 million can move. B keeps ¥3 million of external debt. Annualised savings fall to ¥90,000. Eliminating group balances in consolidation does not fund A’s payroll."],
    ["另一种安排是名义现金池。符合协议的余额可合并计息，资金仍留在原账户。乙是否可以透支、按什么价格计息、甲是否承担担保义务，要逐条看协议。上面的 18 万不能直接套用。", "In a notional pool, eligible balances can be combined for interest while money stays in the original accounts. Overdraft rights, pricing and guarantees depend on the contract. The ¥180,000 result cannot be carried over automatically."]
  ],
  "ask": ["若只能动用 300 万、使用期 30 天、按 360 天计息，一次性成本 8,000 元，还节约吗？", "If only ¥3 million can move for 30 days on a 360-day basis and fees are ¥8,000, is there a saving?"],
  "answer": ["毛节约为 3,000,000 × 3% × 30 ÷ 360 = 7,500 元。扣掉费用后反而多花 500 元。同样条件下，32 天刚好覆盖费用。", "Gross savings are ¥3,000,000 × 3% × 30 ÷ 360 = ¥7,500. Net cost rises by ¥500. Break-even is 32 days."]
},
{
  "id": 10,
  "related": "guide/18/5",
  "refs": [
    "bw",
    "end",
    "fiat"
  ],
  "name": ["货币制度史", "Monetary history"],
  "title": ["美元可以兑黄金时，为什么有人急着先兑？", "Why rush to redeem dollars for gold?"],
  "lead": ["想象两家外国央行各持有 3,500 万美元。按每金衡盎司 35 美元的官方价格，各自对应 100 万盎司黄金。若可动用的黄金只有 150 万盎司，两家央行会如何判断对方的行动？", "Imagine two foreign central banks holding $35 million each. At the official price of $35 per troy ounce, each holding corresponds to a million ounces of gold. If only 1.5 million ounces are available, how might each react to the other?"],
  "body": [
    ["#先分清谁有权兑换", "#Who was entitled to convert?"],
    ["1944 年布雷顿森林会议设计的体系中，各国通过可调整的平价安排维持汇率关系。美元按官方价格与黄金相连，外国货币当局可以按制度安排将美元兑换为黄金。普通海外消费者拿着 35 美元纸钞去银行，并不因此拥有同样的兑换渠道。", "The arrangements designed at Bretton Woods in 1944 rested on adjustable parities. Dollars were linked to gold at an official price, and foreign monetary authorities could convert under official arrangements. A shopper abroad holding a $35 cash balance did not have the same facility."],
    ["外国央行为维持本币对美元的汇率，可以在市场上买入流入的美元，付出本币。它的资产端多了美元储备。持有美元便于以后干预和支付，兑换黄金则可减少对美元兑换承诺的依赖。", "A foreign central bank supporting a parity could buy incoming dollars against its own currency. That added dollar reserves to its assets. Dollar balances were useful for payments and intervention. Holding gold reduced reliance on future dollar convertibility."],
    ["#为什么等待也有代价？", "#Why could waiting be costly?"],
    ["开头的数字是人为设置的压力情景。若两家各兑换 20 万盎司，库存足够。若甲先兑走 100 万盎司，剩下 50 万。假设没有补充黄金、调整价格或协调行动，乙手里的 3,500 万美元就无法再全部按原价换成黄金。", "The opening stocks are invented for a stress scenario. If both request 200,000 ounces, there is enough. If A first converts a million ounces, only 500,000 remain. Without replenishment, repricing or coordination, B can no longer convert its entire $35 million at the old price."],
    ["!乙担心甲先动手，会提前申请兑换。甲预料到乙会这样做，也有理由提前。即使两家对美元日常支付功能的判断毫无变化，兑换需求也会相互推动。", "!B’s concern about A acting first can bring B forward. Anticipating this, A also has a reason to move sooner. Redemption demand can build even if neither changes its assessment of the dollar’s usefulness for payments."],
    ["#为什么不干脆少提供一些美元？", "#Why not simply supply fewer dollars?"],
    ["国际贸易和储备需求扩大时，境外需要便利的美元资产。境外持有的美元债权持续增加，而可按固定价格兑换的黄金增长较慢，就会加大兑现压力。压缩美元供应又可能使其他经济体更难取得结算和储备资产。这正是特里芬难题的一面。", "Expanding trade and reserve demand made liquid dollar assets valuable abroad. Foreign dollar claims could grow faster than gold available at the official price, undermining confidence in conversion. Restricting dollar supply could leave other economies short of liquid reserves. This is one aspect of the Triffin dilemma."],
    ["1971 年 8 月美国暂停了美元的官方黄金兑换。这个决定切断了上例中的固定价格兑换渠道。各国的汇率安排随后继续变化，不能把整个过渡过程压缩成一天，也不能用上例的库存比例推断历史事件发生的确切时点。", "In August 1971 the US suspended official conversion of dollars into gold. This removed the fixed-price conversion channel in the example. Exchange arrangements continued to evolve. The stylised stock ratio cannot date the historical transition or explain it alone."]
  ],
  "ask": ["若黄金价格改为每盎司 70 美元，原来两家央行的 7,000 万美元合计可兑多少？", "At $70 per ounce, how much could both central banks obtain for their combined $70 million?"],
  "answer": ["可兑 100 万盎司，低于 150 万的库存。代价是每一美元能兑换的黄金减半。只看库存覆盖率变好，会遗漏持有美元的一方承受的兑换价值下降。", "A million ounces, below the 1.5 million available. Each dollar now converts into half as much gold. Better coverage comes at the expense of the holder’s conversion value."]
},
{
  "id": 11,
  "related": "systems/14",
  "refs": [
    "digital",
    "bis",
    "pfmi"
  ],
  "name": ["数字货币", "Digital money"],
  "title": ["同样写着 1 美元，为什么只能卖到 0.98？", "Why might a digital dollar sell for $0.98?"],
  "lead": ["周日晚，供应商要求周一上午收到 10 万美元银行存款。你持有 10 万枚代币，发行人称每枚可按 1 美元赎回，交易市场上最高买价却只有 0.98 美元。这两个价格能同时存在多久？", "On Sunday night a supplier asks for $100,000 in a bank account by Monday morning. You hold 100,000 tokens redeemable at a stated dollar apiece. The best market bid is $0.98. How can both prices coexist?"],
  "body": [
    ["#先确定交易结束时你拿到了什么", "#What does the recipient hold?"],
    ["假设代币在持有人之间直接转移。把它转给供应商，链上记录会更换持有人。供应商若需要银行存款，还得找人购买代币，或依发行条款申请赎回。转账记录可以证明代币已转移，却不能证明银行已向供应商贷记美元。", "Assume tokens pass directly between holders. An on-chain transfer changes the holder. A supplier needing a bank deposit must then find a buyer or redeem under the issuer’s terms. A confirmed token transfer alone cannot establish a dollar credit at a bank."],
    ["另一种设计让付款行扣减客户的代币化存款，两家银行用央行货币完成结算，收款行再向客户记入自己的存款。收款人最后持有的是对开户行的债权。两种设计都可以用数字技术，决定兑换环节的是收款人最终取得的权利。", "In another design the paying bank reduces its customer’s tokenised deposit, banks settle in central bank money and the receiving bank credits its own deposit. The recipient ends up with a claim on its bank. The claim received determines whether a separate redemption step remains."],
    ["#看到两分钱差价，谁能赚到？", "#Who can capture the two-cent gap?"],
    ["假设一家机构有直接赎回资格，以 98,000 美元买入 10 万枚，申请兑回 100,000 美元。若结算需两天，年融资利率 9%，按 360 天计息，借 98,000 的利息为 49 美元。再扣 300 美元费用，按期足额赎回后才有 1,651 美元收益。", "An eligible institution buys 100,000 tokens for $98,000 and requests $100,000. Over two days at 9% on a 360-day basis, financing costs $49. After another $300 in fees, full and timely redemption leaves $1,651."],
    ["!能直接赎回的机构买入代币，增加市场需求，价格有机会回到面值附近。若赎回暂停、额度用尽或参与者不愿承担等待风险，这股买盘就会减弱。", "!Purchases by eligible redeemers can push the market back towards par. Suspended redemptions, binding limits or reluctance to carry the risk can weaken that demand."],
    ["#怎样区分时间差与资产损失？", "#Delay or an underlying loss?"],
    ["若两天后只兑现 98%，机构只收到 98,000 美元，恰好等于买入本金，利息和费用合计亏 349。若仍全额兑现但晚了两天，影响的是资金成本和能否准时付款。单一市场价格无法告诉你究竟发生了哪一种情况。", "At 98% recovery after two days, the institution receives only its $98,000 purchase price and loses $349 in costs. Full payment two days later than expected instead raises funding costs and threatens deadlines. A market quote alone cannot distinguish them."],
    ["回到周日晚。即使有把握在周二收到全部赎回款，你周一仍然缺少供应商要求的银行存款。评估一笔付款，要同时写明交付资产、接受条件和最晚可用时间。", "Even certain redemption on Tuesday leaves Monday’s bill unfunded. Specify what the supplier will accept, under which conditions and by what deadline."]
  ],
  "ask": ["若可立即按 0.98 全部卖出并取得银行存款，忽略费用，还缺多少美元？", "If the entire position can settle immediately at $0.98 into bank money, what is the shortfall before fees?"],
  "answer": ["卖出得到 98,000 美元，还差 2,000。若供应商按合同接受 10 万枚代币全额清偿货款，买方无需为这笔付款卖出代币，后续兑换风险则由接收代币的一方承担。", "The sale delivers $98,000, leaving $2,000. If the contract instead accepts 100,000 tokens in full payment, the buyer can avoid a sale. The recipient then bears the subsequent conversion risk."]
},
{
  "id": 12,
  "related": "guide/20/3",
  "refs": [
    "sepa",
    "instant",
    "tips",
    "t2",
    "swift"
  ],
  "name": ["欧洲支付系统", "European payments"],
  "title": ["同样是欧元转账，为什么一笔周日到账，另一笔要等？", "Why does one euro payment arrive on Sunday while another waits?"],
  "lead": ["周日，巴黎买方要付给柏林供应商 8,000 欧元。两家银行都说“支持 SEPA”。财务在网银里看到两个入口，一个写普通转账，一个写即时转账。仅凭银行所在国家和币种，无法判断今天能否交货。", "On Sunday a buyer in Paris owes a supplier in Berlin €8,000. Both banks advertise SEPA. The portal offers standard and instant transfers. Geography and currency alone cannot tell the supplier whether to release the goods today."],
  "body": [
    ["#第一层，客户选了哪一种服务？", "#Which service did the customer select?"],
    ["SEPA 是欧元支付的一体化区域。普通贷记转账和即时贷记转账分别有自己的方案规则。两者都可以填写同一个收款账户标识 IBAN。IBAN 指向账户，无法替付款人选择执行方式。", "SEPA is the integrated area for euro payments. Standard and instant credit transfers have distinct scheme rules. Both can use the same beneficiary IBAN. An IBAN identifies the account and leaves the service choice open."],
    ["假设买方提交普通转账，银行回执写明下一个营业日执行。此刻银行可以已经保存了有效指令，结算仍未开始。若供应商要求周日收款，就要在提交前核实双方账户能否办理即时转账、金额是否符合限额、企业复核是否已经完成。", "Suppose a standard order shows an execution date on the next business day. The bank can hold a valid order before settlement begins. A Sunday deadline calls for checking both accounts’ instant-payment availability, limits and corporate approvals before submission."],
    ["#第二层，银行怎样履行相互之间的义务？", "#How do the banks discharge the obligation?"],
    ["在一条可能的即时路径里，两家银行通过 TIPS 以央行货币结算。为简化，假设两行都直接持有相应账户。付款行可用结算余额 20,000 欧元，收款行 5,000。结算后分别为 12,000 和 13,000，合计仍为 25,000。收款行据此为供应商增加 8,000 存款。", "One possible instant route uses TIPS to settle in central bank money. Assume both banks hold the relevant accounts directly. Starting balances of €20,000 and €5,000 become €12,000 and €13,000. The total stays €25,000. The recipient bank credits the supplier €8,000."],
    ["TIPS 全天候运行。T2 也使用央行货币，主要提供实时全额结算等服务，有自己的运行日程。仅凭一笔付款使用央行货币，无法推出它采用哪项服务或能否在周日处理。即时转账还可通过其他合规安排办理。", "TIPS runs around the clock. T2 also uses central bank money and provides real-time gross settlement on its own schedule. The settlement asset alone identifies neither the service nor Sunday availability. Other arrangements can also support instant transfers."],
    ["#第三层，报文能证明什么？", "#What does a message prove?"],
    ["Swift 等报文网络可以传递金融指令。把报文送达时间当成到账时间，会跳过银行实际执行的环节。即使在上述即时路径中，底层平台全天开放也无法替企业完成尚未通过的第二人审批。", "A network such as Swift can carry financial instructions. Reading message delivery as a credit skips execution. Even with an always-on settlement platform, a missing second corporate approval can leave the order unsubmitted."],
    ["!供应商要判断能否发货，最有用的是自己账户里已可用、且能匹配这张发票的款项。付款人要追查延误，最有用的是原单的执行日期、所选方案和银行处理状态。", "!For shipment, look for available funds matched to the invoice in the supplier’s account. For tracing, start with the original order’s execution date, service and bank status."]
  ],
  "ask": ["同一家银行内部周日即时到账，能据此推断它用了 TIPS 吗？", "A same-bank transfer arrives instantly on Sunday. Does that prove it used TIPS?"],
  "answer": ["不能。若双方在同一银行，银行可直接减少对买方的存款负债、增加对卖方的负债。客户看到同样的速度，却可能完全没有跨行结算。", "No. The bank can reduce its liability to the buyer and increase its liability to the seller. The same customer experience can involve no interbank settlement."]
}
]
