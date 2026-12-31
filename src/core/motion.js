const films=[
['货币创造与回笼|Money creation and repayment','贷款本金|Principal','企业存款|Firm deposit','个人存款|Household deposit',
'0 0 0 00 初始状态|Opening 只追踪本例新增的存款和贷款，忽略利息。|Track only new deposits and debt. Interest is omitted.',
'100 100 0 01 银行发放贷款|Loan origination 银行同时记入贷款资产和企业存款负债。|The bank books a loan asset and a deposit liability together.',
'100 20 80 12 企业发薪|Payroll 企业向个人支付80，存款总额仍是100。|The firm pays 80 in wages. Total deposits remain 100.',
'100 100 0 21 个人消费|Household spending 个人购买商品，80回到企业账户。|A purchase returns 80 to the firm.',
'0 0 0 10 偿还本金|Principal repaid 企业用存款偿还100，贷款和对应存款同时减少。|Repayment reduces the loan and deposits by 100 together.'],
['央行与跨行结算|Central bank settlement','甲行准备金|Bank A reserves','乙行准备金|Bank B reserves','收款人存款|Payee deposit',
'120 40 0 00 付款前|Before payment 两家银行在央行合计持有160准备金。|The two banks hold 160 in reserves at the central bank.',
'60 100 0 01 央行记账|Reserve transfer 付款人存款扣减60，央行将60从甲行转至乙行。|The payer is debited 60. The central bank shifts 60 from A to B.',
'60 100 60 12 收款入账|Payee credited 乙行增加客户存款。准备金总额仍为160。|B credits its customer. Total reserves remain 160.'],
['跨境汇款|Cross-border wire','付款人 USD|Payer USD','在途 USD|In transit USD','收款人 USD|Payee USD',
'100000 0 0 00 提交指令|Instruction sent 报文已发出，示例尚未扣账。|The message is sent. No debit yet.',
'0 100000 0 01 汇出扣账|Debit 汇出行扣账。在途仅表示对账状态。|The bank debits the payer. In transit is a tracking status.',
'0 100000 0 11 银行间结算|Interbank settlement 银行间已结算，收款人尚未入账。|Banks have settled. The beneficiary still awaits credit.',
'0 0 100000 12 到账|Credit 假定无扣费，收款人核对到账10万美元。|With no fees assumed, the payee verifies USD 100,000.'],
['银行卡授权与退款|Card authorisation and refund','可用额度|Available credit','冻结额度|Hold','已入账欠款|Posted debt',
'1000 0 0 00 消费前|Before purchase 信用额度1000，无其他交易。|Credit limit 1,000. No other activity.',
'760 240 0 01 授权|Authorisation 暂占240额度，尚未入账。|A 240 hold reduces available credit.',
'760 0 240 12 入账|Posting 冻结转为欠款，额度不会重复扣减。|The hold becomes debt without a second limit reduction.',
'1000 0 0 20 全额退款入账|Refund posted 假定退款已入账且额度同步恢复。|Assume the posted refund restores credit immediately.'],
['批量付款核对|Batch reconciliation','待提交笔数|Unsent','待确认笔数|Pending','成功笔数|Confirmed',
'20 0 0 00 建立批次|Batch created 以唯一业务编号跟踪20笔。|Track 20 items by unique references.',
'0 20 0 01 已提交|Submitted 受理回执只确认收到请求。|An acknowledgement confirms receipt only.',
'0 1 19 12 一笔超时|One timeout 保留未知状态，按原编号查询。|Keep the unresolved item pending and query its reference.',
'0 0 20 12 核对流水|Reconciled 流水确认最后一笔成功，无需重付。|The statement confirms the final item. No retry needed.'],
['资金池归集|Cash concentration','子公司余额|Subsidiary','主账户余额|Master','外部借款|External debt',
'50000 0 80000 00 归集前|Before sweep 假设同币种且可提前还款。|Assume one currency and permitted prepayment.',
'0 50000 80000 01 上划|Sweep 归集50000，集团现金总额不变。|Moving 50,000 leaves group cash unchanged.',
'0 0 30000 12 还贷|Paydown 借款与现金同时减少50000，忽略手续费。|Debt and cash both fall by 50,000 before fees.'],
['外汇成本拆解|FX cost breakdown','基准成本|Base cost','点差成本|Spread','手续费|Fee',
'72000 0 0 00 基准汇率|Reference rate 购买10000美元，基准汇率7.20，以下均为人民币。|Buy USD 10,000 at 7.20. All values are CNY.',
'72000 180 0 11 加入点差|Apply spread 假设加价25个基点，72000乘以0.25%等于180。|A 25 bp markup costs 72,000 × 0.25% = 180.',
'72000 180 80 22 加入费用|Add fee 另付80，总支出72260元。|Add 80 for a total of CNY 72,260.'],
['流动性排队|Liquidity queue','可用准备金|Free reserves','待付金额|Queued','已付金额|Paid',
'6000 9000 0 11 排队|Queued 逐笔全额结算，假设无日间透支。|Gross settlement with no overdraft. A 9,000 payment must wait.',
'10000 9000 0 00 收到来款|Incoming funds 收到4000，可用余额足以支付。|An incoming 4,000 makes settlement possible.',
'1000 0 9000 02 支付完成|Released 支付9000后，剩余1000。|Settlement consumes 9,000 and leaves 1,000.']
]
let film=0,frameNo=0,rate=1,clock=null
const bilingual=s=>s.split('|')
const wordsFor=s=>bilingual(s)[+en]
function decodeShot(s){
 const [a,b,c,edge,...copy]=s.split(' ')
 const [title,...body]=copy.join(' ').split(' ')
 // Separate the English title from the following Chinese caption.
 const parts=copy.join(' ').match(/^(.+?\|.*?) ([\u3400-\u9fff].*)$/)
 return {values:[+a,+b,+c],edge,title:parts[1],body:parts[2]}
}
function haltFilm(){clearTimeout(clock);clock=null}
function filmPage(){
 const f=films[film]
 $('main').innerHTML=`<article id="cinema"><div class="ma-menu"><strong>◉　MONEYATLAS　 /　19</strong><select aria-label="${t('切换场景','Scene')}" onchange="location.hash=langPath('motion/'+this.value)">${films.map((v,i)=>'<option value="'+(i+1)+'" '+(i===film?'selected':'')+'>'+String(i+1).padStart(2,'0')+'　'+wordsFor(v[0])+'</option>').join('')}</select></div>
 <h1>${wordsFor(f[0])}</h1>
 <div class="ma-board"><svg viewBox="0 0 600 86" aria-hidden="true"><path d="M100 66 Q300 -35 500 66 M100 66 H500" stroke="#91b5a4" opacity=".45" fill="none"/><g id="ma-track"></g></svg>
 <div class="ma-cells">${f.slice(1,4).map(v=>'<div><span>'+wordsFor(v)+'</span><strong></strong><i></i><small></small></div>').join('')}</div></div>
 <div class="ma-caption" aria-live="polite"></div>
 <input aria-label="${t('步骤','Step')}" type="range" min="0" max="${f.length-5}" oninput="seekFilm(+this.value)">
 <div class="ma-controls"><button onclick="seekFilm(0)">↺ ${t('重置','Reset')}</button><button id="ma-prev" onclick="seekFilm(frameNo-1)">← ${t('上一步','Back')}</button><button id="ma-play" onclick="toggleFilm()"></button><button id="ma-next" onclick="seekFilm(frameNo+1)">${t('下一步','Next')} →</button><select aria-label="${t('速度','Speed')}" onchange="rate=+this.value;if(clock)runFilm()">${[0.5,1,1.5,2].map(n=>'<option '+(rate===n?'selected':'')+' value="'+n+'">'+n+'×</option>').join('')}</select></div>
 <p>${t('教学示例 · 金色轨迹表示记账或状态变化，数字下方显示相对上一步的变化。','Illustration · Gold traces show accounting or status changes. Deltas compare with the previous step.')} <a href="https://www.bankofengland.co.uk/quarterly-bulletin/2014/q1/money-creation-in-the-modern-economy">${t('延伸阅读 · 英格兰银行货币创造','Further reading · Bank of England on money creation')} ↗</a></p></article>`
 paintFilm()
}
function paintFilm(){
 const frames=films[film].slice(4).map(decodeShot),shot=frames[frameNo],prev=frames[Math.max(0,frameNo-1)]
 const fmt=n=>n.toLocaleString(en?'en-US':'zh-CN')
 document.querySelectorAll('.ma-cells div').forEach((el,i)=>{
  const n=shot.values[i],delta=n-prev.values[i]
  el.querySelector('strong').textContent=fmt(n)
  el.querySelector('small').textContent=delta?(delta>0?'+':'−')+fmt(Math.abs(delta)):'—'
  el.querySelector('i').style.width=100*n/Math.max(1,...frames.map(v=>v.values[i]))+'%'
 })
 const [a,b]=[...shot.edge].map(v=>100+200*Number(v))
 const path='M'+a+' 66 '+(Math.abs(a-b)===400?'Q300 -35 ':'L')+b+' 66'
 const animate=a!==b&&!matchMedia('(prefers-reduced-motion: reduce)').matches
 $('#ma-track').innerHTML='<path d="'+path+'" stroke="#ebc980" stroke-width="3" fill="none"/>'+[100,300,500].map(x=>'<circle cx="'+x+'" cy="66" r="9" fill="'+(x===b?'#ebc980':'#89a99d')+'"/>').join('')+(animate?'<circle r="7" fill="white"><animateMotion dur="'+1.25/rate+'s" begin="indefinite" path="'+path+'"/></circle>':'')
 $('#ma-track animateMotion')?.beginElement?.()
 $('.ma-caption').innerHTML='<b>'+String(frameNo+1).padStart(2,'0')+' / 0'+frames.length+'　'+wordsFor(shot.title)+'</b><p>'+wordsFor(shot.body)+'</p>'
 $('#cinema input').value=frameNo
 $('#ma-prev').disabled=!frameNo
 $('#ma-next').disabled=frameNo===frames.length-1
 filmLabel()
}
function filmLabel(){
 $('#ma-play').textContent=clock?t('Ⅱ 暂停','Ⅱ Pause'):frameNo===films[film].length-5?t('↻ 重播','↻ Replay'):t('▶ 播放','▶ Play')
}
function seekFilm(n){haltFilm();frameNo=Math.max(0,Math.min(n,films[film].length-5));paintFilm()}
function runFilm(){
 haltFilm()
 clock=setTimeout(()=>{
  haltFilm()
  if(page!==10)return
  frameNo++
  if(frameNo<films[film].length-5)runFilm()
  paintFilm()
 },5000/rate)
 filmLabel()
}
function toggleFilm(){
 if(clock){haltFilm();filmLabel();return}
 if(frameNo===films[film].length-5)seekFilm(0)
 runFilm()
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&clock){haltFilm();filmLabel()}})
