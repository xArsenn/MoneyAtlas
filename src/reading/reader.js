// Case IDs double as stable, language-neutral routes for search and bookmarks.
let studyId=1
const citedPages={
 track:['Swift','https://www.swift.com/payments/what-unique-end-end-transaction-reference-uetr'],
 pfmi:['CPMI–IOSCO','https://www.bis.org/committees/cpmi/pfmi/overview'],
 file:['HSBCnet','https://connect-content.us.hsbc.com/hsbc_pcm/onetime/2016/February/16_ut_verify_payment_status.html'],
 bpm:['IMF · BPM6 `2','https://data.imf.org/-/media/iData/External-Storage/Documents/73FBCD5B6CDE4D289C60B9B0CAA40622/en/2-bpm6.pdf#page=29'],
 imf8:['IMF · BPM6 `8','https://www.elibrary.imf.org/display/book/9781589068124/ch08.xml'],
 digital:['BIS · Bulletin 73','https://www.bis.org/publications/bulletin-73-stablecoins-versus-tokenised-deposits-implications-singleness-money'],
 act:['ACT','https://hub.treasurers.org/effective-cash-positioning-cash-management-tools-and-techniques/'],
 tips:['ECB','https://www.ecb.europa.eu/paym/target/tips/html/index.en.html'],
 t2:['ECB','https://www.ecb.europa.eu/paym/target/t2/html/index.en.html']
}
const caseCitations={
 bis:['银行货币与结算','Bank money and settlement'],swift:['金融报文的作用','Financial messaging'],fed:['Fedwire 结算最终性','Fedwire finality'],track:['UETR 如何追踪付款','Tracing a payment with a UETR'],
 loans:['银行如何创造存款','Deposit creation'],intra:['日间流动性监测','Intraday liquidity monitoring'],pfmi:['结算最终性与同步交收 · 原则 8、12','Finality and linked exchange · Principles 8, 12'],
 cip:['抛补利率平价与基差','Covered interest parity and the basis'],fx:['汇率与报价','Exchange rates'],pvp:['外汇结算风险与本金敞口','FX settlement risk and exposure'],
 file:['银行状态说明示例 · 2016','Bank status examples · 2016'],upload:['文件上传与处理','File upload and processing'],control:['内控与职责分离','Controls and separation of duties'],
 hold:['发卡行如何处理待入账交易','How an issuer handles pending transactions'],refund:['退款、撤销与追踪','Refunds, reversals and tracing'],
 bpm:['复式记录与账户关系','Double entry and account balances'],imf8:['金融账户与贸易信贷','Financial account and trade credit'],
 act:['实拨与名义现金池','Sweeping and notional pooling'],pool:['银行归集服务示例','Cash concentration example'],
 bw:['布雷顿森林体系的建立','Bretton Woods arrangements'],end:['1971 年暂停黄金兑换','Suspension of gold convertibility'],fiat:['货币的功能','Functions of money'],
 digital:['稳定币、代币化存款与平价','Stablecoins, tokenised deposits and par'],
 sepa:['欧元支付区域','The euro payments area'],instant:['即时贷记转账规则','Instant credit transfer scheme'],tips:['TIPS 即时结算','TIPS instant settlement'],t2:['T2 全额结算','T2 gross settlement']
}
function citeCase(key){
 const [name,url]=citedPages[key]||guideRefs[key]
 return `<li><a target="_blank" rel="noopener noreferrer" href="${url}">${name} · ${guideT(caseCitations[key])} ↗</a></li>`
}
const studyNumber=n=>String(n).padStart(2,'0')
function chooseStudy(id){
 studyId=readings.find(r=>String(r.id)===id)?.id||1
 caseMoment=3
 caseRate=400
}
function studyLink(){
 const guideReads=[[10,10,10,10,10,10,11],[1,1,1],[1,1,12,5],[5,5,1,12],[4,5,6,6],[7,7,7,2],[2,4,4,3],[3,8,5,5,5],[1,1,1,3,7,1,12,2,1,3,1,1,8,1,1,12]]
 const filmsToRead=[2,3,1,6,5,9,4,3]
 const pick={1:1,2:1,3:5,4:6,5:12,6:2,7:3,8:[2,3,1,4,9,11,12][chapter],10:guideReads[guideNo-18]?.[guideItem],11:filmsToRead[film],12:filmsToRead[sceneId]}
 const r=readings[(pick[page]||1)-1]
 return `<a class="ma-further" href="${langPath('read/'+r.id)}"><small>${t('深入阅读','In depth')}　/　${studyNumber(r.id)}</small><strong>${guideT(r.title)}</strong><b aria-hidden="true">→</b></a>`
}
function readingCover(){
 return `<div class="ma-cover"><a href="${langPath('read/1')}"><small>${t('深入阅读','In depth')}　/　01</small><strong>${guideT(readings[0].title)}</strong><span>${t('逐笔核对四本账','Follow four ledgers')} →</span></a>
 <button onclick="openIndex(false,8)">${t('全部 '+readings.length+' 篇','All '+readings.length+' essays')} ↗</button></div>`
}
function caseBlock(pair){
 const s=guideT(pair)
 if(s==='@wire')return caseFigure()
 if(s==='@fx')return caseFx()
 if(s.startsWith('#'))return '<h2>'+s.slice(1)+'</h2>'
 if(s.startsWith('!'))return '<p class="ma-important">'+s.slice(1)+'</p>'
 return '<p>'+s+'</p>'
}
function jumpToTopic(i){
 const title=document.querySelectorAll('.ma-copy>h2')[i]
 if(!title)return
 title.tabIndex=-1
 title.focus({preventScroll:true})
 title.scrollIntoView({block:'start'})
}
function readerPage(){
 const r=readings[studyId-1], next=readings[studyId%readings.length]
 const menu=readings.map(item=>`<a href="${langPath('read/'+item.id)}" ${r===item?'aria-current="page"':''}><span>${studyNumber(item.id)}</span>${guideT(item.name)}</a>`).join('')
 return `<div class="ma-reading">
 <div class="ma-side"><details><summary>${t('深入阅读目录','Essay index')} · ${readings.length}</summary><div>${menu}</div></details><div class="ma-list"><small>${t('深入阅读','In depth')}</small>${menu}</div></div>
 <article class="ma-copy"><small>${studyNumber(r.id)}　/　${guideT(r.name)}</small>
 <h1>${guideT(r.title)}</h1><p class="ma-intro">${guideT(r.lead)}</p>
 <div class="article-map" aria-label="${t('本文目录','On this page')}">${r.body.filter(p=>p[0].startsWith('#')).map((p,i)=>`<button onclick="jumpToTopic(${i})"><span>0${i+1}</span>${guideT(p).slice(1)}</button>`).join('')}</div>
 ${r.body.map(caseBlock).join('')}
 ${manualChapter("read-"+r.id,en)}
 <section class="ma-check"><small>${t('换个条件，自己判断','Test the reasoning')}</small><h3>${guideT(r.ask)}</h3>
 <details><summary>${t('查看推导','Show reasoning')}</summary><p>${guideT(r.answer)}</p></details></section>
 <a class="ma-practice" href="${langPath(r.related)}">${t('回到相关演示','Open the related example')} →</a>
 <div class="ma-refs"><h2>${t('依据与延伸阅读','Sources and further reading')}</h2>
 <div>${t('文中的金额、时间和分录均为教学假设。以下资料用于核对机制与规则。','Amounts, timings and entries are illustrative. These references document the underlying mechanisms and rules.')}</div>
 ${location.protocol==='https:'?'<a href="'+(en?'en':'zh')+'/read-'+r.id+'/">'+t('独立阅读页','Standalone article')+' ↗</a>':''}
 <ul>${r.refs.map(citeCase).join('')}</ul></div>
 <a class="ma-next" href="${langPath('read/'+next.id)}"><small>${t('下一篇','Continue')}　/　${studyNumber(next.id)}</small><strong>${guideT(next.title)} →</strong></a>
 </article></div>`
}

function insightBlock(){
 const [zh,enTitle,copy,eng]=guideInsights[guideNo][guideItem]
 const wait=guideNo===25&&riskAnswers[guideItem]===null
 return (wait?'':`<section class="ma-why"><h2>${t(zh,enTitle)}</h2><p>${t(copy,eng)}</p></section>`)+studyLink()
}
