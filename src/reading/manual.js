function manualCalc(which,values,en){
 const [a,b,c,d]=values
 const t=(z,e)=>en?e:z
 const f=n=>n.toLocaleString('en-US',{maximumFractionDigits:2})
 if(which==='balance')return t('差额','Difference')+'    '+f(a-b)
 if(which==='price')return 'A   ¥722,300   ·   B   ¥'+f(722100+a*7.215)+'   ·   B − A   ¥'+f(a*7.215-200)
 if(which==='cash')return t('先付时缺口','Pay first gap')+'   '+f(Math.max(0,b-a))+'   ·   '+t('先收时缺口','Collect first gap')+'   '+f(Math.max(0,b-a-c))+'   ·   '+t('日终净额','Closing net')+'   '+f(a+c-b)
 if(which==='time')return ['Asia/Shanghai','Europe/London','America/New_York'].map((zone,i)=>
  t(['深圳','伦敦','纽约'][i],['Shenzhen','London','New York'][i])+' '+new Intl.DateTimeFormat('en-GB',{timeZone:zone,month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date(Date.UTC(2027,a-1,17,7)))).join('  ·  ')
 const inv=labBook.invoice
 const rows=[
 [t('买方','Buyer'),t('银行存款','Cash'),inv.buyer,-1,t('应付减少','Payable falls')],
 ['A',t('存放 C','Due from C'),inv.nostro,-1,t('对买方存款负债减少','Deposit owed to buyer falls')],
 ['C',t('在美联储存款','Fed balance'),inv.sendingReserve,-1,t('对 A 的负债减少','Amount owed to A falls')],
 [t('美联储','Fed'),t('对 C 的负债','Owed to C'),inv.sendingReserve,-1,t('对 B 的负债','Owed to B')+' 40,000 → '+f(inv.receivingReserve+a)],
 ['B',t('在美联储存款','Fed balance'),inv.receivingReserve,1,t('待分配负债转为卖方存款','Pending credit becomes seller deposit')],
 [t('卖方','Seller'),t('银行存款','Cash'),inv.seller,1,t('应收减少','Receivable falls')]]
 return rows.map(([name,item,n,s,other])=>'<div><b>'+name+' · '+item+'</b><strong>'+f(n)+' → '+f(n+s*a)+'</strong><span>'+other+'</span></div>').join('')
}
function manualChapter(key,en){
 const t=(z,e)=>en?e:z
 const box=(kind,fields,cap)=>'<div class="mx-box" data-kind="'+kind+'">'+fields.map(([label,value])=>'<label>'+label+(kind==='time'?'<select>'+[1,3,7].map(m=>'<option value="'+m+'">'+m+'</option>').join('')+'</select>':'<input type="number" min="0" max="'+cap+'" step="0.01" value="'+value+'">')+'</label>').join('')+'<div class="mx-result" aria-live="polite">'+manualCalc(kind,fields.map(x=>x[1]),en)+'</div></div>'
 const head='<section class="mx" lang="'+t('zh','en')+'"><small>'+t('账务实训　/　教学假设 · 金额可调整','Ledger practice　/　Illustrative values · editable')+'</small>'
 if(!['cn-us','read-1'].includes(key)){
  const v=manualData.cases[key]
  if(!v)return ''
  const dvp=key==='read-8'?'<h3>'+t('换成证券交易会怎样？','What changes for securities?')+'</h3><p>'+t('假设券款对付买入 100 张债券，全价每张 990 元，需备款 99,000 元。若可用资金只有 90,000 元，先核对结算日、托管账户和 9,000 元缺口。再查系统能否部分交收、未交收部分何时重试。券款对付将证券交付与付款相联系，外汇同步交收则联系两个币种的付款。','At a dirty price of 990 each, 100 bonds require 99,000. With only 90,000 available, check settlement date, custody account and the 9,000 shortfall. Ask about partial settlement and retry. Delivery versus payment links securities and cash. Payment versus payment links the two currency legs.')+'</p>':''
  const [a,b,title,name,info,note,why,action]=v
  return head+'<h2>'+t(title,name)+'</h2><p>'+t(info,note)+'</p>'+box('balance',[[t('原金额','Original'),a],[t('减去','Less'),b]],1e10)+'<p>'+t(why,action)+'</p>'+dvp+'</section>'
 }
 const lab=(z,e)=>'<h3>'+t(z,e)+'</h3>'
 const clock=lab('同一时刻，三个工作日历','One instant, three calendars')+'<p>'+t('选 2027 年 1、3 或 7 月的 17 日，固定深圳 15 点。3 月中旬纽约与伦敦切换夏令时的进度不同。这里仅换算钟点，周末、节假日及银行截单另查。','Compare the 17th of January, March or July 2027 at 15:00 Shenzhen. London and New York change clocks on different dates. Check business days and cutoffs separately.')+'</p>'+box('time',[[t('月份','Month'),1]])
 const ledger=lab('把六本账并排放好 · USD','Six books side by side · USD')+'<p>'+t('以下比较付款前与卖方入账后，忽略其他交易。把 100,000 改为 80,000，观察同一存款从不同机构看怎样变化。例中假设付款对应等额应付，且付款完成时债务解除，最多模拟本单未付余额。','Compare opening and final positions with no other transactions. Try 80,000. Assume discharge on completion up to the remaining debt.')+'</p>'+box('books',[[t('本次偿付','Payment'),labBook.invoice.due]],labBook.invoice.due)
 const cash=lab('换个时点，缺口就变了 · USD','Change the order of flows · USD')+'<p>'+t('独立情景。假设 A 在 C 没有透支额度。日终净额按全部执行计算。若先付时有缺口，要融资或等待来款，实际能否等待还取决于截单。','Separate case without overdraft. Closing net assumes all items execute. Bridge a shortfall or wait for receipts if the cutoff permits.')+'</p>'+box('cash',[[t('期初可用','Opening'),80000],[t('付款','Outflow'),100000],[t('来款','Inflow'),50000]],1e9)
 const price=lab('换汇报价的临界点','When does the cheaper quote flip?')+'<p>'+t('另假设需要购汇。A 为 10 万 × 7.22 加 300 元，B 为 10 万 × 7.215 加 600 元。B 每补付 1 美元多花 7.215 元，忽略二次固定费用。200 ÷ 7.215 ≈ 27.72 美元。试试补 25 或 40 美元。','Separate FX case. A costs 100,000 × 7.22 plus 300 yuan. B costs 100,000 × 7.215 plus 600. Each dollar of top-up costs another 7.215 yuan without a second fixed fee. Break-even is about $27.72. Try 25 or 40.')+'</p>'+box('price',[[t('B 另补美元','Extra USD for B'),40]],100000)
 let section=0
 const inserts=['','',ledger+cash,clock,'','',price]
 return head+manualData.wire.map(row=>{
  const s=row[+en]
  return row[0].startsWith('#')?(inserts[section++]||'')+'<h2>'+s.replace(/^#/,'')+'</h2>':'<p>'+s+'</p>'
 }).join('')+'<p>'+t('机制核对 · 2027-01-02　','Sources reviewed · 2027-01-02　')+'<a href="https://www.swift.com/sites/default/files/files/pmpg-cover-payments-market-practice-guidance-v4.1.1.pdf">Swift PMPG · Cover</a>　<a href="https://www.frbservices.org/financial-services/fedwire-funds-service/">Fedwire</a>　<a href="https://www.theclearinghouse.org/payment-systems/CHIPS">CHIPS</a></p></section>'
}
if(typeof document!=='undefined' && document.addEventListener)document.addEventListener('input',event=>{
 const box=event.target.closest?.('.mx-box')
 if(!box)return
 const fields=Array.from(box.querySelectorAll('input,select')),en=box.closest('.mx').lang==='en'
 box.querySelector('.mx-result').innerHTML=fields.every(x=>x.value!==''&&x.validity.valid)?manualCalc(box.dataset.kind,fields.map(x=>Number(x.value)),en):(en?'Enter a value within the limits.':'请输入范围内的有效金额。')
})
