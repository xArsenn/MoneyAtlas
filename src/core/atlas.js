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
 scrollTo(0,0)
}
function draw(){
const keepLedger = Boolean($('#history')?.open)
const active = document.activeElement
const action = active?.getAttribute('onclick')
document.documentElement.lang=en?'en':'zh';document.body.className=['','journey','paper','corporate','personal','directory','lab','archive','systems','explore','guide','motion','cinema','reader'][page]
let tabs=[t('首页','Home'),t('汇款演示','Follow the wire'),t('知识库','Library'),t('企业支付','Business'),t('银行卡','Cards'),t('路径目录','Routes'),t('账簿实验室','Ledger lab'),t('金融文明','History'),t('金融体系','Systems'),t('全站目录','Explore'),guideT(guideChapters[guideNo-18]),wordsFor(films[film][0]),guideT(scenes[sceneId].name),guideT(readings[studyId-1].title)]
$('header').innerHTML=topbar()
$('footer').innerHTML='<span>MoneyAtlas　/　26</span>'+t('货币与金融运行图鉴','An atlas of money and finance')+'<a href="https://github.com/xArsenn/MoneyAtlas" target="_blank" rel="noopener">GitHub ↗</a>'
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
if(fromIndex)m.insertAdjacentHTML('beforebegin','<div id="return-reader">'+btn('← '+t('返回搜索结果','Back to results'),'returnToIndex()')+'</div>')
if(page===0)m.innerHTML=frontPage()
if(page===9)renderIndex()
if(page===10)renderGuide()
if(page===11)filmPage()
if(page===12)renderCinema()
if(page===13)m.innerHTML=readerPage()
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
    +'</p>'+(a[5]?'<a target="_blank" rel="noopener" href="'+a[5]+'">'+t('官方资料','Official source')+' · '+a[0]+' ↗</a>':'')
    +'<div class="row">'
    +btn('← '+t('查看对应步骤','View this step'),'go(1,'+a[4]+')')+btn(terms[(term+1)%5][0]+' →','go(2,'+((term+1)%5)+')')
    +'</div></article></div>'}
if(page>1&&page!==9&&page!==10&&page!==13)m.insertAdjacentHTML?.('beforeend',studyLink())
if(page!=1){
  restoreFocus(action)
  return
}
let names=en?['Payer','Sending bank','Correspondent','Receiving bank','Beneficiary']:['深圳企业','汇出行','美元代理行','收款行','纽约企业']
let labels=en?['Order submitted','Payer’s USD deposit','Sending bank’s USD deposit','Correspondent at the Fed','Receiving bank at the Fed','Beneficiary’s deposit']:['付款申请','付款企业美元存款','汇出行在代理行的存款','代理行在美联储的余额','收款行在美联储的余额','收款企业美元存款']
let info=wireFor(t)[step]
m.innerHTML='<section class="stage"><div class="plate"><div><small>'+t('跨境汇款','Cross-border wire')+'　/　01</small><h2>'+t('深圳 → 纽约','Shenzhen → New York')
    +'</h2><small>'+ 'USD 100,000</small></div><div class="etch"></div></div><div class="route"><div class="progress" style="width:'+20*step+'%"></div>'+names.map((s,i)=>btn('<b>0'+(i+1)
    +'</b>'+s,'go(1,'+i+')',i==step?'done active':i<step?'done':'')).join('')
    +'</div><div class="explain"><div><small>0'+(step+1)+' / 05</small><h2>'+info[0]
    +'</h2><p>'+info[1]
    +'</p>'
    +btn(terms[info[2]][0]+' ↗','go(2,'+info[2]+')','on')
    +'</div><div class="ledger"><small>'+t('本步余额变化','Balance changes')+' · USD</small>'+wire.changes[step].map(entry=>'<div>'+labels[entry.account]
    +'</div><em>'+formatDelta(entry)
    +'</em>').join('')
    +'</div></div><div class="row">'+(step?btn('← '+t('上一步','Back'),'go(1,'+(step-1)+')'):btn('← '+tabs[0],'go(0)'))+btn((step==4?t('回到第一步','First step'):t('下一步','Next'))+' →','go(1,'+((step+1)%5)+')','cta')
    +'</div>'+ledgerAt(step,labels,t)+(step===3?'<details><summary>'+t('此时能确认纽约企业已收到钱吗？','Can we confirm the supplier has been credited?')
    +'</summary><p>'+t('还不能。银行间结算已完成，企业账户入账需要收款行另行确认。','Not yet. Interbank settlement is final. The receiving bank still needs to confirm the customer credit.')
    +'</p></details>':'')
    +'<p style="font-size:13px;color:#706252;max-width:none">'+t('教学示例仅展示一种代理行路径，假设两家美国银行直接参与 Fedwire，忽略费用与汇兑。各步涉及不同账簿，金额不可相加。','One illustrative route with two direct Fedwire participants. Fees and FX excluded. Entries belong to different ledgers and should not be added together.')
    +'</p></section>'
m.insertAdjacentHTML('beforeend',studyLink())
$('#history').open = keepLedger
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
function wireFor(t){return [
[t('企业提交付款申请','The company submits an order'),t('买方存款 125,000 美元，卖方存款 5,000 美元。深圳企业通过银企直联把已审批的 10 万美元指令发给汇出行 A。企业可以证明自己提交过申请，只有查到 A 的扣款记录，才能确认账户里的钱已经减少。','The buyer has $125,000 and the seller $5,000. The buyer sends its approved $100,000 order to bank A via a direct bank connection. A submission receipt establishes that an order was sent. The buyer needs a debit entry to establish a fall in its balance.'),0],
[t('汇出行扣款并发送指令','The sending bank debits the payer'),t('银行 A 把买方存款从 125,000 减至 25,000 美元。A 对买方的存款负债少了 10 万，同时承担一笔待付义务。A 通过 SWIFT 向代理行 C 发送指令，此时 C 还没动用准备金。','Bank A reduces the buyer’s deposit from $125,000 to $25,000. Its deposit liability falls and a transfer payable takes its place. A sends instructions to correspondent C via SWIFT. C has yet to use any reserves.'),2],
[t('代理行使用汇出行的美元存款','The correspondent draws on the deposit'),t('A 在 C 存有 180,000 美元。C 核对指令后，余额降至 80,000。A 的一项资产和 C 的一项负债同时减少。买方账户仍有 25,000 美元，因为这次动用的是 A 的存款。','A holds $180,000 at C. After C checks the order, that balance falls to $80,000. A loses an asset and C reduces a liability by the same amount. The buyer still has $25,000 because this debit is to A’s own deposit.'),1],
[t('两家银行通过 Fedwire 结算','The banks settle via Fedwire'),t('美联储把 C 的余额从 260,000 减至 160,000 美元，把收款行 B 的余额从 40,000 增至 140,000。两行合计仍为 300,000。B 已取得资金，但在分配这笔来款前，卖方账户仍只有 5,000 美元。','At the Fed, C falls from $260,000 to $160,000 and receiving bank B rises from $40,000 to $140,000. The combined $300,000 is unchanged. B has received the funds. Until it allocates them, the seller still has $5,000.'),3],
[t('纽约企业收到款项','The New York company is credited'),t('B 核对收款信息，将 10 万美元从待分配来款记入卖方存款。卖方的余额从 5,000 升至 105,000。B 的准备金仍为 140,000。核销发票前，卖方还需把这笔贷记的付款方、币种、金额和参考号与应收款匹配。','B verifies the beneficiary and allocates the $100,000 to the seller. The deposit rises from $5,000 to $105,000 and reserves stay at $140,000. The seller can now match payer, currency, amount and reference to the receivable.'),4]]}
try{readingLarge=localStorage.getItem('ma-large')==='true'}catch{}
document.documentElement.classList.toggle('large-type',readingLarge)
readAddress()
