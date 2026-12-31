// Approximate geographic anchors for illustrative jurisdictions, not service footprints.
const rails=[
 ['Fedwire','USD','美国','United States',-95,39,0,'联储银行逐笔结算参与机构间的美元付款。','Reserve Banks settle individual dollar transfers between participants.','https://www.frbservices.org/financial-services/fedwire-funds-service/fedwire-funds-service-business-continuity-guide/'],
 ['Pix','BRL','巴西','Brazil',-49,-16,1,'巴西央行建立的即时支付安排，个人与企业可全天候收付款。','Brazil’s central bank established this instant payment scheme for round-the-clock transfers by individuals and businesses.','https://www.bcb.gov.br/en/financialstability/pix_en'],
 ['CHAPS','GBP','英国','United Kingdom',-4,55,0,'英镑当日支付系统，服务于大额及时间敏感的付款，逐笔在央行结算。','Sterling same-day payments for high-value or time-critical transfers settle individually at the central bank.','https://www.bankofengland.co.uk/payments/payment-settlement'],
 ['T2','EUR','欧元区','Euro area',13,47,0,'央行和商业银行通过这一平台实时全额结算欧元付款。','Central and commercial banks settle euro payments in real time on a gross basis.','https://www.ecb.europa.eu/ecb-and-you/explainers/tell-me/html/what-is-t2.en.html'],
 ['SAMOS','ZAR','南非','South Africa',26,-29,0,'南非储备银行运营的实时全额结算系统，处理境内大额付款。','The South African Reserve Bank operates this RTGS system for domestic high-value payments.','https://www.resbank.co.za/en/home/what-we-do/payments-and-settlements/settlement-services'],
 ['CIPS','CNY','中国内地','Mainland China',111,37,2,'人民币跨境支付系统提供跨境人民币清算和结算，区分直接与间接参与者。','CIPS provides cross-border renminbi clearing and settlement with direct and indirect participation.','https://www.cips.com.cn/en/articleFileDir/2026-05/22/664abd3f8c7c473d9cbf0473b90cdc8a.pdf'],
 ['CHATS','HKD','中国香港','Hong Kong SAR',114,22,0,'这里展示港元实时全额结算系统。间接参与者通过直接参与者结算。','This example covers Hong Kong dollar RTGS. Indirect participants settle through direct members.','https://www.hkma.gov.hk/eng/key-functions/international-financial-centre/financial-market-infrastructure/payment-systems/'],
 ['BOJ-NET','JPY','日本','Japan',139,36,0,'日本银行运营的网络处理资金与日本国债结算。这里选取资金转账功能。','The Bank of Japan network handles funds and Japanese government bonds. This entry focuses on funds transfers.','https://www.boj.or.jp/en/about/education/oshiete/kess/i10.htm'],
 ['RITS','AUD','澳大利亚','Australia',135,-26,0,'银行和其他获准机构通过澳大利亚储备银行的系统逐笔全额结算。','Banks and other approved institutions settle obligations individually in the Reserve Bank of Australia’s RTGS system.','https://www.rba.gov.au/payments-and-infrastructure/rits/about.html']
]
const course=[
 ['贷款如何创造存款？','Where does a new deposit come from?','信用创造','Credit creation'],
 ['银行之间用什么付款？','How do banks pay one another?','央行与银行','Central banking'],
 ['一笔付款，经过哪些系统？','Which system handles a payment?','支付系统','Payment systems'],
 ['同一张发票，为什么换汇成本不同？','Why can the same invoice cost more?','外汇市场','FX markets'],
 ['集团有现金，子公司为什么还在借款？','Why borrow when the group has cash?','企业资金池','Cash pooling'],
 ['同样面值，谁负责兑付？','Who stands behind a digital balance?','数字货币','Digital money'],
 ['全球金融基础设施地图','World map of financial infrastructure','全球地图','World map']
]
let chapter=0,rail=0,filter=-1,second=3,instrument=0
const nums=[[10000,25],[6000,9000,1000],[],[10000,72000,25,80],[80000,50000,20000,5,2],[],[]]
const refs=[
 ['Bank of England · Money creation','https://www.bankofengland.co.uk/quarterly-bulletin/2014/q1/money-creation-in-the-modern-economy'],
 ['Bank of England · Settlement','https://www.bankofengland.co.uk/payments/payment-settlement'],
 [],
 ['RBA · Exchange rates','https://www.rba.gov.au/education/resources/explainers/drivers-of-the-aud-exchange-rate.html','ECB · Reference rates','https://www.ecb.europa.eu/ecb-and-you/explainers/tell-me-more/html/role_of_exchange_rates.en.html'],
 ['HSBC · Holcim','https://www.business.hsbc.com/en-gb/insights/holcim','J.P. Morgan · Cash concentration','https://www.jpmorgan.com/payments/client-resource-center/cash-concentration-service-enhancements/international'],
 ['BIS · CBDC','https://www.bis.org/publications/fsi-summary-central-bank-digital-currencies-executive-summary','BIS · Tokenised deposits','https://www.bis.org/publications/bulletin-73-stablecoins-versus-tokenised-deposits-implications-singleness-money']
]
function simulate(k,x){
  const [a,b,c,d,e]=x
  if(k===0){const paid=Math.round(a*b/100);return [paid,a-paid]}
  if(k===1){const short=Math.max(0,b-a-c);return [short,short?a+c:a+c-b,short?0:b]}
  if(k===3){
    // CNY cents, with the reference and execution amounts independently rounded.
    const mid=Math.round(a*b/100),cost=Math.round(a*b*(10000+c)/1000000)
    return [mid,cost,cost-mid,cost+d*100]
  }
  if(k===4){
    const sweep=Math.min(Math.max(a-c,0),b)
    return [sweep,a-sweep,b-sweep,sweep*(d-e)/100]
  }
}
const pretty=n=>n.toLocaleString('en-US',{maximumFractionDigits:2})
const linkOut=(label,url)=>'<a href="'+url+'" target="_blank" rel="noopener">'+label+' ↗</a>'
const switcher=(label,fn,on)=>'<button aria-pressed="'+on+'" onclick="'+fn+'">'+label+'</button>'
function lesson(i){chapter=i;go(8)}
function diagramRows(labels,values){
  return labels.map((label,i)=>'<div><span>'+label+'</span><strong>'+values[i]+'</strong></div>').join('')
}
function exercise(){
 const zh=!en
 const entry=(cn,eng)=>zh?cn:eng
 const settings=[
  [entry('放款时，银行同时记一笔贷款资产和一笔客户存款负债。借款人的存款与债务同步增加，净资产暂时不变。','On origination the bank records a loan asset and a deposit liability. The borrower gains a deposit and an equal debt. Net worth is unchanged.'),
   [[entry('放款额 · USD','Loan · USD'),1000,50000,1000],[entry('偿还本金比例 · %','Principal repaid · %'),0,100,5]],
   entry('假设款项留在本行，并从这笔存款偿还本金。还款时，银行借记存款负债、贷记贷款资产。利息、拨备和费用另计。银行还受资本、流动性、风险与信贷需求约束。','Assume the deposit stays at this bank and pays down principal. The bank debits its deposit liability and credits its loan asset. Interest, provisions and fees are excluded. Capital, liquidity, risk and loan demand constrain lending.')],
  [entry('客户在商业银行持有存款。商业银行在央行持有准备金。假设 A 行向 B 行逐笔付款，双方都直接参与结算。','Customers hold deposits at commercial banks. Banks hold reserves at the central bank. A and B settle directly, one transfer at a time.'),
   [[entry('A 行期初准备金','Opening reserves of A'),0,20000,500],[entry('待付金额','Order amount'),500,20000,500],[entry('已收到的准备金','Reserves received first'),0,10000,500]],
   entry('单位为美元。先计入另一笔已结算来款，再检查余额。本例不允许透支或拆单，余额不足时整笔等待。结算后，央行对 A 的负债减少，对 B 的负债等额增加。现实中的日间信用和排队规则因系统而异。','USD. Apply a separate incoming transfer first. This model allows no overdraft or partial execution. A shortfall queues the entire order. On settlement the central bank shifts liabilities from A to B. Intraday credit and queuing rules vary.')],
  null,
  [entry('企业需要买入美元支付发票。浮动汇率市场上，订单供求、利差预期与风险偏好会改变报价。这里手动设定参考价，银行在卖出美元时加价。','An importer buys dollars. In floating markets order flow, expected rate differences and risk appetite can move quotes. Set an illustrative reference rate and a dealer markup for selling USD.'),
   [[entry('发票 · USD','Invoice · USD'),1000,100000,1000],[entry('每美元人民币参考价','Reference CNY per USD'),60000,85000,50],[entry('加价 · 基点','Markup · bp'),0,200,1],[entry('固定费 · CNY','Fee · CNY'),0,500,10]],
   entry('人民币支出 = 美元金额 × 参考价 × (1 + 基点 ÷ 10,000) + 固定费。成交本金四舍五入到分。参考价为虚构输入，实际报价还取决于交易时间、金额和市场制度。','Cost in CNY = USD invoice × reference × (1 + bp ÷ 10,000) + fee. Round converted principal to cents. The example is synthetic. Actual quotes depend on timing, size and the market regime.')],
  [entry('甲公司持有现金，乙公司有可提前归还的外部债务。集团先留足甲的运营资金，再通过实体资金池向乙调拨。','Company A has cash and B has external borrowing that can be prepaid. A physical pool keeps an operating buffer at A before directing surplus to B.'),
   [[entry('甲现金','Cash at A'),0,200000,1000],[entry('乙外部借款','External debt at B'),0,200000,1000],[entry('甲最低留存','A’s target buffer'),0,100000,1000],[entry('借款年利率 · %','Debt rate · %'),0,10,0.5],[entry('存款年利率 · %','Deposit rate · %'),0,10,0.5]],
   entry('同币种美元，按一年静态余额估算。调拨形成集团内部往来，合并时抵销。名义池可按余额计算利息而不实际划转本金。本例忽略税费、限额和提前还款成本，跨境安排需另核当地规则。','USD balances held constant for one year. Intercompany claims cancel on consolidation. A notional pool may offset balances for interest without moving principal. Taxes, limits and prepayment charges are excluded. Cross-border rules vary.')]
 ][chapter]
 return '<p>'+settings[0]+'</p><div class="studygrid"><div>'+settings[1].map(([label,min,max,step],i)=>
 '<label>'+label+'<b id="read'+i+'"></b><input type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+nums[chapter][i]+'" oninput="nums[chapter]['+i+']=this.valueAsNumber;refreshStudy()"></label>').join('')+
 '</div><div id="result" aria-live="polite"></div></div><p>'+settings[2]+'</p>'
}
function refreshStudy(){
 const k=chapter,x=nums[k],r=simulate(k,x)
 x.forEach((n,i)=>{const label=k===3&&i===1?(n/10000).toFixed(4):pretty(n)
 $('#read'+i).textContent=label
 const input=$('#read'+i).nextElementSibling
 input.setAttribute('aria-valuetext',label)})
 let out
 if(k===0)out=diagramRows(en?['Loan and deposit created','Principal paid back','Loan outstanding','Deposit remaining']:['新增贷款与存款各','已偿还本金','剩余贷款','剩余存款'],[x[0],r[0],r[1],r[1]].map(pretty))
 if(k===1)out=diagramRows(en?['Status','Funding gap','Closing reserves of A','Increase at B']:['指令状态','资金缺口','A 行期末准备金','B 行准备金增加'],[r[0]?t('等待','Queued'):t('已结算','Settled'),...r.map(pretty)])
 if(k===3)out=diagramRows(en?['Dealer rate ≈','Reference cost','Markup cost','Total CNY']:['银行卖出价约','按参考价折算','加价成本','人民币总支出'],[(x[1]*(10000+x[2])/1e8).toFixed(6),...[r[0],r[2],r[3]].map(n=>pretty(n/100))])
 if(k===4)out=diagramRows(en?['Transfer','Cash left at A','Debt left at B','Annual benefit']:['实体调拨','甲剩余现金','乙剩余外部借款','年化净收益'],r.map(pretty))+
 (x[0]<x[2]?t('甲的现金已低于留存目标。','A is below its target buffer.'):r[3]<0?t('利差为负，按此规则调拨会增加成本。','Negative spread. This sweep raises costs.'):'')
 $('#result').innerHTML=out
}

function digitalMoney(){
 const products=[
 ['零售央行数字货币','Retail CBDC','中央银行','Central bank','持有人对央行的直接债权。通过钱包服务商访问时，应区分服务商和发行人。','A direct claim on the central bank. A wallet provider may distribute it without being the issuer.','钱包服务中断时，如何恢复访问？','How can users regain access after a wallet outage?'],
 ['代币化存款','Tokenised deposit','商业银行','Commercial bank','这里假设代币代表对开户行的存款债权。跨行转移可配合央行货币结算。存款保障资格取决于具体制度。','Here the token represents a deposit claim on its bank. Interbank transfers can settle in central bank money. Deposit protection depends on the regime.','谁在收款行建立新的存款债权？','Who records the new deposit at the receiving bank?'],
 ['法币稳定币','Fiat stablecoin','私人发行安排','Private arrangement','市场成交价可偏离目标面值。直接赎回资格、费用、储备资产与持有人权利取决于条款。','Market prices may diverge from the peg. Direct redemption eligibility, fees, backing and holder rights depend on terms.','假设二级市场报价为 0.97，卖出 100 单位只得 97，尚未扣费。','At an illustrative price of 0.97, selling 100 units yields 97 before fees.']
 ]
 const a=products[instrument]
 return '<p>'+t('同样在钱包里显示 100 单位，先查清发行人和持有人的权利，再判断如何换回其他形式的货币。','A wallet shows 100 units. Identify the issuer and the holder’s rights before assuming how those units can convert.')+'</p><div class="choices">'+products.map((v,i)=>switcher(t(v[0],v[1]),'instrument='+i+';draw()',i===instrument)).join('')+'</div><div class="panel"><small>'+t('发行主体','Issuer')+'</small><h3>'+t(a[2],a[3])+'</h3><p>'+t(a[4],a[5])+'</p><strong>'+t(a[6],a[7])+'</strong></div>'
}
function railName(i){const r=rails[i];return r[0]+' · '+r[1]}
function railCard(i){
 const a=rails[i]
 return '<section class="panel"><small>'+t(a[2],a[3])+'　/　'+t(['大额与银行间','零售即时','跨境人民币'][a[6]],['Wholesale & interbank','Instant retail','Cross-border RMB'][a[6]])+'</small><h3>'+railName(i)+'</h3><p>'+t(a[7],a[8])+'</p>'+linkOut(t('机构资料','Institutional source'),a[9])+'</section>'
}
function compareRails(){
 const selector=(idx,key,label)=>'<label>'+label+'<select onchange="'+key+'=Number(this.value);draw();document.getElementById(this.id).focus({preventScroll:true})" id="pick'+key+'">'+rails.map((r,i)=>'<option value="'+i+'" '+(idx===i?'selected':'')+'>'+railName(i)+'</option>').join('')+'</select></label>'
 return '<p>'+t('从客户指令开始，区分传递支付信息、核算应收应付、最终结算三个环节。比较两项安排服务的币种、对象和环节。','Start with the customer order. Separate messaging, clearing obligations and final settlement. Compare currencies, users and functions.')+'</p><div class="pair"><div>'+selector(rail,'rail',t('系统一','First system'))+railCard(rail)+'</div><div>'+selector(second,'second',t('系统二','Second system'))+railCard(second)+'</div></div><p>'+(
 rail===second?t('两侧相同，请切换一个系统。','Choose a different system on one side.'):
 rails[rail][6]!==rails[second][6]?t('两者的主要用途不同。客户看到的即时确认与银行间结算属于不同层面。','Their primary functions differ. Customer confirmation and interbank settlement are separate events.'):
 t('即使两侧都处理银行间付款，跨币种支付仍需安排外汇交易及两种货币的交收。','Even when both systems handle interbank transfers, a currency conversion still requires an FX trade and settlement of both legs.'))+'</p>'
}
function atlasMap(){
 const visible=rails.map((_,i)=>i).filter(i=>filter<0||rails[i][6]===filter)
 const pin=i=>'<button class="pin" aria-label="'+railName(i)+'" style="left:'+((rails[i][4]+180)/3.6)+'%;top:'+((90-rails[i][5])/1.8)+'%" aria-pressed="'+(rail===i)+'" onclick="rail='+i+';draw()">'+(i+1)+'</button>'
 return '<p>'+t('选择编号或下方系统名，查看功能与机构资料。示意位置代表相关市场，不代表服务覆盖范围或机房所在地。','Choose a marker or name for details and sources. Approximate locations indicate markets, not coverage or data centres.')+'</p><div class="choices">'+
 (en?['All','Wholesale & interbank','Instant retail','Cross-border RMB']:['全部','大额与银行间','零售即时','跨境人民币']).map((name,i)=>switcher(name,'chooseFilter('+(i-1)+')',filter===i-1)).join('')+'</div>'+
 `<section id="orbit"></section><div class="world"><svg viewBox="0 0 720 360" aria-hidden="true">
 <path d="M22 46L55 37 78 48 124 34 166 47 203 30 229 56 196 70 205 85 177 98 170 112 157 129 143 119 128 128 142 143 163 151 184 163 178 171 157 160 128 151 113 132 100 122 89 104 70 82 57 61 23 67Z
 M240 28L291 16 312 33 273 61 252 59Z M181 162L203 155 224 164 242 179 269 194 250 224 239 229 227 254 213 268 220 290 202 281 198 240 189 219 171 196 168 179Z
 M326 116L344 104 377 107 395 115 416 115 439 154 459 155 442 178 441 203 430 209 416 239 393 250 378 220 375 193 362 173 341 171 328 157 323 138Z
 M340 103L345 91 359 90 353 74 370 66 371 51 404 34 422 43 458 44 485 32 528 29 550 39 595 30 647 43 681 39 713 56 671 79 653 69 633 98 616 104 603 130 580 138 566 163 553 148 538 138 513 163 499 136 472 129 450 143 426 115 399 102 376 99 363 89 355 102Z
 M341 61L352 70 348 82 338 80Z M639 92L644 105 632 117 628 112Z M551 169L576 182 595 191 575 191Z M586 162L598 151 608 173 590 176Z M625 170L660 174 664 189 636 183Z
 M586 222L609 211 619 196 640 200 650 214 657 202 671 230 662 253 642 261 622 246 592 251Z M696 248L703 259 689 274 682 271Z M451 214L460 206 453 231 446 236Z"/>
 </svg>`+visible.map(pin).join('')+'</div><div class="choices places">'+visible.map(i=>switcher((i+1)+' · '+rails[i][0],'rail='+i+';draw()',i===rail)).join('')+'</div>'+railCard(rail)+btn(t('加入系统对比','Compare systems')+' →','second=rail===0?3:0;lesson(2)','backlab')
}
function chooseFilter(i){filter=i;if(i!==-1)rail=rails.findIndex(r=>r[6]===i);draw()}
function renderStudy(){
 const i=chapter
 if(i===6&&filter!==-1&&rails[rail][6]!==filter)filter=-1
 const links=refs[i]||[]
 const body=i===6?atlasMap():i===5?digitalMoney():i===2?compareRails():exercise()
 $('main').innerHTML='<article class="study"><small>MONEYATLAS　 /　 '+t('货币与金融体系','MONEY & FINANCIAL SYSTEMS')+'</small><div class="choices chapters">'+course.map((a,j)=>switcher(String(9+j).padStart(2,'0')+'　'+t(a[2],a[3]),'lesson('+j+')',j===i)).join('')+'</div><h2>'+t(...course[i])+'</h2>'+body+
 '<div class="notes">'+t('教学模拟 · 资料核验 2026-12-27','Illustrative models · Sources reviewed 2026-12-27')+'　'+links.map((a,j)=>j%2?'':linkOut(a,links[j+1])).join('　')+'</div>'+
 '<div class="nextstudy">'+btn('← '+t('首页','Home'),'go(0)')+btn(t(...course[(i+1)%7].slice(2))+' →','lesson('+((i+1)%7)+')')+'</div></article>'
 if(i===6) mountGlobe()
 if(nums[i].length)refreshStudy()
}
