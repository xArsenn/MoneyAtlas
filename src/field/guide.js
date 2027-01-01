// Independent, bilingual studies. Only the selected topic is put in the URL.
const guideChapters = [
 ['货币的历史','History of money','一张纸为什么能换到商品？','Why would a merchant accept a piece of paper?'],
 ['全球银行体系','Global banking','跨行转账时，哪家银行的资产变了？','Whose assets change when money crosses banks?'],
 ['全球支付百科','Payment directory','从市场、币种或支付系统开始查找','Look up a market, currency or payment system'],
 ['企业支付方案','Business payments','付货款、发工资、批量付款，怎么核对？','How do you check a supplier run, payroll or a wire?'],
 ['个人支付方案','Personal payments','汇款、自动扣款、刷卡退款，分别查什么？','How do you check a remittance, direct debit or refund?']
]
const guideRefs = {
 money:['Bank of England','https://www.bankofengland.co.uk/explainers/how-has-money-changed-over-time'],
 gold:['Bank of England','https://www.bankofengland.co.uk/about/history'],
 bw:['Federal Reserve History','https://www.federalreservehistory.org/essays/bretton-woods-created'],
 end:['Federal Reserve History','https://www.federalreservehistory.org/essays/gold-convertibility-ends'],
 fiat:['ECB','https://www.ecb.europa.eu/ecb-and-you/explainers/tell-me-more/html/what_is_money.en.html'],
 deposits:['Bank of England','https://www.bankofengland.co.uk/explainers/how-is-money-created'],
 bis:['BIS','https://www.bis.org/publ/arpdf/ar2025e3.htm'],
 fed:['Federal Reserve','https://www.federalreserve.gov/paymentsystems/fedfunds_about.htm'],
 swift:['Swift','https://www.swift.com/about-us/who-we-are'],
 sepa:['EPC · SEPA','https://www.europeanpaymentscouncil.eu/about-sepa'],
 instant:['EPC · SCT Inst','https://www.europeanpaymentscouncil.eu/what-we-do/sepa-instant-credit-transfer'],
 cips:['CIPS','https://www.cips.com.cn/kjjqgs/jrcips/index.shtml'],
 ach:['Nacha','https://www.nacha.org/content/how-ach-payments-work'],
 lynx:['Payments Canada','https://www.payments.ca/systems-services/payment-systems/high-value-payment-system-lynx'],
 fast:['ABS','https://www.abs.org.sg/e-payments/fast'],
 send:['CFPB','https://www.consumerfinance.gov/ask-cfpb/i-sent-money-to-someone-in-a-foreign-country-but-the-amount-received-was-less-than-what-i-sent-what-can-i-do-en-1745/'],
 hold:['Capital One','https://www.capitalone.com/help-center/credit-cards/card-pending-transactions/'],
 refund:['Stripe','https://docs.stripe.com/refunds'],
 upload:['HSBC','https://www.hsbcnet.com/-/media/hsbcnet/client-transition/hsbcnet-file-upload-guide.pdf#page=5']
}
const guideT=a=>t(a[0],a[1])
const guideUrl=(n,i)=>langPath('guide/'+n+(i===undefined?'':'/'+(i+1)))
const guideLink=(n,i,title,cls='')=>`<a class="${cls}" href="${guideUrl(n,i)}">${title}</a>`
function evidence(...keys){
 return '<div class="g-source">'+t('资料核对','Reviewed')+' · 2026-12-31 '+keys.map(key=>{
   const [name,url]=guideRefs[key]
   return `<a target="_blank" rel="noopener noreferrer" href="${url}">${name} ↗</a>`
 }).join(' ')+'</div>'
}
const moneyEras=[
 [['古代','Antiquity'],['商品货币','Commodity money'],['一枚贝壳能买什么？','What could a shell buy?'],
 ['一些社群曾用海贝交换物品。卖家接受贝壳，因为下一位交易者也愿意收。换个市场，这个条件未必成立。','In some communities cowries circulated in exchange. A seller could accept shells today and spend them with another trader tomorrow. That expectation could change across markets.'],
 ['拿到实物后，卖家能否再把它花出去？','Will the next trader accept the same object?'],'money'],
 [['约公元前 700 年','c. 700 BCE'],['贵金属铸币','Precious metal coins'],['铸币上的印记有什么用？','What did a mark on a coin tell you?'],
 ['小亚细亚的吕底亚人用金银合金铸币，在币面留下图案。交易双方可以辨认常见的币种，仍要留心重量和成色。','In Lydia, in Asia Minor, people struck coins from a mixture of gold and silver. A familiar design helped traders identify a coin. Weight and metal content still mattered.'],
 ['接受这枚钱币，需要相信谁铸造了它吗？','How much would the identity of the mint matter?'],'money'],
 [['中国古代','Imperial China'],['纸币','Paper money'],['纸比金属轻，交易多了什么风险？','What risk came with lighter money?'],
 ['中国很早就使用纸币。携带大额款项更方便，但如果发行过多，纸上的面额不变，能买到的东西却可能减少。','China pioneered paper money. Traders could carry large sums more easily. Excessive issuance could leave a note with the same face value but less purchasing power.'],
 ['面额由谁写下，购买力由什么决定？','Who sets the face value, and what affects purchasing power?'],'money'],
 [['1931','1931'],['英国金本位','Britain’s gold standard'],['纸币曾经能兑换什么？','What could a banknote be exchanged for?'],
 ['金本位把英镑的价值与黄金挂钩。英国在 1931 年 9 月暂停金本位，按原有比价把英镑换成黄金的承诺随之改变。','The gold standard linked sterling to gold. In September 1931 Britain suspended the standard, changing the promise to exchange sterling for gold at the official rate.'],
 ['一张票据的价值和纸张本身有什么关系？','How much of a note’s value comes from the paper itself?'],'gold'],
 [['1944','1944'],['布雷顿森林体系','Bretton Woods'],['美元和黄金怎样联系其他货币？','How did gold link the dollar to other currencies?'],
 ['布雷顿森林会议确立了战后汇率安排。各国货币对美元维持可调整的固定汇率，美元按每金衡盎司黄金 35 美元定价。官方兑换安排有特定对象。','The postwar framework agreed at Bretton Woods centred on adjustable pegs to the dollar. The dollar was tied to gold at $35 per troy ounce. Official convertibility had a restricted set of holders.'],
 ['按当时的官方比价，350 美元对应 10 金衡盎司黄金。','At that official parity, $350 corresponded to 10 troy ounces of gold.'],'bw'],
 [['1971','1971'],['关闭黄金窗口','The gold window closes'],['美元的兑换承诺发生了什么变化？','What changed for dollar holders?'],
 ['1971 年 8 月，美国暂停外国官方持有者用美元兑换黄金。布雷顿森林汇率安排随后逐步解体。','In August 1971 the United States suspended the conversion of official foreign dollar holdings into gold. The Bretton Woods exchange rate system unravelled over the following years.'],
 ['上一节的 35 美元比价还能用来要求美国兑金吗？','Could a foreign monetary authority still demand gold at the old $35 parity?'],'end'],
 [['今天','Today'],['法定货币与存款','Fiat money & deposits'],['现金和账户余额由谁发行？','Who stands behind cash and deposits?'],
 ['以欧元为例，央行发行的纸币可以用于支付，无需承诺按固定价格兑换黄金。把钱存进商业银行，你持有的是对这家银行的存款债权。','Euro banknotes circulate without a promise to convert them into gold at a fixed rate. When you deposit money at a commercial bank, the deposit is your claim on that bank.'],
 ['同样是 100 欧元，放在钱包与银行账户里，你向谁主张权利？','Compare €100 as banknotes with €100 in a bank account. Who owes you the money?'],'fiat','deposits']
]
function eraView(i){
 const [when,name,q,body,note,...refs]=moneyEras[i]
 const ticks=Array.from({length:60},(_,j)=>`<path d="M100 11v${j%5?4:9}" transform="rotate(${j*6} 100 100)"/>`).join('')
 const guilloche=Array.from({length:24},(_,j)=>`<ellipse cx="100" cy="100" rx="76" ry="47" transform="rotate(${j*7.5} 100 100)"/>`).join('')
 return `<div class="g-time">${moneyEras.map(([date,title],j)=>guideLink(18,j,'<small>'+guideT(date)+'</small>'+guideT(title),i===j?'chosen':'')).join('')}</div>
 <div class="g-period"><div class="g-coin" aria-hidden="true"><svg viewBox="0 0 200 200" fill="none" stroke="currentColor"><circle cx="100" cy="100" r="93"/>${ticks}<g opacity=".72" stroke-width=".62">${guilloche}</g><circle cx="100" cy="100" r="42"/><text x="100" y="111" fill="currentColor" stroke="none" text-anchor="middle" font-size="34">0${i+1}</text></svg></div>
 <div><small>${guideT(when)} · ${guideT(name)}</small><h2>${guideT(q)}</h2><p>${guideT(body)}</p><div class="g-prompt">${guideT(note)}</div>${evidence(...refs)}</div></div>
 <div class="g-more">${i?guideLink(18,i-1,'← '+guideT(moneyEras[i-1][1])):t('各地使用货币的历史彼此交叠。','Monetary forms coexisted across regions.')}${i<6?guideLink(18,i+1,guideT(moneyEras[i+1][1])+' →'):guideLink(19,0,guideT(guideChapters[1])+' →')}</div>`
}
const bankPaths=[['同行转账','Same bank'],['境内跨行','Domestic interbank'],['跨境代理行','Cross-border correspondent']]
let bookSize=10000
function bankView(i){
 const usd=bookSize.toLocaleString('en-US')
 const titles=[['存款如何在同一家银行内部转移？','How does one bank reassign a deposit?'],['银行之间如何结清美元付款？','How do two banks settle a dollar payment?'],['汇出行没在美联储直接结算，怎么办？','What if the sending bank settles through a correspondent?']]
 const desc=[
 ['双方都在银行 A 开户。银行把付款人的存款负债转到收款人名下，存款负债总额不变。','Both customers use Bank A. It reallocates its deposit liabilities from one customer to the other. Total deposits at the bank stay constant.'],
 ['假设两家美国银行直接参与 Fedwire。美联储把准备金从银行 A 的账户划到银行 B 的账户。银行 B 再贷记收款人。','Assume two US banks participate directly in Fedwire. The Federal Reserve transfers reserves from Bank A to Bank B. Bank B credits the recipient.'],
 ['深圳的银行 A 在美国代理行 C 存有美元。同一笔余额是 A 的资产（Nostro），也是 C 对 A 的负债（Vostro）。C 和纽约的收款行 B 直接参与 Fedwire。','Bank A in Shenzhen holds dollars with US correspondent C. The balance is A’s asset (nostro) and C’s liability (vostro). C and the recipient’s New York bank B participate directly in Fedwire.']
 ]
 const a=t('汇出行 A','Sending bank A'), b=t('收款行 B','Receiving bank B'), c=t('美国代理行 C','US correspondent C'), fed=t('美联储','Federal Reserve')
 const payer=t('付款人存款','Payer deposit'),recipient=t('收款人存款','Recipient deposit'),res=t('准备金','Reserves')
 const rows=i===0?[[t('银行 A','Bank A'),payer,recipient]]:[
 [a,payer,i===2?t('存放 C 的美元','USD held at C'):res],
 ...(i===2?[[c,t('应付 A 的存款','Deposit owed to A'),res]]:[]),
 [fed,(i===2?'C':'A')+' · '+res,'B · '+res],
 [b,res,recipient]]
 return `<div class="g-picks">${bankPaths.map((x,j)=>guideLink(19,j,guideT(x),j===i?'chosen':'')).join('')}</div>
 <div class="g-bank"><div><small>${t('美元转账模拟','USD simulation')}</small><h2>${guideT(titles[i])}</h2><p>${guideT(desc[i])}</p>
 <div class="g-picks">${[1000,10000,100000].map(n=>btn('$'+n.toLocaleString('en-US'),'bookSize='+n+';renderGuide()',bookSize===n?'chosen':'')).join('')}</div>
 <p class="g-caption">${t('假设存款足额，无费用、换汇和在途余额。仅列付款完成后的净变化。','Assume sufficient balances, no fees, FX or items in transit. Entries show net changes after completion.')}</p></div>
 <div class="g-books"><small>${t('分机构查看账簿','Books by institution')}　 /　 USD ${usd}</small>${rows.map(([who,left,right])=>{
 const transfer=i===0||who===fed, receiving=who===b
 return `<div class="g-entry"><strong>${who}</strong>${[left,right].map((l,k)=>`<div><span>${l}</span><b>${receiving||(transfer&&k)?'+':'−'}${usd}</b></div>`).join('')}</div>`}).join('')}</div></div>
 <div class="g-prompt">${t('核对结果','Check')}　${[t('银行 A 对两位客户的负债一减一增，合计变化为零。','The two changes in Bank A’s deposit liabilities sum to zero.'),t('银行 A 和 B 的准备金总额不变，两家银行的资产和负债各自同步变化。','Combined reserves stay constant. Assets and liabilities change together at each bank.'),t('A 的同业存款与 C 的对应负债同步下降。美联储只在 C 与 B 之间调整准备金。','A’s correspondent deposit and C’s matching obligation both fall. The Fed transfers reserves only between C and B.')][i]}</div>
 <div class="g-more">${evidence('bis','fed','deposits')}<a href="${langPath(i===2?'wire/3':'ledger/'+(i+1))}">${t('查看分步案例','Step through the case')} →</a></div>`
}
// Each worked example supplies two possible observations and a matching check.
const payGuides=[
 [
  [['供应商批量付款','Supplier batch'],['20 笔付款只有 19 笔回执，要重付吗？','Only 19 of 20 acknowledgements arrived. Retry?'],
   ['假设第 20 笔为 ¥12,800，银行已受理文件。用这笔订单的唯一编号核对逐笔结果。','Suppose the bank accepted the file and the last order is ¥12,800. Match its unique reference against the individual bank results.'],
   [['状态仍未知','Status unknown'],['暂停补付。按原编号查银行处理状态和扣款流水，避免两次扣款。','Hold the retry. Check the original reference with the bank and reconcile debits to avoid a duplicate.']],
   [['确认拒绝且未扣款','Rejected, no debit'],['记录拒绝原因，修正后重新审批。新指令要能追溯至原订单。','Record the rejection, correct the details and seek approval again. Link the replacement to the original.']],
   ['少量付款可逐笔录入。批量文件减少录入工作，但要核对文件总笔数、总金额和逐笔结果。','Manual entry suits small runs. With a file, reconcile the item count, batch amount and individual outcomes.'],'business/2','upload'],
  [['美国工资代发','US payroll'],['发薪文件交给银行，员工就能支取吗？','Can employees spend the money once the file is sent?'],
   ['以美国境内 ACH 贷记为例。雇主提交发薪日和金额，银行通过 ACH 处理，收款行按相应日期入账。','For US direct deposit, the employer supplies the pay date and amounts. Banks process the ACH credits for posting by the receiving institutions.'],
   [['还没到发薪日','Before payday'],['核对生效日、付款账户可用资金和银行受理截止时间。','Check the effective date, available funding and the bank’s cut-off.']],
   [['发薪日仍有一人未收款','One missing credit on payday'],['按该员工的付款编号单独查状态和退回原因。勿重新提交整批工资。','Trace that individual payment and any return reason. Avoid resubmitting the entire payroll.']],
   ['周期发薪可提前安排 ACH 贷记。错过截止时间后，先核实原交易状态，再询问银行可行的补救渠道。','Scheduled payroll can use ACH credits. After a missed cut-off, confirm the original status before discussing alternatives with the bank.'],'guide/20/4','ach'],
  [['跨境货款','Supplier wire'],['纽约供应商少收到 25 美元，差额在哪里？','A New York supplier is $25 short. Where is the difference?'],
   ['假设发票 USD 100,000，收款流水 USD 99,975。25 美元是已知差额，原因还要凭单据核实。','Assume a USD 100,000 invoice and a USD 99,975 credit. The $25 difference is known. Its cause needs supporting records.'],
   [['只有汇出回执','Only a sender receipt'],['取得实际贷记金额、币种和收款行费用明细，再向汇出行查询中间行扣费。','Obtain the credit amount, currency and receiving fees. Ask the sending bank to trace intermediary deductions.']],
   [['已有 25 美元费用凭证','Documented $25 fee'],['核对合同中的费用承担条款，记录净额与费用，再判断是否需要补付。','Check who bears charges under the contract. Record the net amount and fee before deciding on any top-up.']],
   ['同币种电汇要核对费用承担方式。若改用人民币结算，还需双方约定币种、汇率和可用银行路径。','Check the charge terms for a same-currency wire. Switching to RMB also requires agreement on currency, FX and the banking route.'],'wire/4','swift','bis'],
  [['欧元货款','Euro invoice'],['周末要付欧元，能否使用即时转账？','Can a euro invoice be paid instantly on a weekend?'],
   ['假设双方账户位于 SEPA 范围内，付款方希望尽快支付 €8,000。先核对双方机构的方案覆盖。','Both accounts are in the SEPA area and the payer needs to send €8,000 quickly. First check scheme participation.'],
   [['双方均支持即时转账','Both support instant payments'],['核对账户限额、授权与实际可用状态，付款后保留终态回执。','Verify account limits, approvals and availability. Keep the final status after submission.']],
   [['只确认了普通转账','Only standard transfers confirmed'],['向银行确认普通转账的执行日，先与供应商确认可接受的收款时间。','Confirm the standard execution date with the bank and agree on an acceptable receipt time with the supplier.']],
   ['普通 SCT 和即时 SCT Inst 是不同方案。比较两者的银行报价、处理时间和限额。','Standard SCT and SCT Inst are distinct schemes. Compare the provider’s fees, timing and limits.'],'guide/20/3','sepa','instant']
 ],
 [
  [['跨境汇款','Remittance'],['手续费为零，收款人一定拿得更多吗？','Does a zero fee always deliver more?'],
   ['假设总预算 USD 1,000。甲按 7.00 换汇，乙先收 USD 5 再按 7.05 换汇。两者均以人民币到账。','Start with a USD 1,000 budget. A converts at 7.00. B deducts USD 5 and converts at 7.05. Both pay out in CNY.'],
   [['无其他扣费','No further charges'],['甲到账 ¥7,000，乙到账 ¥7,014.75。乙多 ¥14.75。','A delivers ¥7,000. B delivers ¥7,014.75, or ¥14.75 more.']],
   [['乙另扣 ¥20','B deducts another ¥20'],['乙实际到账 ¥6,994.75，比甲少 ¥5.25。额外费用改变了排序。','B delivers ¥6,994.75, or ¥5.25 less than A. The extra deduction reverses the ranking.']],
   ['同一预算下对比净到账额、预计可用时间和费用是否确定。汇率和扣费均为演示假设。','Compare net proceeds, the expected availability date and fee certainty at the same budget. All rates and fees here are illustrative.'],'calculator','send'],
  [['自动扣款','Direct debit'],['每月的电费由谁发起？','Who initiates the monthly utility payment?'],
   ['以美国 ACH 为例。你可以主动发起付款，也可以授权电力公司按约定从账户扣款。','In this US ACH example you can send a payment yourself or authorise a utility to collect it from your account.'],
   [['自己安排转账','I schedule the payment'],['核对金额、执行日和收款信息，确认当月没有另一笔自动扣款。','Check the amount, date and payee. Make sure an automatic collection is not also scheduled.']],
   [['授权商户扣款','The biller collects'],['留存授权和当期账单，核对扣款金额与日期。发现异常及时向银行和商户查询。','Keep the authorisation and bill. Match the amount and debit date. Query discrepancies with the bank and biller promptly.']],
   ['主动付款由付款人安排，授权借记由收款方按约定发起。先核对是哪一种，再判断是否需要手动付款。','A payer schedules a credit. An authorised biller initiates a debit. Identify which applies before making a manual payment.'],'guide/20/4','ach'],
  [['银行卡预授权','Card hold'],['酒店预授权 $300，为什么额度先减少？','Why did a $300 hotel hold reduce my available credit?'],
   ['假设信用卡原有可用额度 $1,700。一笔 $300 的授权可能让可用额度先降至 $1,400。','Assume $1,700 of available credit. A $300 authorisation can initially reduce it to $1,400.'],
   [['仍显示待处理','Still pending'],['先核对商户与授权金额。待处理金额可能改变，尚不能据此认定最终账单金额。','Check the merchant and hold. A pending amount can change before it becomes a posted charge.']],
   [['已入账 $250','Posted at $250'],['若原冻结已全部解除且无其他交易，可用额度为 $1,450。核对是否仍有独立的冻结。','With the original hold fully released and no other activity, $1,450 is available. Check for a separate remaining hold.']],
   ['核对授权记录、已入账金额和可用额度。酒店和发卡行的处理时间可能不同。','Reconcile the authorisation, posted charge and available credit. Hotel and issuer timelines can differ.'],'cards/1','hold'],
  [['购物退款','Card refund'],['商户说已经退款，钱在哪里？','The shop says it refunded me. Where is the money?'],
   ['先看原消费有没有入账。未完成付款的撤销与已入账交易的退款，账面表现可能不同。','First check whether the purchase posted. A cancelled authorisation and a refund of a completed purchase can look different.'],
   [['原交易尚未入账','Purchase not posted'],['问商户是否已撤销授权，再向发卡行查冻结是否解除。原记录可能直接消失。','Ask whether the merchant reversed the authorisation. Check with the issuer for release of the hold. The pending entry may disappear.']],
   [['原交易已入账','Purchase posted'],['留存退款金额、日期和参考编号，核对原卡后续记录。超出商户预计时间后向商户和发卡行查询。','Keep the refund amount, date and reference. Check subsequent activity on the original card. Follow up with the merchant and issuer after the expected date.']],
   ['商户已提交退款与发卡行已经记账是两个进度点。以实际账单和发卡行记录为准。','Merchant submission and issuer posting are separate milestones. Verify the outcome with the statement and issuer.'],'cards/3','refund','hold']
 ]
]
let observed=-1
function situationView(n,i){
 const collection=payGuides[n-21]
 const [name,q,body,a,b,note,path,...refs]=collection[i]
 const href=path==='calculator'?(en?'compare-en.html':'compare.html'):langPath(path)
 const link=path==='calculator'?t('比较汇款成本','Compare costs'):path.startsWith('guide')?t('查看支付百科','Compare systems'):t('打开互动案例','Open case')
 return `<div class="g-picks">${collection.map(([x],j)=>guideLink(n,j,guideT(x),j===i?'chosen':'')).join('')}</div>
 <div class="g-case"><section><small>${guideT(name)} · ${t('模拟案例','Worked example')}</small><h2>${guideT(q)}</h2><p>${guideT(body)}</p><div class="g-prompt">${guideT(note)}</div></section>
 <section class="g-choice"><small>${t('选择你看到的情况','Select an observation')}</small>
 ${[a,b].map(([choice],k)=>`<button aria-pressed="${k===observed}" onclick="selectObservation(${k})">${guideT(choice)}<b>${k===observed?'✓':'→'}</b></button>`).join('')}
 <div id="g-answer" aria-live="polite">${observed<0?t('选择上方一项，查看下一步该核对什么。','Choose an option to see what to check next.'):guideT([a,b][observed][1])}</div></section></div>
 <div class="g-more">${evidence(...refs)}<a href="${href}">${link} →</a></div>`
}
function selectObservation(i){
 observed=i
 renderGuide()
 document.querySelectorAll('.g-choice button')[i].focus({preventScroll:true})
}
let guideNo=18,guideItem=0
function guideRead(id,point){
 guideNo=/^(18|19|2[0-6])$/.test(id)?Number(id):18
 const total=[moneyEras,bankPaths,paymentLayers,...payGuides,flowCases,labCases,riskCases,networkCases][guideNo-18].length
 guideItem=/^[1-9][0-9]?$/.test(point)&&Number(point)<=total?Number(point)-1:0
 observed=-1
 flowSide=0
}
function guideSearch(add){
 const extended=[flowCases,labCases,riskCases,networkCases]
 extended.forEach((rows,j)=>rows.forEach((r,i)=>{
   const n=j+23, tags=[
    ['国际收支 BPM6 current account 进出口','金融账户 投资 bond financial account','dollar recycling 国债','美元贷款 offshore bank'],
    ['存款 贷款 本金','CIP covered interest parity forward points 外汇远期','汇兑成本 markup 基点 FX spread','资金缺口 liquidity shortfall'],
    ['银行流动性 deposit run','PvP 本金风险 principal risk','改户 BEC 收款人','紧急止付 recall','不相容职责 内控 duties'],[]
   ]
   add(6,'guide/'+n+'/'+(i+1),r.name,guideChapters[n-18].slice(0,2),r.title||r.heading||r.keywords,tags[j][i]||'',n)
 }))
 films.forEach((f,i)=>add(7,'motion/'+(i+1),bilingual(f[0]),['分步图解 · 数值变化','Step by step · Balances'],f.slice(1,4),'分步图解 balances'))
 scenes.forEach((s,i)=>add(7,'walk/'+(i+1),s.name,['分步图解 · 业务流程','Step by step · Process'],'分步图解 资金流转 walkthrough process'))
 const groups=[moneyEras,bankPaths,paymentLayers,...payGuides]
 groups.forEach((list,k)=>list.forEach((entry,i)=>{
  const name=[entry[1],entry,[entry[0],entry[0]],entry[0],entry[0]][k]
  const extra=k===0?[entry[0],entry[2],entry[3]]:k===2?entry[1]:k>=3?entry[1]:['存款 deposits','准备金 reserves','Nostro Vostro'][i]
  add(6,'guide/'+(18+k)+'/'+(i+1),name,guideChapters[k].slice(0,2),extra,k===2?entry[2]:'',k===2&&i===2?'支付百科 欧元区':'',18+k)
 }))
}
function guideStrip(){
 return '<div class="g-strip">'+guideChapters.map((row,k)=>guideLink(18+k,0,'<i>'+(18+k)+'</i>'+guideT(row),page===10&&guideNo===k+18?'chosen':'')).join('')+'<a class="'+(page>=11?'chosen':'')+'" href="'+langPath('motion/3')+'"><i>↗</i>'+t('分步图解','Step by step')+'</a></div>'
}
function renderGuide(){
 const k=guideNo-18, item=guideChapters[k]
 const view=[eraView,bankView,directoryView,i=>situationView(21,i),i=>situationView(22,i),flowView,labView,riskView,networkView][k]
 $('main').innerHTML=`<div class="g-wrap">${guideStrip()}<div class="g-title"><small>MONEYATLAS   /   ${guideNo}</small><h1>${guideT(item)}</h1><span>${t(item[2],item[3])}</span></div>${view(guideItem)}<div id="guide-reason">${insightBlock()}</div></div>`
 if(guideNo===20){$('#g-search').value=directoryQuery;listMarkets()}
 positionGuide()
}
function positionGuide(){
 document.querySelectorAll('.g-wrap a.chosen').forEach(a=>a.setAttribute('aria-current','page'))
 const selected=$('.g-wrap .g-strip .chosen'),strip=$('.g-wrap .g-strip')
 if(strip && selected && strip.scrollWidth>strip.clientWidth)strip.scrollLeft=selected.offsetLeft-(strip.clientWidth-selected.offsetWidth)/2
}
