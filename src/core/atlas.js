let en=false,page=0,step=0,term=0
const $=s=>document.querySelector(s),t=(a,b)=>en?b:a,btn=(s,fn,c='')=>'<button class="'+c+'" onclick="'+fn+'">'+s
    +'</button>'
function go(p,n=0){
 const push=p!==page||p===8
 fromIndex=resolving&&page===9&&p!==9&&p!==0
 page=p
 if(p===1)step=n
 if(p===2)term=n
 syncAddress(push)
 draw()
 if(p===1&&step>0){
  const target=$('#wire-part-'+step)
  const align=()=>{if(target?.isConnected)target.scrollIntoView({block:'start',behavior:'instant'})}
  align()
  if(document.readyState!=='complete'){
   const old=history.scrollRestoration
   history.scrollRestoration='manual'
   window.addEventListener('load',()=>requestAnimationFrame(()=>{align();history.scrollRestoration=old}),{once:true})
  }
 }
 else scrollTo(0,0)
}
// Section navigation is derived from the article, so it follows language changes.
function editionSections(main){
 if(!main.querySelectorAll||!document.createTreeWalker)return
 const article=main.querySelector('.fieldbook,.ma-copy,.story,.clearing,.g-wrap')
 if(!article)return
 const headings=[...article.querySelectorAll('h2')].filter(h=>!h.closest('details,aside,#ix-ledger,.ma-check')&&h.textContent.trim())
 if(headings.length<2)return
 const menu=document.createElement('details')
 menu.className='contents-menu'
 const title=document.createElement('summary')
 title.textContent=t('本页目录','Contents')+' · '+headings.length
 menu.append(title)
 const list=document.createElement('div')
 headings.forEach((h,i)=>{
  const jump=document.createElement('button')
  jump.textContent=String(i+1).padStart(2,'0')+'　'+h.textContent.trim()
  jump.onclick=()=>{
   menu.open=false
   h.tabIndex=-1;h.focus({preventScroll:true});h.scrollIntoView({block:'start'})
  }
  list.append(jump)
 })
 menu.append(list)
 const anchor=article.querySelector('.standfirst,.ma-intro,h1')
 if(anchor)anchor.after(menu)
}

function draw(){
const active = document.activeElement
const action = active?.getAttribute('onclick')
document.documentElement.lang=en?'en':'zh';document.body.className=['','journey','paper','corporate','personal','directory','lab','archive','systems','explore','guide','motion','cinema','reader','field','field','field','field','field','ix','ix','ix','ix'][page]
let tabs=[t('首页','Home'),t('汇款演示','Follow the wire'),t('知识库','Library'),t('企业支付','Business'),t('银行卡','Cards'),t('路径目录','Routes'),t('账簿实验室','Ledger lab'),t('金融文明','History'),t('金融体系','Systems'),t('全站目录','Explore'),guideT(guideChapters[guideNo-18]),wordsFor(films[film][0]),guideT(scenes[sceneId].name),guideT(readings[studyId-1].title),choose(handbook[fieldSlug].title),t('场景','Scenarios'),t('工具','Tools'),t('更新','Updates'),t('页面未找到','Page not found'),...ixTitles.map(choose)]
document.body.setAttribute?.('data-edition',sectionPath().split('/')[0])
$('header').innerHTML=topbar()
$('footer').innerHTML='<span>MoneyAtlas</span>'+t('货币与金融运行图鉴','An atlas of money and finance')+'<a href="https://github.com/xArsenn/MoneyAtlas" target="_blank" rel="noopener">GitHub</a>'
$('footer').innerHTML += '<details class="rights"><summary>'+t('授权与署名','Licensing')+'</summary><div>'+
    t('© 2026 xArsenn 与 MoneyAtlas 贡献者。代码采用 MIT。原创文章与词条采用 ','© 2026 xArsenn and MoneyAtlas contributors. Code uses MIT. Original articles and entries use ')+
    '<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>'+
    t('。转载或改编请署名、链接许可证并说明改动。品牌、徽章、插图和第三方材料不在授权范围内。',' with credit, a licence link and change notices. Brand, emblem, artwork and third-party material are excluded.')+
    ' <a href="https://github.com/xArsenn/MoneyAtlas/blob/main/RIGHTS'+t('.zh-CN','')+'.md" target="_blank" rel="noopener">'+t('来源与署名示例','Source and credit example')+'</a>'+
    '<pre>'+document.querySelector('#mit').textContent+'</pre></div></details>'
syncAddress()
document.title = (page===8?t(...course[chapter]):tabs[page]) + ' · MoneyAtlas'
let terms=termsFor(t)
let m=$('main')
$('#return-reader')?.remove()
if(fromIndex)m.insertAdjacentHTML('beforebegin','<div id="return-reader">'+btn(''+t('返回搜索结果','Back to results'),'returnToIndex()')+'</div>')
if(page===0)m.innerHTML=frontPage()
if(page>=19)m.innerHTML=[globePage,decisions,models,historyTrail][page-19]()

if(page===9)renderIndex()
if(page===10)renderGuide()
if(page===11)filmPage()
if(page===12)renderCinema()
if(page===13)m.innerHTML=readerPage()
if(page===14)m.innerHTML=renderField(fieldSlug,en,'',labPage(fieldSlug,en)+manualChapter(fieldSlug,en))+(location.protocol==='https:'?'<a class="fieldlink" href="'+(en?'en':'zh')+'/'+fieldSlug+'/">'+t('独立阅读页','Standalone page')+'</a>':'')
if(page===15){
 m.innerHTML=practiceIndex()
 if(document.createTreeWalker){
  const list=m.querySelector('.fieldbook'),sections=list.querySelectorAll('section')
  const search=document.createElement('div')
  search.className='case-search'
  search.innerHTML='<input type="search" aria-label="'+t('搜索业务场景','Find a case')+'" placeholder="'+t('查找场景，例如退汇、融资、现金流','Find a case, e.g. returns or funding')+'"><span role="status"></span>'
  list.querySelector('h1').after(search)
  const input=search.firstChild
  const extra=[[3],[1],[6],[5],[],[1,8],[12],[3,9],[7],[4,8],[],[5],[11]]
  if(!entries.length)entries=createIndex()
  const records=new Map(entries.map(r=>[r.target,r]))
  const cards=[...sections].map((section,i)=>{
   const last=section.lastElementChild
   const path=last.hash.split('/').slice(2).join('/')
   const row=records.get(path)
   if(row)last.textContent=choose(row.names)
   for(const id of extra[i]||[]){
    const r=readings.find(x=>x.id===id)
    if(!r||path==='read/'+id)continue
    const link=document.createElement('a')
    link.className='fieldlink';link.href=langPath('read/'+id);link.textContent=guideT(r.title)
    last.before(link)
   }
   const links=[...section.querySelectorAll('a')].map(a=>[a,normal(a.textContent+' '+(records.get(a.hash.split('/').slice(2).join('/'))?.all||''))])
   return {section,links,title:normal(section.querySelector('h2').textContent)}
  })
  input.oninput=()=>{
   const q=normal(input.value)
   let hits=0
   cards.forEach(({section,links,title})=>{
    let keep=false
    for(const [link,haystack] of links){
     const match=q.split(' ').every(word=>title.includes(word)||haystack.includes(word))
     link.hidden=!match
     if(match)keep=true
    }
    section.hidden=!keep
    if(keep)hits++
   })
   search.lastChild.textContent=hits?hits+' / '+sections.length:t('未找到场景','No cases')
  }
  input.oninput()
 }
}
if(page===16){m.innerHTML=treasuryTools();refreshTools()}
if(page===17)m.innerHTML=updates()
if(page===18)m.innerHTML='<article class="fieldbook"><h1>'+t('页面未找到','Page not found')+'</h1>'+btn(t('打开搜索','Search'),'openIndex(true,0)','cta')+' '+btn(t('返回首页','Home'),'go(0)')+'</article>'
if(page===5)renderCatalogue()
if(page===6)renderLedger()
if(page===7)renderHistory()
if(page===8)renderStudy()
if(page===4){
  const panels=Array.from(m.querySelectorAll('.cardlab details[open]'),panel=>panel.id)
  m.innerHTML=cardPage()
  for(const id of panels) document.getElementById(id).open=true
}
if(page===3){
  const openPanels=Array.from(m.querySelectorAll('.batch details[open]'),panel=>panel.id)
  m.innerHTML=businessPage()
  for(const id of openPanels) document.getElementById(id).open=true
}
if(page==2){let a=terms[term];m.innerHTML='<div class="library"><aside><small>'+t('词条索引','Subject index')
    +'</small><input type="search" placeholder="'+t('搜索词条…','Search terms…')+'" oninput="filterTerms(this.value)">'+terms.map((x,i)=>btn(x[0],'go(2,'+i+')',term==i?'on':'')).join('')
    +'<p hidden>'+t('没有匹配的词条','No terms found')
    +'</p></aside><article><div class="plate"><div><small>'+t('词条','ENTRY')+'　/　0'+(term+1)
    +'</small><h2>'+a[0]
    +'</h2></div><div class="etch"></div></div><h2>'+a[1]
    +'</h2><p>'+a[2]
    +'</p><p>'+a[3]
    +'</p>'+(a[5]?'<a target="_blank" rel="noopener" href="'+a[5]+'">'+t('官方资料','Official source')+' · '+a[0]+'</a>':'')
    +'<div class="row">'
    +btn(''+t('查看对应步骤','View this step'),'go(1,'+a[4]+')')+btn(terms[(term+1)%5][0],'go(2,'+((term+1)%5)+')')
    +'</div></article></div>'}
if(page!==1&&m.querySelector('h2')&&!m.querySelector('h1')){
 const old=m.querySelector('h2'),title=document.createElement('h1')
 title.innerHTML=old.innerHTML
 old.replaceWith(title)
}
if(page>1&&page<14&&page!==9&&page!==10&&page!==13)m.insertAdjacentHTML?.('beforeend',studyLink())
if(page!=1){
  if(page===16)m.insertAdjacentHTML?.('afterbegin',ixNav())
  ixDecorate()
  if([7,10,11,12,14,17].includes(page))editionSections(m)
  restoreFocus(action)
  return
}
let labels=en?['Order submitted','Payer’s USD deposit','Sending bank’s USD deposit','Correspondent at the Fed','Receiving bank at the Fed','Beneficiary’s deposit']:['付款申请','付款企业美元存款','汇出行在代理行的存款','代理行在美联储的余额','收款行在美联储的余额','收款企业美元存款']
const sections=wireFor(t).map(([title,body,termId],i)=>`<section class="story-part" id="wire-part-${i}">
 <small>0${i+1}　/　${t('跨境汇款','Cross-border wire')}</small>
 <h2>${title}</h2><p>${body}</p>
 <div class="story-lines">${wire.changes[i].map(entry=>`<div><span>${labels[entry.account]}</span><b>${formatDelta(entry)} USD</b></div>`).join('')}</div>
 ${i===3?'<p class="story-note">'+t('此刻银行间结算已经完成，卖方仍在等入账。要确认货款已收，需核对卖方自己的账户流水。','At this point the banks have settled. The seller still needs to match a credit on its own statement.')+'</p>':''}
 <div class="story-term"><strong>${terms[termId][0]}</strong>　${terms[termId][2]}</div>
 ${btn(t('查看词条','Glossary')+'' ,'go(2,'+termId+')','on')}</section>`).join('')
m.innerHTML=`<section class="stage">
 <div class="plate"><div><small>01　/　USD 100,000</small><h2>${t('深圳 → 纽约','Shenzhen → New York')}</h2></div><div class="etch"></div></div>
 <article class="story"><h1>${t('一笔美元货款，怎样从买方到达卖方？','How does a dollar payment reach the seller?')}</h1>
 <p>${t('深圳买方支付 10 万美元，自己的存款从 12.5 万降到 2.5 万。纽约卖方最终从 5,000 增至 105,000 美元。两次记账之间，汇出行要动用存在美国代理行的美元，代理行再通过美联储把资金结算给收款行。','A $100,000 payment takes the buyer from $125,000 to $25,000 and the seller from $5,000 to $105,000. Between those entries, the sending bank draws on its deposit with a US correspondent. The correspondent settles with the receiving bank through the Federal Reserve.')}</p>
 <p class="story-note">${t('本例假设买方已有美元，两家美国银行直接参与 Fedwire，没有汇兑和手续费。下文多次出现的 10 万美元属于不同机构的账簿，买方只被扣款一次。','The buyer already holds dollars. Both US banks participate directly in Fedwire. We ignore fees and FX. The same amount appears on different books, but the buyer pays once.')}</p>
 <div class="ix-flow"><div id="ix-ledger"></div><div>${sections}</div></div>
 ${ledgerAt(4,labels,t)}${labPage("cn-us",en)+manualChapter("cn-us",en)}</article></section>`+studyLink()
if(document.createTreeWalker)wireScroll(labels)
ixDecorate()
restoreFocus(action)
}
function restoreFocus(action){
  if(!action)return
  const target=Array.from(document.querySelectorAll('button')).find(b=>b.getAttribute('onclick')===action)
  ;(target || $('main')).focus({preventScroll:true})
}

function filterTerms(q){let count=0;document.querySelectorAll('.library aside button').forEach(b=>{b.hidden=!b.textContent.toLowerCase().includes(q.trim().toLowerCase());if(!b.hidden)count++});$('.library aside p').hidden=count>0}
function termsFor(t){return [
[t('银企直联','Host-to-host banking'),t('企业财务系统如何把付款交给银行？','How does a company send an order to its bank?'),t('企业财务系统通过约定的接口或文件通道，把付款指令交给开户行。银行按双方约定核对身份和权限，有的安排还要求在网银中复核。','A company sends an order from its treasury system to its bank through an agreed interface or file channel. The bank checks permissions and may require separate approval in online banking.'),t('接口返回“已受理”时，财务人员还要跟踪银行处理结果，再用流水核对实际扣款。此时尚不能凭受理回执判断纽约客户已收到钱。','An accepted order still needs a status check and reconciliation against the bank statement. Acceptance alone does not confirm that the New York recipient has been credited.'),0],
[t('代理行','Correspondent bank'),t('为什么要请另一家银行帮忙？','Why involve another bank?'),t('假设深圳企业的开户行在美国一家银行存有美元。这家美国银行可以按指令从该账户扣款，并通过本地系统向纽约收款行付款。','Suppose the sending bank keeps dollars at a US bank. That correspondent can debit the account on instruction and pay the New York bank through a domestic system.'),t('同一个美元账户，从汇出行看是存放同业的资产，从代理行看则是应付给汇出行的负债。两家银行在各自账上记录同一笔关系。','The same dollar balance is an asset for the sending bank and a liability for the correspondent. Each bank records its side of one relationship.'),2],
['SWIFT',t('指令到了，钱就到了吗？','Does a delivered message mean the money arrived?'),t('SWIFT 为金融机构传递标准化报文。报文可以说明付款人、受益人、金额和经办银行。银行根据这些信息处理付款。','SWIFT carries standardised messages between institutions. A message can identify the payer, beneficiary, amount and banks involved. Banks use these details to process a payment.'),t('即便代理行已收到报文，银行间结算和收款人入账仍需分别确认。','Even after the correspondent receives a message, interbank settlement and the beneficiary credit still need separate confirmation.'),1,'https://www.swift.com/about-us/who-we-are'],
['Fedwire',t('两家美国银行怎样结清这笔款？','How do the US banks settle?'),t('本例假设两家银行都直接参与 Fedwire。美联储借记代理行的主账户，贷记收款行的主账户。两笔变化对应同一笔银行间结算。','Both banks in this example participate directly in Fedwire. The Federal Reserve debits the correspondent’s master account and credits the receiving bank’s master account in the same settlement.'),t('银行之间的结算具有最终性。纽约企业看到余额增加，还需要收款行在企业账户上记账。','Settlement between banks is final. The New York company sees its balance rise when its bank posts the customer credit.'),3,'https://www.federalreserve.gov/paymentsystems/fedfunds_about.htm'],
[t('收款入账','Beneficiary credit'),t('谁能确认这笔钱已经到账？','Who can confirm the customer credit?'),t('纽约收款行核对受益人资料，完成必要检查后，向企业账户记入十万美元。收款企业可核对银行流水中的金额、币种和交易参考号。','After checking the beneficiary details and completing required checks, the New York bank credits the company with $100,000. The recipient can match the amount, currency and reference on its statement.'),t('如果付款方已扣款而收款人尚未入账，可由付款方向汇出行申请查询交易进度。','If the payer has been debited but the recipient has no credit, the payer can ask the sending bank to trace the payment.'),4]]}
function wireFor(t){
 const w=labBook.invoice, f=n=>n.toLocaleString('en-US')
 return [
[t('企业提交付款申请','The company submits an order'),t('买方存款 '+f(w.buyer)+' 美元，卖方存款 '+f(w.seller)+' 美元。深圳企业通过银企直联把已审批的 10 万美元指令发给汇出行 A。企业可以证明自己提交过申请，只有查到 A 的扣款记录，才能确认账户里的钱已经减少。','The buyer has $'+f(w.buyer)+' and the seller $'+f(w.seller)+'. The buyer sends its approved $100,000 order to bank A via a direct bank connection. A submission receipt establishes that an order was sent. The buyer needs a debit entry to establish a fall in its balance.'),0],
[t('汇出行扣款并发送指令','The sending bank debits the payer'),t('银行 A 把买方存款从 '+f(w.buyer)+' 减至 '+f(w.buyer-w.due)+' 美元。A 对买方的存款负债少了 10 万，同时承担一笔待付义务。A 通过 SWIFT 向代理行 C 发送指令，此时 C 还没动用准备金。','Bank A reduces the buyer’s deposit from $'+f(w.buyer)+' to $'+f(w.buyer-w.due)+'. Its deposit liability falls and a transfer payable takes its place. A sends instructions to correspondent C via SWIFT. C has yet to use any reserves.'),2],
[t('代理行使用汇出行的美元存款','The correspondent draws on the deposit'),t('A 在 C 存有 '+f(w.nostro)+' 美元。C 核对指令后，余额降至 '+f(w.nostro-w.due)+'。A 的一项资产和 C 的一项负债同时减少。买方账户仍有 '+f(w.buyer-w.due)+' 美元，因为这次动用的是 A 的存款。','A holds $'+f(w.nostro)+' at C. After C checks the order, that balance falls to $'+f(w.nostro-w.due)+'. A loses an asset and C reduces a liability by the same amount. The buyer still has $'+f(w.buyer-w.due)+' because this debit is to A’s own deposit.'),1],
[t('两家银行通过 Fedwire 结算','The banks settle via Fedwire'),t('美联储把 C 的余额从 '+f(w.sendingReserve)+' 减至 '+f(w.sendingReserve-w.due)+' 美元，把收款行 B 的余额从 '+f(w.receivingReserve)+' 增至 '+f(w.receivingReserve+w.due)+'。两行合计仍为 300,000。B 已取得资金，但在分配这笔来款前，卖方账户仍只有 '+f(w.seller)+' 美元。','At the Fed, C falls from $'+f(w.sendingReserve)+' to $'+f(w.sendingReserve-w.due)+' and receiving bank B rises from $'+f(w.receivingReserve)+' to $'+f(w.receivingReserve+w.due)+'. The combined $300,000 is unchanged. B has received the funds. Until it allocates them, the seller still has $'+f(w.seller)+'.'),3],
[t('纽约企业收到款项','The New York company is credited'),t('B 核对收款信息，将 10 万美元从待分配来款记入卖方存款。卖方的余额从 '+f(w.seller)+' 升至 '+f(w.seller+w.due)+'。B 的准备金仍为 '+f(w.receivingReserve+w.due)+'。核销发票前，卖方还需把这笔贷记的付款方、币种、金额和参考号与应收款匹配。','B verifies the beneficiary and allocates the $100,000 to the seller. The deposit rises from $'+f(w.seller)+' to $'+f(w.seller+w.due)+' and reserves stay at $'+f(w.receivingReserve+w.due)+'. The seller can now match payer, currency, amount and reference to the receivable.'),4]]}
try{readingLarge=localStorage.getItem('ma-large')==='true'}catch{}
document.documentElement.classList.toggle('large-type',readingLarge)
readAddress()

ixStart()
