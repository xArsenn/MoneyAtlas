// Synthetic balance sheets in whole USD. Debit-positive journal convention.
const lab={cross:1,amount:10000,book:2}
function buildBooks(cross,n){
  if(!Number.isInteger(n)||n<1||n>30000)throw RangeError('USD 1–30,000')
  const buyer=['付款企业','Buyer'], seller=['供应商','Supplier']
  const asset='A',liability='L',capital='E'
  const equity=[capital,'权益','Equity',10000,0]
  const reserves=['存放央行准备金','Reserves at the Fed']
  const dueBuyer=['付款企业存款','Buyer deposit']
  const dueSeller=['供应商存款','Supplier deposit']
  const depositB=cross?['B 行存款','Deposit at B']:['A 行存款','Deposit at A']
  const x=cross?n:0
  // Account tuples contain type, labels, opening amount, signed debit.
  const entries=[
    [buyer,[
      [asset,'A 行存款','Deposit at A',50000,-n],
      [liability,'应付账款','Trade payable',30000,n],
      [capital,'权益','Equity',20000,0]]],
    [seller,[
      [asset,...depositB,10000,n],
      [asset,'应收账款','Trade receivable',30000,-n],
      [capital,'权益','Equity',40000,0]]],
    [['银行 A','Bank A'],[
      [asset,...reserves,60000,-x],
      [asset,'其他资产','Other assets',40000,0],
      [liability,...dueBuyer,50000,n],
      ...(!cross?[[liability,...dueSeller,10000,-n]]:[]),
      [liability,'其他负债','Other liabilities',cross?40000:30000,0],equity]],
    [['银行 B','Bank B'],[
      [asset,...reserves,40000,x],
      [asset,'其他资产','Other assets',60000,0],
      ...(cross?[[liability,...dueSeller,10000,-n]]:[]),
      [liability,'其他负债','Other liabilities',cross?80000:90000,0],equity]],
    [['美联储','Federal Reserve'],[
      [asset,'证券','Securities',110000,0],
      [liability,'A 行准备金','Reserves of A',60000,x],
      [liability,'B 行准备金','Reserves of B',40000,-x],equity]]
  ]
  return entries.map(([name,accounts])=>{
    const lines=accounts.map(([type,zh,en,open,dr])=>{
      const delta=type===asset?dr:-dr
      return {type,label:[zh,en],open,dr,delta,close:open+delta}
    })
    const totals=key=>['A','L','E'].map(type=>lines.reduce((s,r)=>s+(r.type===type?r[key]:0),0))
    const before=totals('open'), after=totals('close')
    const debit=lines.reduce((s,r)=>s+Math.max(r.dr,0),0)
    const credit=lines.reduce((s,r)=>s+Math.max(-r.dr,0),0)
    const balanced=debit===credit && [before,after].every(([a,l,e])=>a===l+e)
    return {name,lines,before,after,debit,credit,balanced}
  })
}
function changeLab(key,value){
  if(key==='amount'&&(!Number.isInteger(value)||value<1||value>30000))return
  lab[key]=value
  if(key==='cross')syncAddress()
  const focused=document.activeElement.id
  renderLedger()
  if(focused)document.getElementById(focused)?.focus({preventScroll:true})
}
function renderLedger(){
  const books=buildBooks(lab.cross,lab.amount), b=books[lab.book]
  const fmt=n=>n.toLocaleString('en-US')
  const value=n=>n===0?'—':(n>0?'+':'−')+fmt(Math.abs(n))
  const label=pair=>t(...pair)
  const select=(key,v,title)=>`<button type="button" id="lab-${key}-${v}" aria-pressed="${lab[key]===v}" onclick="changeLab('${key}',${v})">${title}</button>`
  const side={A:t('资产','Asset'),L:t('负债','Liability'),E:t('权益','Equity')}
  const balanceRows=b.lines.map(r=>`<tr class="${r.dr?'posted':''}"><th scope="row">${label(r.label)}<small>${side[r.type]}</small></th><td>${fmt(r.open)}</td><td>${value(r.delta)}</td><td>${fmt(r.close)}</td></tr>`).join('')
  const journal=book=>book.lines.filter(r=>r.dr).sort((a,b)=>b.dr-a.dr).map(r=>
    `<div class="journalrow"><span>${r.dr>0?t('借','Dr'):t('贷','Cr')}</span> ${label(r.label)} <b>${fmt(Math.abs(r.dr))}</b></div>`).join('')||t('本笔无分录','No entry for this transfer')
  const open=Array.from(document.querySelectorAll('.labpage details[open]'),d=>d.id)
  $('main').innerHTML=`<section class="labpage">
    <small>04　/　${t('账簿实验室','Ledger lab')}　·　USD</small>
    <h2>${t('同一笔货款，银行怎么记账？','How do banks record the same payment?')}</h2>
    <p>${t('企业在 A 行有 50,000 美元存款，欠供应商 30,000 美元。更换供应商的开户行，观察谁需要动用准备金。','A buyer holds $50,000 at Bank A and owes a supplier $30,000. Change the supplier’s bank to see when reserves move.')}</p>
    <div class="labcontrols">
      <div><small>${t('供应商开户行','Supplier bank')}</small><div class="choices">${select('cross',0,t('同行 · A 行','Same bank · A'))}${select('cross',1,t('跨行 · B 行','Interbank · B'))}</div></div>
      <div><label for="labamount">${t('本次付款 · 整美元','Payment · whole USD')}</label>
      <form onsubmit="event.preventDefault();changeLab('amount',this.elements.usd.valueAsNumber)"><input id="labamount" name="usd" type="number" min="1" max="30000" step="1" required value="${lab.amount}"><button id="applylab">${t('计算','Apply')}</button></form></div>
      <div><small>${t('剩余应付','Still payable')}</small><strong>$${fmt(30000-lab.amount)}</strong></div>
    </div>
    <div class="labflow">${lab.cross?t('A 行准备金 −','Bank A reserves −')+fmt(lab.amount)+'　→　'+t('B 行准备金 +','Bank B reserves +')+fmt(lab.amount):t('A 行内部调整存款明细，两家银行的准备金都不变。','Bank A reallocates deposits internally. Neither reserve balance changes.')}</div>
    <div class="choices booktabs">${books.map((book,i)=>select('book',i,label(book.name))).join('')}</div>
    <div class="spread" aria-live="polite">
      <div><h3>${label(b.name)} · ${t('资产负债表','Balance sheet')}</h3>
      <table><thead><tr>${[t('科目','Account'),t('付款前','Before'),t('变动','Change'),t('付款后','After')].map(s=>'<th>'+s+'</th>').join('')}</tr></thead>
      <tbody>${balanceRows}</tbody></table>
      <div class="equation">${t('资产 = 负债 + 权益','Assets = Liabilities + Equity')}<br><b>${fmt(b.after[0])} = ${fmt(b.after[1])} + ${fmt(b.after[2])}</b></div></div>
      <div class="journal"><small>${t('本次分录','Journal entry')} · USD</small>${journal(b)}
      <p>${[
        t('借记应付账款减少负债，贷记银行存款减少资产。','Debiting payables reduces debt. Crediting the deposit reduces assets.'),
        t('银行存款增加，应收账款减少。销售收入已在此前确认。','The deposit replaces a receivable. Revenue was recognised earlier.'),
        lab.cross?t('A 行对付款企业的负债减少，准备金资产等额减少。','Bank A loses a deposit liability and an equal amount of reserves.'):t('两笔存款都是 A 行的负债。总额不变，债权人发生变化。','Both deposits are liabilities of Bank A. The same total is owed to a different mix of customers.'),
        lab.cross?t('B 行收到准备金，同时增加对供应商的存款负债。','Bank B receives reserves and credits the supplier’s deposit liability.'):t('双方都在 A 行开户，B 行未参与。','Both customers use Bank A. Bank B is outside the payment.'),
        lab.cross?t('准备金在商业银行是资产，在央行是负债。央行负债总额不变。','Reserves are assets for banks and liabilities for the Fed. Total Fed liabilities stay constant.'):t('同行划拨无需在美联储账户间转移准备金。','This internal transfer requires no movement across Fed accounts.')
      ][lab.book]}</p></div>
    </div>
    ${dataPanel('ledger')}
    <details id="allbooks"><summary>${t('核对全部账簿','Verify every ledger')} · ${books.filter(r=>r.balanced).length}/5</summary>
    <table><thead><tr><th>${t('主体','Entity')}</th><th>${t('借方','Debits')}</th><th>${t('贷方','Credits')}</th><th>${t('是否平衡','Balanced')}</th></tr></thead>
    <tbody>${books.map(book=>`<tr><th>${label(book.name)}</th><td>${fmt(book.debit)}</td><td>${fmt(book.credit)}</td><td>${book.balanced?t('平衡','Balanced'):t('不平','Unbalanced')}</td></tr>`).join('')}</tbody></table>
    <p>${t('逐一核验借贷合计和期初、期末会计恒等式。零发生额表示该主体未参与。不同主体的借贷发生额不能相加当作支付金额。','Each check covers equal debits and credits and both balance sheets. Zero means no posting. Do not add entries across entities to measure the payment.')}</p></details>
    <details id="labmodel"><summary>${t('模拟假设与资料','Assumptions and sources')}</summary>
    <p>${t('比较两个独立情景。供应商期初存款 10,000 美元随开户行变化，银行其他负债作相应调整，保持期初总额可比。假设债权债务已确认、两行直接参与 Fedwire、逐笔全额结算、款项均已入账，忽略手续费、净额清算及在途科目。','Two independent scenarios. The supplier’s opening $10,000 deposit moves with its bank choice. Other liabilities offset it to preserve opening totals. The invoice already exists. Both banks participate directly in Fedwire. Compare completed postings under gross settlement with no fees, netting or transit accounts.')}</p>
    <a href="https://www.bis.org/publ/work1259.htm" target="_blank" rel="noopener">BIS · 1259</a>　<a href="https://www.federalreserve.gov/paymentsystems/fedfunds_about.htm" target="_blank" rel="noopener">Fedwire</a></details>
  </section>`
  for(const id of open)document.getElementById(id).open=true
}
