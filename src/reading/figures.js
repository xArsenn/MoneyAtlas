// Selected accounts only. A debit increases an asset or reduces a liability.
// Each journal entry is [debit, credit] on the same institution's books.
const caseAccounts = [
 ['A',0,labBook.invoice.buyer,'买方存款','Buyer deposit'],
 ['A',0,0,'待付汇款','Transfer payable'],
 ['A',1,labBook.invoice.nostro,'存放 C 款项','Deposit at C'],
 ['C',0,labBook.invoice.nostro,'应付 A 存款','Deposit owed to A'],
 ['C',0,0,'待付汇款','Transfer payable'],
 ['C',1,labBook.invoice.sendingReserve,'准备金','Reserves'],
 ['Fed',0,labBook.invoice.sendingReserve,'应付 C 准备金','Reserves owed to C'],
 ['Fed',0,labBook.invoice.receivingReserve,'应付 B 准备金','Reserves owed to B'],
 ['B',1,labBook.invoice.receivingReserve,'准备金','Reserves'],
 ['B',0,0,'待分配来款','Funds to allocate'],
 ['B',0,labBook.invoice.seller,'卖方存款','Seller deposit']
]
const caseJournal = [[],[[0,1]],[[1,2],[3,4]],[[4,5],[6,7],[8,9]],[[9,10]]]
const caseEvents = [
 ['提交','Order','付款申请还没有变成任何一笔扣款。先看第 1 行和最后一行，两家企业的原有存款。','An instruction alone changes no balance. The first and last rows show the two companies’ deposits.'],
 ['扣款','Debit','A 欠买方的钱减少了 10 万，同时承担等额待付义务。钱还没有离开 A 在 C 的账户。','A owes the buyer $100,000 less and takes on a transfer payable. Its deposit at C has not moved.'],
 ['代理行','Agent','A 用在 C 的存款结清待付款。C 欠 A 的钱同步减少，接下来由 C 向 B 付款。','A uses its deposit at C to discharge its payable. C owes A less and now has a payment to make to B.'],
 ['结算','Settle','B 的准备金从 4 万变成 14 万。B 欠卖方的存款仍为 5,000，另有 10 万来款尚待分配。','B’s reserves rise from $40,000 to $140,000. It still owes the seller $5,000 and has $100,000 left to allocate.'],
 ['入账','Credit','B 将待分配来款转入卖方存款。卖方从 5,000 变成 105,000。这一步无须再划准备金。','B replaces the unallocated balance with a deposit. The seller now has $105,000. No further reserve transfer is needed.']
]
let caseMoment=3,caseRate=400
const caseNumber=n=>n.toLocaleString('en-US')
function caseSnapshot(moment){
 const balances=caseAccounts.map(a=>a[2])
 for(const entries of caseJournal.slice(0,moment+1)){
  for(const [dr,cr] of entries){
   balances[dr]+=caseAccounts[dr][1]?labBook.invoice.due:-labBook.invoice.due
   balances[cr]+=caseAccounts[cr][1]?-labBook.invoice.due:labBook.invoice.due
  }
 }
 return balances
}
function caseFigures(){
 const [, ,zh,eng]=caseEvents[caseMoment], values=caseSnapshot(caseMoment)
 const journal=caseJournal[caseMoment], changed=journal.flat()
 const keys=caseAccounts.map(a=>t(a[3],a[4]))
 const rows=caseAccounts.map(([book,asset,opening],i)=>`<tr class="${changed.includes(i)?'is-move':''}">
 <th scope="row"><b>${book}</b> ${keys[i]} <span>${asset?t('资产','Asset'):t('负债','Liability')}</span></th>
 <td>${caseNumber(opening)}</td><td>${caseNumber(values[i])}</td></tr>`).join('')
 const postings=journal.map(([d,c])=>`<li><b>${caseAccounts[d][0]}</b>　${t('借记','Debit')} ${keys[d]} 100,000 · ${t('贷记','Credit')} ${keys[c]} 100,000</li>`).join('')
 return `<div class="ma-observe" role="status">${t(zh,eng)}</div>
 <table><caption>${t('四本账 · 美元 · 高亮行在本步发生变化','Four ledgers · USD · Highlighted rows move this step')}</caption>
 <thead><tr><th scope="col">${t('机构 / 科目','Book / Account')}</th><th scope="col">${t('期初','Opening')}</th><th scope="col">${t('第 '+(caseMoment+1)+' 步','Step '+(caseMoment+1))}</th></tr></thead><tbody>${rows}</tbody></table>
 <details class="ma-journal"><summary>${t('核对这一步的借贷分录','Check the debits and credits')}</summary>
 ${postings?'<ul>'+postings+'</ul>':t('尚无分录。','No entry yet.')}
 <p>${t('资产借增贷减，负债借减贷增。每一行分录都在同一家机构内借贷相等。这里只列相关科目，不能拿它们的期末余额代替完整的资产负债表。','Debits increase assets and reduce liabilities. Credits do the reverse. Each entry balances within one institution. The rows show selected accounts only, so their balances do not form a complete balance sheet.')}</p></details>`
}
function caseFigure(){
 const start=caseSnapshot(0),end=caseSnapshot(4)
 const overview=[0,2,5,8,10].map(i=>`<div><span>${caseAccounts[i][0]} · ${t(caseAccounts[i][3],caseAccounts[i][4])}</span><b>${caseNumber(start[i])} → ${caseNumber(end[i])}</b></div>`).join('')
 return `<div class="ma-figure"><small>${t('全程余额 · 期初到期末','Balances · Opening to close')} · USD</small><div class="story-lines">${overview}</div><p>${t('下表默认停在第 4 步，便于看清银行已结算、卖方尚未入账的时点。也可任选一个时点查账。','The table starts at step 4, after interbank settlement but before seller credit. Select any stage to inspect its entries.')}</p><div class="ma-steps" role="group" aria-label="${t('选择汇款时点','Payment stage')}">
 ${caseEvents.map(([zh,eng],i)=>`<button aria-pressed="${i===caseMoment}" onclick="selectMoment(${i})">0${i+1}<span>${t(zh,eng)}</span></button>`).join('')}</div><div id="case-books">${caseFigures()}</div></div>`
}
function selectMoment(i){
 caseMoment=i
 const expanded=$('.ma-journal').open
 document.querySelectorAll('.ma-steps button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
 $('#case-books').innerHTML=caseFigures()
 $('.ma-journal').open=expanded
}
function caseSpread(rate){
 return 1158720-1110000-111*rate
}
function showSpread(){
 const net=caseSpread(caseRate)
 return `<b>${(caseRate/100).toFixed(2)}%</b> · ${t('到期还款','Debt due')} $${caseNumber(1158720-net)}<br>${t('卖出欧元所得','EUR proceeds')} $1,158,720　 <strong>${t('净额','Net')} ${net<0?'−':net>0?'+':''}$${caseNumber(Math.abs(net))}</strong>`
}
function caseFx(){
 return `<div class="ma-figure ma-fx"><label for="ma-rate">${t('只改变美元借款年利率','Change only the USD borrowing rate')}</label>
 <input id="ma-rate" type="range" min="350" max="500" step="1" value="${caseRate}" aria-valuetext="${(caseRate/100).toFixed(2)}%" oninput="caseRate=Number(this.value);this.setAttribute('aria-valuetext',(caseRate/100).toFixed(2)+'%');$('#ma-out').innerHTML=showSpread()">
 <output id="ma-out" for="ma-rate">${showSpread()}</output>
 <p>${t('试着把利率调到 4.39%。到期能拿出 48,720 美元付息，除以借入的 1,110,000，到达盈亏平衡的利率约为 4.3892%。暂不计其他费用。','Try 4.39%. The proceeds leave $48,720 for interest. Divide by the $1,110,000 borrowed to get a break-even rate of about 4.3892% before other costs.')}</p></div>`
}
