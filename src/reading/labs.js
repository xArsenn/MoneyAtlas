// Text-first diagrams. Each example has an initial, readable calculation.
function deskIndex(en){
 const entries=[
  ['wire/1','追踪美元汇款','Trace a wire','六本账与代理行','Six books and correspondents'],
  ['field/connect','查一条报文','Read a message','从提交到退回','Initiation through return'],
  ['read/3','试算清算资金','Model settlement','逐笔与轧差','Gross and net'],
  ['field/coffee','拆分商户费','Allocate fees','收单与对账','Acquiring and payout'],
  ['field/cn','对比市场','Compare markets','十地系统与接入','Ten market profiles'],
  ['field/forecast','排现金日历','Plan liquidity','付款顺序与缺口','Sequencing and shortfalls']
 ]
 return '<div class="desk-list">'+entries.map(([path,z,e,cz,ce],i)=>'<a href="'+langPath(path)+'"><small>0'+(i+1)+'</small><strong>'+(en?e:z)+'</strong><span>'+(en?ce:cz)+'</span></a>').join('')+'</div>'
}
function deskCalculation(mode,v,en,staticPage){
 const t=(a,b)=>en?b:a, pick=(r,i)=>r[i+Number(en)]
 const fmt=n=>n.toLocaleString('en-US',{maximumFractionDigits:2})
 const pair=(l,r)=>'<div class="pair"><b>'+l+'</b><span>'+r+'</span></div>'
 const measure=(title,n,base)=>pair(title,fmt(n))+'<div class="scale"><div style="width:'+Math.max(0,Math.min(100,100*n/(base||1)))+'%"></div></div>'
 const [a,b,c,d]=v
 const inv=labBook.invoice
 if(mode==='route'){
  const cols=[
   [t('A 和 B 是同一家银行','Same bank A and B'),t('内部转账凭证','Internal transfer'),t('付款人与卖方存款一减一增。没有对外准备金划转。','One customer deposit falls and the other rises. No external reserve transfer.')],
   [t('A 在 B 直接开户','A holds an account at B'),t('B 出具给 A 的账户流水','B’s statement for A'),t('B 对 A 的存款负债减少，等额增加对卖方的负债。','B owes less to A and more to the seller.')],
   [t('双方共用代理行 C','Shared correspondent C'),t('C 给 A 和 B 的两条记录','Two entries at C'),t('C 将负债从 A 转到 B。B 还要另记卖方存款。','C transfers a liability from A to B. B still has to credit the seller.')],
   [t('C 与 B 经央行结算','C settles with B via central bank'),t('C 的扣账、银行间参考、卖方贷记','C debit, settlement reference and seller credit'),t('C 准备金','C reserves')+' '+fmt(inv.sendingReserve)+' / '+fmt(inv.sendingReserve-b)+'　'+t('B 准备金','B reserves')+' '+fmt(inv.receivingReserve)+' / '+fmt(inv.receivingReserve+b)]
  ][a]
  return pair(t('账户关系','Account structure'),cols[0])+pair(t('中间层 · 期初 / 期末','Interbank · before / after'),cols[2])+pair(t('留存证据','Evidence'),cols[1])+pair(t('买方余额','Buyer balance'),fmt(inv.buyer-b))+pair(t('卖方入账后','After seller credit'),fmt(inv.seller+b))+pair(t('未清应付','Still due'),fmt(inv.due-b))
 }
 if(mode==='net'){
  // Three transfers A to B, B to C, C to A. Recycle each receipt.
  const gross=a+Math.max(0,b-a)+Math.max(0,c-b)
  const net=[a-c,b-a,c-b],fund=net.reduce((s,x)=>s+Math.max(0,x),0)
  return measure(t('指令总额','Total value'),a+b+c,a+b+c)+measure(t('按列示顺序逐笔所需期初资金','Opening funds, sequential gross'),gross,a+b+c)+measure(t('一批轧差的净付资金','Funding, one net batch'),fund,a+b+c)+pair(t('期初资金之差','Funding difference'),fmt(gross-fund))+pair(t('净付为正，净收为负','Positive pays, negative receives'),net.map((n,i)=>'ABC'[i]+' '+fmt(n)).join('　'))
 }
 if(mode==='fee'){
  const gross=Math.round(a*100),fees=[b,c,d].map(n=>Math.round(gross*n/10000)),rest=fees[0]-fees[1]-fees[2]
  return pair(t('商户实收','Merchant receives'),fmt((gross-fees[0])/100))+pair(t('总手续费','Total fee'),fmt(fees[0]/100))+measure(t('发卡侧','Issuer'),fees[1]/100,fees[0]/100)+measure(t('网络','Network'),fees[2]/100,fees[0]/100)+measure(t('收单侧成本前余额','Acquirer before costs'),rest/100,fees[0]/100)+(rest<0?'<p>'+t('收单侧承担差额。核对补贴或报价口径。','Acquirer shortfall. Check subsidies and rate definitions.')+'</p>':'')
 }
 if(mode==='messages'){
  const r=labBook.messages[a]
  return pair(r[0],pick(r,1))+'<code>'+r[3]+'</code><p>'+pick(r,4)+'</p>'
 }
 if(mode==='market'){
  return '<div class="market-pair">'+[a,b].map(i=>{
   const r=labBook.markets[i],href=staticPage?'../'+r[0]+'/':'#/'+t('zh','en')+'/field/'+r[0]
   return '<div><strong>'+pick(r,1)+' · '+r[3]+'</strong>'+pair(t('大额 / 结算','Wholesale / settlement'),r[4])+pair(t('批次或收款方式','Batch or collection'),r[5])+pair(t('另查','Also check'),r[6])+'<p>'+pick(r,7)+'</p><a href="'+href+'">'+t('阅读当地指南','Read local guide')+'</a></div>'
  }).join('')+'</div>'
 }
}
function labWidget(mode,en,staticPage,slug){
 const t=(a,b)=>en?b:a
 const locales=labBook.markets.map(r=>r[en?2:1])
 const idx=Math.max(0,labBook.markets.findIndex(r=>r[0]===slug))
 const defs={
  route:[t('换一家代理行，哪本账消失了？','Which book drops out?'),t('改变开户关系，再看一笔付款需要哪些凭证。假设足额到账，金额单位为美元。','Change account relationships to compare evidence. Assume full delivery in USD.'),[[t('银行关系','Relationship'),3,[t('同行','Same bank'),t('直接开户','Direct account'),t('共同代理行','Shared agent'),t('跨行结算','Interbank')]],['USD',labBook.invoice.due,labBook.invoice.due]]],
  net:[t('三笔付款需要多少启动资金？','How much cash starts the cycle?'),t('假设同币种、无透支，到账可立即复用。逐笔时 A 先付全款，B 和 C 只补各自收到后仍不足的部分。轧差时只加总各行净应付。','One currency, no credit and immediate reuse. A funds its first payment. B and C cover any excess over receipts. For net settlement add only positive net obligations.'),[['A → B',100],['B → C',90],['C → A',80]]],
  fee:[t('拆一笔商户手续费','Follow the merchant fee'),t('独立算例。1 基点为 0.01%，三个费率都以消费额为基数，各项四舍五入到分。调整总费率，观察收单侧剩余。','Separate illustration. One basis point is 0.01%. All rates apply to gross sales, rounded to cents. Adjust the merchant rate to test the residual.'),[[t('消费额','Sale'),10000],[t('商户费率 · 基点','Merchant bp'),60,10000],[t('发卡 · 基点','Issuer bp'),40,10000],[t('网络 · 基点','Network bp'),5,10000]]],
  messages:[t('读懂一条银行回执','Read a bank message'),t('选择报文查用途。片段省略版本、命名空间及必填项，不能直接发送。拒绝、退回和成功是不同情景，企业能收到的内容取决于签约渠道。','Illustrative fields omit versions, namespaces and required elements. These are separate scenarios, not transmittable messages. Customer visibility depends on the bank.'),[[t('ISO 20022 报文','ISO 20022 message'),0,labBook.messages.map(r=>r[0]+' · '+r[en?2:1])]]],
  market:[t('两地支付工具怎么选？','Compare two payment markets'),t('按业务查找系统、方案和账户标识。左右两列仅供比较，不代表两地系统互联。限额、时点和参与资格需向经办行核实。','Compare infrastructure, schemes and identifiers. Side-by-side display implies no interconnection. Verify limits, timing and eligibility with the bank.'),[[t('市场一','First market'),idx,locales],[t('市场二','Second market'),idx===1?0:1,locales]]]
 }
 const [title,desc,fields]=defs[mode]
 const controls=fields.map(([label,num,opt])=>'<label>'+label+(Array.isArray(opt)?'<select>'+opt.map((s,i)=>'<option value="'+i+'"'+(i===num?' selected':'')+'>'+s+'</option>').join('')+'</select>':'<input type="number" min="0" max="'+(opt||100000000)+'" step="0.01" value="'+num+'">')+'</label>').join('')
 return '<section class="workpad" data-model="'+mode+'" lang="'+t('zh','en')+'" data-static="'+Number(staticPage)+'"><h3>'+title+'</h3><p>'+desc+'</p><div class="choices-lab">'+controls+'</div><div class="result-lab" aria-live="polite">'+deskCalculation(mode,fields.map(f=>f[1]),en,staticPage)+'</div></section>'
}
function labPage(key,en,staticPage=false){
 const row=labBook.desks[key]
 if(!row)return ''
 const t=(a,b)=>en?b:a
 const modes=labBook.markets.some(m=>m[0]===key)?['market']:({
  'cn-us':['route','messages'],'read-1':['route','messages'],'read-3':['net'],'read-6':['fee'],'read-9':['net'],connect:['messages'],coffee:['fee'],automation:['messages'],'read-12':['market']
 }[key]||[])
 const more=(labBook.operations[key]||[]).map(r=>'<h3 class="note-title">'+r[+en]+'</h3>'+[2,4,6].map(i=>'<p>'+r[i+Number(en)]+'</p>').join('')).join('')
 const refs=({cn:[17,18],coffee:[20,21],us:[22],ch:[19],'read-1':[0,1,3],'cn-us':[0,1,3],connect:[0,1],automation:[0,1],'read-8':[2,12],'read-2':[4],'read-3':[6,12],'read-9':[12],'read-11':[9],'read-12':[3,6],controls:[8]}[key]||[])
 const names={0:'ISO 20022',1:'Fedwire',2:'CLS',3:'CPMI',4:'Bank of England',6:'BIS',8:'FCA',9:'mBridge',12:'PFMI',17:'PBOC',18:'CFXPS',19:'SIX',20:'EMVCo QR',21:'EMVCo Contactless',22:'CHIPS'}
 return '<div class="journal"><small>'+t('实务分析　/　情景假设','Case note　/　Illustrative scenario')+'</small><h2>'+row[+en]+'</h2><p>'+row[2+Number(en)]+'</p><p>'+row[4+Number(en)]+'</p>'+more+modes.map(k=>labWidget(k,en,staticPage,key)).join('')+(refs.length?'<div class="reading-refs">'+t('资料查阅','References')+' · 2027-01-02　'+refs.map(i=>'<a href="'+labBook.sources[i]+'">'+names[i]+'</a>').join('　')+'</div>':'')+'</div>'
}
if(typeof document!=='undefined')document.addEventListener('input',e=>{
 const box=e.target.closest?.('.workpad')
 if(!box)return
 const fields=Array.from(box.querySelectorAll('input,select')),english=box.lang==='en'
 box.querySelector('.result-lab').innerHTML=fields.every(f=>f.value!==''&&f.validity.valid)?deskCalculation(box.dataset.model,fields.map(f=>Number(f.value)),english,box.dataset.static==='1'):(english?'Check the amount and range.':'请检查金额与取值范围。')
})
