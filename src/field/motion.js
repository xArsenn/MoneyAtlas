// Timeline data are illustrative. Each step identifies the instrument or ledger affected.
const scenes=[
 {name:['货币创造与回笼','Money creation'],path:'guide/24/1',refs:['loans'],steps:[
  ['银行','Bank','借款人','Borrower','CNY 100,000','银行批准贷款额度，尚未放款。','A loan limit is approved. No funds have been drawn.'],
  ['贷款资产','Loan asset','存款负债','Deposit liability','+100,000','放款时银行同时增加贷款资产与客户存款。','At drawdown the bank creates a loan asset and a matching deposit.'],
  ['客户存款','Deposit','贷款本金','Loan principal','−25,000','客户用存款归还本金，两项余额同额减少。','Repayment from the deposit reduces both balances equally.'],
  ['贷款余额','Loan balance','存款余额','Deposit balance','75,000','假设没有其他交易，剩余新增贷款与存款均为 75,000 元。','With no other transactions, the new loan and deposit each stand at CNY 75,000.']
 ]},
 {name:['央行结算','Central bank settlement'],path:'systems/10',refs:['fed'],steps:[
  ['银行 A','Bank A','支付队列','Payment queue','9,000','假设银行 A 有 6,000 可用资金，不能透支。付款指令等待执行。','Bank A has 6,000 available. With no overdraft the order waits.'],
  ['来款','Incoming','银行 A','Bank A','+3,000','先收到 3,000，银行 A 的可用资金升至 9,000。','An incoming payment brings available funds to 9,000.'],
  ['银行 A','Bank A','银行 B','Bank B','9,000','央行借记 A、贷记 B。A 的可用余额降至 0。','The central bank debits A and credits B. A has zero left.']
 ]},
 {name:['跨境汇款','Cross-border wire'],path:'wire/1',refs:['bis','swift','fed'],steps:[
  ['深圳买方','Buyer','汇出行 A','Bank A','USD 100,000','提交已审批的指令，尚未发生银行间结算。','The buyer submits an approved order. Interbank settlement is pending.'],
  ['汇出行 A','Bank A','代理行 C','Correspondent C','SWIFT','汇出行扣款并发出报文，报文记录不能单独证明到账。','Bank A debits the payer and sends a message. Delivery alone cannot confirm account credit.'],
  ['代理行 C','Correspondent C','A 的存款','A’s deposit','−100,000','代理行扣减汇出行存放在本行的美元。','C draws down A’s dollar deposit on its books.'],
  ['代理行 C','Correspondent C','收款行 B','Bank B','Fedwire','在联储账户上完成这两家银行间的结算。','The two banks settle on the Federal Reserve’s books.'],
  ['收款行 B','Bank B','纽约卖方','Seller','+100,000','本例不扣费。卖方核对流水中的美元贷记。','With no fees in this example, the seller checks the dollar credit on the statement.']
 ]},
 {name:['银行卡支付','Card purchase'],path:'cards/1',refs:['hold','refund'],steps:[
  ['持卡人','Cardholder','商户','Merchant','$300','消费前有 1,700 美元可用额度。','Available credit is $1,700 before the purchase.'],
  ['发卡行','Issuer','授权冻结','Card hold','$1,400','授权暂占 300 美元额度，交易尚未入账。','A $300 pending authorisation reduces available credit to $1,400.'],
  ['商户','Merchant','发卡行','Issuer','$300','假设商户按原金额请款，冻结转为已入账消费。','The merchant captures the full amount. The pending charge posts.'],
  ['退款入账','Refund posts','可用额度','Available credit','$1,700','假设全额退款已入账，额度恢复，期间无其他变动。','A full refund posts and credit is restored, assuming no other activity.']
 ]},
 {name:['批量付款','Batch payments'],path:'guide/21/1',refs:['upload','control'],steps:[
  ['经办人','Preparer','复核人','Reviewer','20','核对 20 笔订单的收款人、笔数和总额。','Check beneficiaries, count and total for 20 orders.'],
  ['复核人','Reviewer','银行','Bank','20','文件受理后，还要检查逐笔状态。','File acceptance still requires checking individual results.'],
  ['银行','Bank','财务系统','Treasury','19 / 20','第 20 笔状态未知，暂停补付并按原编号查询。','One result is missing. Hold any retry and trace the original reference.'],
  ['银行流水','Statement','对账结果','Reconciliation','20 / 20','假设查到最后一笔实际扣款。匹配流水后关闭例外，不再补付。','The last debit is located. Match the statement and close the exception without resending.']
 ]},
 {name:['资金池','Cash pooling'],path:'systems/13',refs:['pool'],steps:[
  ['子公司','Subsidiary','归集中心','Pool header','80,000','子公司有 80,000，保留 30,000 作为日常缓冲。','A subsidiary holds 80,000 and retains an operating buffer of 30,000.'],
  ['子公司','Subsidiary','归集中心','Pool header','50,000','按协议实际划转剩余资金，同时记录内部往来。','The surplus is swept under the agreement and recorded on intercompany accounts.'],
  ['归集中心','Pool header','外部借款','External debt','1,500 / yr','若抵减 5% 借款、放弃 2% 存款利息，全年毛节省为 1,500，未计税费。','Replacing 5% debt at the cost of 2% deposit interest saves 1,500 over a year before tax and fees.']
 ]},
 {name:['外汇交易','FX pricing'],path:'guide/24/3',refs:['fx'],steps:[
  ['企业','Company','银行','Bank','USD 10,000','企业买入美元，按 7.20 参考汇率折合 72,000 元。','At a reference rate of 7.20 the base cost is CNY 72,000.'],
  ['参考汇率','Reference','成交汇率','Deal rate','7.2180','加价 25 个基点，汇兑成本增加 180 元。','A 25 bp relative markup adds CNY 180.'],
  ['人民币账户','CNY account','美元账户','USD account','CNY 72,260','计入 80 元费用，人民币支出 72,260 元，买入 1 万美元。','A fee of CNY 80 brings the total to CNY 72,260 for USD 10,000.']
 ]},
 {name:['流动性管理','Liquidity management'],path:'guide/24/4',refs:['intra'],steps:[
  ['期初','Opening','上午','Morning','7,000','6,000 元期初余额加上 1,000 元来款。','A 6,000 opening balance receives 1,000 before noon.'],
  ['中午付款','Noon due','临时缺口','Shortfall','2,000','应付 9,000 元，按时付款尚需 2,000 元。','A payment of 9,000 requires another 2,000 to settle on time.'],
  ['下午收款','Afternoon','日终余额','Close','3,000','若中午可融资，下午收到 5,000 元后归还 2,000 元，忽略利息。','Assume interim funding at noon. An afternoon inflow of 5,000 repays 2,000, leaving 3,000 before interest.']
 ]}
]
let sceneId=2, sceneStep=0, sceneTimer=null, sceneSpeed=1
const sceneLength=()=>scenes[sceneId].steps.length
function scenePause(){clearTimeout(sceneTimer);sceneTimer=null}
function sceneSchedule(){
 scenePause()
 if(sceneStep+1>=sceneLength())return
 sceneTimer=setTimeout(()=>{sceneStep++;sceneSchedule();paintScene()},4800/sceneSpeed)
}
function sceneToggle(){
 if(sceneTimer!==null)scenePause()
 else{if(sceneStep===sceneLength()-1)sceneStep=0;sceneSchedule()}
 paintScene()
}
function sceneSeek(step){
 scenePause()
 sceneStep=Math.max(0,Math.min(sceneLength()-1,step))
 paintScene()
}
function sceneRate(value){
 sceneSpeed=value
 if(sceneTimer!==null)sceneSchedule()
 paintScene()
}
function scenePanel(){
 const s=scenes[sceneId].steps[sceneStep]
 const showMotion=sceneTimer!==null
 return `<div class="ma-projection ${showMotion?'running':''}" style="--duration:${4.8/sceneSpeed}s"><small>${t('流程示意 · 箭头表示步骤顺序','Walkthrough · arrows show sequence')}　/　0${sceneStep+1} — 0${sceneLength()}</small>
 <div class="ma-projectors"><strong>${t(s[0],s[1])}</strong><div><b>${s[4]}</b><i class="ma-wire"></i></div><strong>${t(s[2],s[3])}</strong></div>
 <p>${t(s[5],s[6])}</p></div>`
}
function paintScene(){
 if(page!==12)return
 $('#ma-project').innerHTML=scenePanel()
 $('#film-time').value=sceneStep
 $('#film-back').disabled=sceneStep===0
 $('#film-next').disabled=sceneStep===sceneLength()-1
 $('#film-play').textContent=sceneTimer!==null?t('暂停','Pause'):sceneStep===sceneLength()-1?t('重播','Replay'):t('播放','Play')
 document.querySelectorAll('.ma-cue').forEach((el,i)=>el.setAttribute('aria-current',String(i===sceneStep)))
}
function renderCinema(){
 const entry=scenes[sceneId]
 $('main').innerHTML=`<div class="g-wrap">${guideStrip()}<div class="g-title"><small>MONEYATLAS　/　${t('动态演示','ANIMATIONS')}</small><h1>${guideT(entry.name)}</h1></div>
 ${filmModes(sceneId,true)}<div class="ma-cinema"><div class="ma-films">${scenes.map((c,i)=>`<a href="${langPath('walk/'+(i+1))}" aria-current="${sceneId===i?'page':'false'}"><i>0${i+1}</i> ${guideT(c.name)}</a>`).join('')}</div><div><div id="ma-project" aria-live="polite"></div>
 <input id="film-time" aria-label="${t('步骤','Step')}" type="range" min="0" max="${sceneLength()-1}" step="1" oninput="sceneSeek(+this.value)">
 <div class="ma-controls"><button id="film-back" onclick="sceneSeek(sceneStep-1)" aria-label="${t('上一步','Previous step')}">←</button>
 <button id="film-play" onclick="sceneToggle()"></button><button id="film-next" onclick="sceneSeek(sceneStep+1)" aria-label="${t('下一步','Next step')}">→</button>
 <button onclick="sceneSeek(0)">↺ ${t('重置','Reset')}</button><select aria-label="${t('播放速度','Playback speed')}" onchange="sceneRate(+this.value)">${[0.5,1,1.5,2].map(v=>`<option value="${v}" ${sceneSpeed===v?'selected':''}>${v}×</option>`).join('')}</select></div>
 <div class="ma-cues">${entry.steps.map((s,j)=>`<button class="ma-cue" onclick="sceneSeek(${j})">0${j+1}　${s[4]}</button>`).join('')}</div>
 </div></div><div class="g-more">${evidence(...entry.refs)}${maNext(entry.path,'打开关联案例','Open related case')}</div></div>`
 positionGuide()
 paintScene()
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&page===12){scenePause();paintScene()}})

function filmModes(i,walk){
 const modes=[['motion','数值变化','Balances'],['walk','业务流程','Walkthrough']]
 return '<div class="film-modes">'+modes.map(([path,zh,eng],k)=>
  '<a aria-current="'+(walk===Boolean(k)?'page':'false')+'" href="'+langPath(path+'/'+(i+1))+'">'+t(zh,eng)+'</a>'
 ).join('')+'<span>'+t('两种视图采用独立示例。','Each view uses its own example.')+'</span></div>'
}
