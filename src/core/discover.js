// Titles, aliases and navigation targets are local. No search requests leave the browser.
const sections=['home','wire','library','business','cards','routes','ledger','history','systems','explore','guide','motion','walk','read','field','tasks','tools','changes','missing',...ixRoutes]
const groups=[['全部','All'],['专题','Studies'],['支付路径','Routes'],['汇款步骤','Wire steps'],['金融词条','Glossary'],['基础设施','Infrastructure'],['专题指南','Guides'],['分步图解','Step by step'],['深入阅读','In depth'],['实务与市场','Practice & markets']]
let lastHit=null
let findText='',group=0,entries=[],readingLarge=false,fromIndex=false
const paired=(a,b)=>[a,b]
const choose=labels=>labels[en?1:0]
const normal=s=>s.normalize('NFKC').toLowerCase().replace(/银企直连/g,'银企直联').replace(/[-‐‑–—]/g,' ').replace(/\s+/g,' ').trim()
function createIndex(){
 const records=[]
 const add=(kind,target,title,note,...extra)=>{
   const names=typeof title==='string'?[title,title]:title
   const all=normal([names,note,extra].flat(Infinity).join(' '))
   records.push({kind,target,names,note,all,heads:names.map(normal)})
 }
 const aliases=['credit loans lending debt money creation 本金 还本 货币创造 贷款 存款 还款','reserves central bank liquidity settlement 准备金 央行 流动性 缺口','rtgs clearing 跨行 汇款 清算系统 对比','汇率 人民币 美元 加价 美元金额 人民币支出 浮动汇率 点差 基点 手续费 换汇 外汇 FX USD CNY spread invoice exchange rate','现金池 司库 归集 资金调拨 资金管理 利差 内部往来 名义池 cash pooling treasury sweep notional interest','稳定币 代币化存款 央行数字货币 stablecoins tokenised tokenized deposits CBDC','世界地图 全球 金融 基础设施 world map']
 course.forEach((a,i)=>add(1,'systems/'+(9+i),a.slice(2),a.slice(0,2),aliases[i]))
 add(1,'history',['金融文明 · 纽约清算所','History · New York Clearing House'],['从一张空白小票到三家银行的多边轧差。','From a blank ticket to three-bank netting.'],'1853 1910 清算 净额 结算 NSS 票据 数据导出 CSV JSON netting ticket settlement')
 add(1,'ledger',['账簿实验室','Ledger lab'],['同行与跨行付款，五套账簿如何变化？','Compare five ledgers for same-bank and interbank transfers.'],'借贷 会计分录 资产负债表 准备金 下载 导出 CSV JSON bookkeeping balance sheet journal debit credit')
 add(1,'routes',['支付路径目录','Payment routes'],['按地区、币种、付款人和交易种类查找。','Filter by region, currency, payer and transaction.'],'筛选 方案 directory')
 routeData.forEach(r=>{
  const fields=Object.keys(routeFields).flatMap(k=>[r[k]].flat().map(v=>routeFields[k][1][v]))
  add(2,'routes/'+r.id,r.title,r.note,r.tags,r.id,r.region,r.currency,fields,
    r.page===1?'中国汇款到美国 中国到美国 中美汇款 跨境汇款 跨境支付 国际汇款 international remittance cross border payment':'',
    r.page===3?'供应商 企业支付 20 笔 状态未知 重付 对账 流水 supplier batch payments duplicate timeout reconciliation':'',
    r.page===4?'银行卡 信用卡 额度 账单 credit card limit statement':'')
 })
 wireFor(paired).forEach(([title,note],i)=>add(3,'wire/'+(i+1),title,note,'深圳 纽约 汇款 Shenzhen New York wire USD'))
 termsFor(paired).forEach(([title,note,body,more],i)=>add(4,'library/'+(i+1),title,note,body,more,i===0?'H2H ERP':''))
 const topics=['Nostro Vostro Fedwire Swift UETR 代理行 扣款 汇款 账簿','货币创造 贷款 还本 准备金 money creation','头寸 现金缺口 授信 流动性 日间','CIP 远期 利率平价 套保 hedge','P-020 重复付款 批量付款 对账 timeout','预授权 退款 额度 酒店 credit card','国际收支 应收账款 BPM6 商业信用 贸易信贷','PvP 同步交收 交割风险 settlement','现金池 归集 名义池 内部借款 cash pool','特里芬 布雷顿森林体系 黄金 美元 gold Bretton Woods','稳定币 代币化存款 平价 赎回 stablecoin','TIPS T2 SEPA 即时转账']
 readings.forEach(r=>add(8,'read/'+r.id,r.title,r.name,r.lead,topics[r.id-1],r.body,labBook.desks["read-"+r.id],labBook.operations["read-"+r.id]||[]))
 guideSearch(add)
 rails.forEach(([name,ccy,zh,eng,x,y,type,cn,desc],i)=>add(5,'systems/15/'+(i+1),[name+' · '+zh,name+' · '+eng],[cn,desc],ccy,'地图 map',type===0?'大额 银行间 wholesale interbank':'',i===5?'人民币跨境 CIPS RMB China':''))
 for(const [slug,a] of Object.entries(handbook)) add(9,'field/'+slug,a.title,a.lead,a.tags,a.body,labBook.desks[slug],labBook.operations[slug]||[],slug==="connect"?labBook.messages:[])
 ixTitles.forEach((pair,i)=>add(1,ixRoutes[i],pair,['交互实验','Interactive lab'],['地球 地图 汇款 时钟 globe clock','财务经理 决策 CFO','利率互换 久期 对冲 现金池 hedging duration swap','历史 货币时间轴 history'][i]))
 return records
}
function ranked(){
 const q=normal(findText),words=q.split(' ').filter(Boolean)
 return entries.filter(r=>(group===0||r.kind===group)&&words.every(w=>r.all.includes(w)))
   .sort((a,b)=>score(b)-score(a))
 function score(r){
  if(!q)return 0
  if(r.heads.includes(q))return 20
  return words.reduce((s,w)=>s+(r.heads.some(h=>h.startsWith(w))?5:r.heads.some(h=>h.includes(w))?3:0),0)
 }
}
const langPath=path=>'#/'+(en?'en':'zh')+'/'+path
function drawResults(){
 const list=ranked()
 $('#reset-query').hidden=!findText
 $('#ideas').hidden=!!findText||group!==0
 $('#reset-all').hidden=!findText&&!group
 $('#found').textContent=t('找到 '+list.length+' 项',list.length+(list.length===1?' entry':' entries'))
 const row=r=>`<a href="${langPath(r.target)}" class="match">
  <small>${choose(groups[r.kind])}</small><span><strong>${markedTitle(choose(r.names))}</strong><span class="abstract">${choose(r.note)}</span></span></a>`
 $('#matches').innerHTML=list.length?(!findText&&!group?groups.slice(1).map((g,i)=>{
 const items=list.filter(r=>r.kind===i+1)
 return `<details><summary>${choose(g)} · ${items.length}</summary>${items.map(row).join('')}</details>`
 }).join(''):list.map(row).join('')):
 '<div class="nothing">'+t('没有匹配项。试试减少关键词或切换分类。','No matches. Try fewer words or a different category.')+btn(t('清除筛选','Reset filters'),'clearIndex()')+'</div>'
}
function markedTitle(title){
 const query=findText.trim().toLowerCase()
 const at=query?title.toLowerCase().indexOf(query):-1
 if(at<0)return title
 return title.slice(0,at)+'<mark>'+title.slice(at,at+query.length)+'</mark>'+title.slice(at+query.length)
}
function tryTopic(value){
 findText=value
 $('#lookup').value=value
 drawResults()
 $('#lookup').focus()
}
function clearIndex(){findText='';group=0;renderIndex();$('#lookup').focus()}
function setGroup(i){group=i;renderIndex();$('#filter'+i).focus({preventScroll:true})}
function renderIndex(){
 if(!entries.length)entries=createIndex()
 $('main').innerHTML=`<section class="readerindex"><small>MONEYATLAS　 /　 ${t('分类索引','INDEX')}</small>
 <h1>${t('搜索与目录','Explore the atlas')}</h1>
 <form role="search" onsubmit="event.preventDefault();document.querySelector('.match')?.click()">
 <input id="lookup" type="search" autocomplete="off" aria-label="${t('全站搜索','Search the atlas')}" placeholder="${t('搜索主题、支付路径或金融术语','Search topics, routes or terms')}" oninput="findText=this.value;drawResults()" aria-controls="matches">
 <button type="button" id="reset-query" onclick="tryTopic('')" aria-label="${t('清除关键词','Clear search')}">${t('清空','Clear')}</button></form>
 <div id="ideas"><span>${t('试试','Try')}</span>${[t('扫码','QR'),t('拍卡','Tap'),t('退汇','Return'),t('信用证','Letter of credit')].map(v=>btn(v,'tryTopic(this.textContent)')).join('')}</div>
 <div class="filters">${groups.map((names,i)=>`<button id="filter${i}" aria-pressed="${i===group}" onclick="setGroup(${i})">${choose(names)}</button>`).join('')}</div><div class="result-line"><span role="status" id="found"></span><button id="reset-all" onclick="clearIndex()">${t('重置筛选','Reset filters')}</button></div><div id="matches"></div></section>`
 $('#lookup').value=findText
 drawResults()
}
// Keep the reader's place only in memory. Never persist queries or amounts.
document.addEventListener('click',event=>{
 const hit=event.target.closest('.match')
 if(hit&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey)lastHit={path:hit.hash.split('/').slice(2).join('/'),y:scrollY}
})
function returnToIndex(){
 const place=lastHit
 go(9)
 if(place){
  const hit=Array.from(document.querySelectorAll('.match')).find(a=>a.hash===langPath(place.path))
  if(hit){
   if(hit.closest('details'))hit.closest('details').open=true
   scrollTo(0,place.y)
   hit.focus({preventScroll:true})
   hit.scrollIntoView({block:'nearest'})
  }
 }
}
function openIndex(focus=false,kind=-1){
 if(focus&&page!==9){group=0;findText=''}
 if(kind!==-1){group=kind;findText=''}
 go(9)
 if(focus){$('#lookup').focus();$('#lookup').select()}
}
function keepReadingPosition(change){
 const selector='.fieldbook>h2,.fieldbook>p,.story-part,.ma-copy>h2,.ma-copy>p,.ma-copy>.ma-figure,.ma-check,.ma-refs'
 const parts=Array.from(document.querySelectorAll(selector))
 const edge=Math.max(0,$('header').getBoundingClientRect().bottom)
 // Heading jumps may leave a fragment of the previous paragraph above the target.
 const near=parts.findIndex(el=>el.matches('.ma-copy>h2')&&Math.abs(el.getBoundingClientRect().top-edge)<105)
 const index=near>=0?near:parts.findIndex(el=>el.getBoundingClientRect().bottom>edge+8)
 const top=index<0?0:parts[index].getBoundingClientRect().top-edge
 change()
 if(index>=0&&top<innerHeight*.6&&scrollY>0){
  const target=document.querySelectorAll(selector)[index]
  if(target){
   const offset=target.getBoundingClientRect().top-Math.max(0,$('header').getBoundingClientRect().bottom)-top
   scrollBy({top:offset,behavior:'instant'})
  }
 }
}
function switchLanguage(){
 const open=Array.from(document.querySelectorAll('main details')).map(item=>item.open)
 keepReadingPosition(()=>{
  en=!en
  draw()
  document.querySelectorAll('main details').forEach((item,i)=>{if(i<open.length)item.open=open[i]})
 })
}
function setReading(){keepReadingPosition(updateReadingSize)}
function updateReadingSize(){
 readingLarge=!readingLarge
 document.documentElement.classList.toggle('large-type',readingLarge)
 $('#type-size').setAttribute('aria-pressed',String(readingLarge))
 try{localStorage.setItem('ma-large',String(readingLarge))}catch{}
}
function topbar(){
 const nav=[["go(15)","探索","Explore",[1,3,4,11,12,15].includes(page)],["go(5)","图鉴","Atlas",[5,8,19].includes(page)],["openIndex(false,0)","研究","Research",[2,7,9,10,13,14,17,22].includes(page)],["go(16)","实验室","Lab",[6,16,20,21].includes(page)]]
 return btn('MoneyAtlas','go(0)','start-link')+
 '<nav>'+nav.map(([fn,cn,eng,active])=>btn(t(cn,eng),fn,active?'on':'')).join('')+'</nav>'+
 '<div class="tools"><button id="find" aria-keyshortcuts="/ Control+k Meta+k" aria-label="'+t('全站搜索','Search the atlas')+'" onclick="ixQuick()"><span>'+t('搜索','Search')+'</span><kbd>Ctrl K</kbd></button>'+
 '<button id="my-reading" aria-expanded="false" aria-controls="reading-shelf" aria-label="'+t('我的阅读','My reading')+'" title="'+t('我的阅读','My reading')+'" onclick="toggleReadingPanel()">'+t('书架','Shelf')+'</button><button id="type-size" title="'+t('放大正文','Enlarge text')+'" aria-label="'+t('放大正文','Enlarge text')+'" aria-pressed="'+readingLarge+'" onclick="setReading()">'+t('字号','Size')+'</button></div>'+
 btn(en?'中文':'EN','switchLanguage()','language')
}
document.addEventListener('keydown',e=>{
 if(e.isComposing||e.altKey||e.target.closest?.('dialog'))return
 if(e.key==='Escape'&&page===9){e.preventDefault();if(findText||group)clearIndex();else go(0);return}
 if(page===9&&(e.key==='ArrowDown'||e.key==='ArrowUp')){
  const links=Array.from(document.querySelectorAll('.match'))
  const i=links.indexOf(e.target)
  if(i>=0||e.target.id==='lookup'){
   e.preventDefault()
   const next=i+(e.key==='ArrowDown'?1:-1)
   if(next<0)$('#lookup').focus()
   else if(links[next]){
    const folder=links[next].closest('details')
    if(folder)folder.open=true
    links[next].focus()
   }
   return
  }
 }
 if(e.target.matches('input,select,textarea,[contenteditable]'))return
 if((e.key==='/'&&!e.ctrlKey&&!e.metaKey)||((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k')){e.preventDefault();if(e.key==="/")openIndex(true);else ixQuick()}
})
function sectionPath(){
 if(page===14)return 'field/'+fieldSlug
 if(page===13)return 'read/'+studyId
 if(page===11)return 'motion/'+(film+1)
 if(page===12)return 'walk/'+(sceneId+1)
 if(page===10)return 'guide/'+guideNo+'/'+(guideItem+1)
 if(page===1)return 'wire/'+(step+1)
 if(page===2)return 'library/'+(term+1)
 if(page===8)return 'systems/'+(chapter+9)+(chapter===6?'/'+(rail+1):'')
 if(page===3)return 'business/'+(batch.channel+1)
 if(page===4)return 'cards/'+(card.path+1)
 if(page===6)return 'ledger/'+(lab.cross+1)
 return sections[page]
}
let resolving=false
function syncAddress(push=false){
 readingShelf()
 if(page===18)return
 const hash=langPath(sectionPath())
 if(location.hash!==hash)history[push&&!resolving?'pushState':'replaceState'](null,'',hash)
}
function readAddress(){
 const [,lang,section,id,point]=location.hash.split('/')
 const p=sections.indexOf(section)
 resolving=true
 en=lang==='en'
 chapter=/^(9|1[0-5])$/.test(id)?Number(id)-9:0
 if(p===11){film=/^[1-8]$/.test(id)?Number(id)-1:0}
 if(p===12){sceneId=/^[1-8]$/.test(id)?Number(id)-1:2}
 if(p===14&&Object.hasOwn(handbook,id))fieldSlug=id
 if(p===13)chooseStudy(id)
 if(p===10)guideRead(id,point)
 if(p===8&&chapter===6){filter=-1;rail=/^[1-9]$/.test(point)?Number(point)-1:0}
 if(p===3&&/^[123]$/.test(id))Object.assign(batch,{channel:+id-1,stage:0,result:0,warning:false})
 if(p===4&&/^[123]$/.test(id))Object.assign(card,{path:+id-1,index:0})
 if(p===6&&/^[12]$/.test(id))lab.cross=+id-1
 const invalid=location.hash&&(
  !['zh','en'].includes(lang)||p<0||p===18||location.hash.split('/').length>5||
  (p===14&&!Object.hasOwn(handbook,id))||(p===10&&(String(guideNo)!==id||point&&String(guideItem+1)!==point))||
  (p===5&&id&&!routeData.some(r=>r.id===id))||
  (point&&p!==10&&!(p===8&&chapter===6&&/^[1-9]$/.test(point)))||
  (id&&p!==5&&p!==10&&p!==14&&(!({1:5,2:5,3:3,4:3,6:2,8:15,11:8,12:8,13:readings.length})[p]||
  !/^[1-9]\d*$/.test(id)||+id>({1:5,2:5,3:3,4:3,6:2,8:15,11:8,12:8,13:readings.length})[p]||p===8&&+id<9)))
 if(invalid)go(18)
 else if(p===9&&fromIndex)returnToIndex()
 else if(p===5&&routeData.some(r=>r.id===id))launchRoute(id)
 else go(Math.max(0,p),/^[1-5]$/.test(id)?Number(id)-1:0)
 resolving=false

}
window.addEventListener('hashchange',readAddress)

function atlasPreview(i){
 const a=rails[i]
 return '<small>'+t(a[2],a[3])+'　/　'+a[1]+'</small><h3>'+a[0]+'</h3><p>'+t(a[7],a[8])+'</p><a href="'+langPath('systems/15/'+(i+1))+'">'+t('了解结算机制','Explore the system')+' →</a>'
}
function pickMarket(i){
 $('#market-note').innerHTML=atlasPreview(i)
 document.querySelectorAll('[data-market]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.market===i)))
}
function atlasPlate(i){
 return '<svg aria-hidden="true" viewBox="-60 -60 120 120" fill="none" stroke="currentColor">'+Array.from({length:16},(_,n)=>[
 '<circle r="'+(14+n*2)+'" cx="'+(16-n)+'"/>',
 '<ellipse rx="49" ry="19" transform="rotate('+n*11.25+')"/>',
 '<rect x="-33" y="-33" width="66" height="66" transform="rotate('+n*5.625+')"/>',
 '<circle r="25" cx="24" transform="rotate('+n*22.5+')"/>'
 ][i]).join('')+'</svg>'
}
const flights=[[5,0,0,100000],[6,2,6,78000],[7,8,7,1500000]]
function choosePassage(i){
 const [src,dst,ccy,sum]=flights[i]
 Object.assign(trip,{src,dst,ccy,sum})
 draw()
 document.querySelectorAll('.passage button')[i]?.focus({preventScroll:true})
}
function midnight(){
 const j=flights.findIndex(a=>a[0]===trip.src&&a[1]===trip.dst&&a[2]===trip.ccy&&a[3]===trip.sum)
 const row=transferSteps(),net=quoteTrip()[0][2]
 return `<section class="atlas-hero">
 <div class="opening">
 <small><i></i> MONEYATLAS　 /　 ${t('资金运行图鉴','FINANCIAL FIELD GUIDE')}</small>
 <h1>${t('钱是如何<br><em>流动</em>的？','How money<br><em>moves.</em>')}</h1>
 <p>${t('一笔跨境汇款，究竟经过了哪些账户？<br>跟着一笔钱，读懂全球支付与清算。','Whose accounts change when you send money?<br>Trace the entries behind a global transfer.')}</p>
 <div class="entry-links"><a class="begin" href="${langPath('wire/1')}">${t('追踪 10 万美元','Trace $100,000')} <span>↗</span></a><a href="${langPath('globe')}">${t('模拟一笔汇款','Simulate a transfer')}　→</a></div>
 </div>${globeMarkup()}
 <div class="passage" aria-label="${t('切换示例','Example transfers')}">
 <small>${t('切换路线','ROUTES')}　 /　03</small>
 ${flights.map(([a,b],i)=>'<button aria-pressed="'+(i===j)+'" onclick="choosePassage('+i+')"><i>0'+(i+1)+'</i>'+cityName(a)+' <span>→</span> '+cityName(b)+'</button>').join('')}
 </div></section>
 <section class="trail"><div class="trail-head"><small>${t('账簿演示','LEDGER STUDY')}　/　${cityName(trip.src)} → ${cityName(trip.dst)}</small><a href="${langPath('globe')}">${t('更改金额与币种','Edit transfer')} ↗</a></div>
 <h2>${t('这笔钱，记在谁的账上？','Whose books change?')}</h2>
 <div class="ledger-walk">${row.map(([key,title,body],i)=>'<button aria-pressed="'+(i===0)+'" onclick="ledgerFocus('+i+')"><i>0'+(i+1)+'</i>'+title+'</button>').join('')}</div>
 <div class="ledger-detail" aria-live="polite">${entryNote(0)}</div>
 <div class="trail-foot">${t('方案 A 教学示例 · 虚线代表报文，假设汇出行在目的地已有备付资金。','Plan A illustration · The dashed line carries a message. Local funds are assumed to be prefunded.')} <b>${t('预计到账','Net credit')}　${rails[trip.dst][1]} ${money(net)}</b></div></section>`
}
function entryNote(i){
 const [k,label,change]=transferSteps()[i]
 const note={
 debit:['付款人与汇出行','Payer and sending bank','银行减少对付款人的存款负债，收款人还未入账。','The bank owes the payer less. The beneficiary has not been credited.'],
 fx:['汇出行换汇','Currency conversion','汇率加价影响到账金额，固定手续费单独扣收。','The exchange spread affects the payout. The fixed fee is separate.'],
 message:['付款指令','Payment instruction','报文传递币种、金额和收款资料。报文送达并不代表资金已结算。','The message carries the amount and beneficiary details. Delivery does not confirm settlement.'],
 nostro:['代理行账簿','Correspondent ledger','汇出行持有的存放同业资产减少，代理行对它的存款负债同步减少。','The sender’s nostro asset and the correspondent’s deposit liability both decline.'],
 settle:['银行间结算','Interbank settlement','代理行和收款行的结算账户一减一增。客户账户仍需单独记账。','The banks exchange settlement balances. Customer posting is a separate entry.'],
 credit:['收款人入账','Beneficiary posting','收款行增加对收款人的存款负债，这笔钱才显示在客户账上。','The receiving bank increases the deposit owed to its customer.']
 }[k]
 return '<div><small>'+t(note[0],note[1])+'</small><strong>'+change+'</strong></div><p>'+t(note[2],note[3])+'</p>'
}
function ledgerFocus(i){
 document.querySelectorAll('.ledger-walk button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
 $('.ledger-detail').innerHTML=entryNote(i)
}
function frontPage(){
 const cases=[
 ['field/coffee','日常支付','Retail payments','一杯咖啡的 30 元去了哪里？','Where does a ¥30 coffee payment go?'],
 ['wire/1','跨境汇款','International wires','10 万美元如何从深圳汇到纽约？','How does $100,000 get from Shenzhen to New York?'],
 ['field/forecast','企业资金','Treasury','明天发工资，今天能调走多少钱？','What can you move before payroll?'],
 ['systems/9','货币创造','Money creation','银行放贷时，钱从哪里来？','Where does loan money come from?']]
 const pin=(a,i)=>'<button data-market="'+i+'" aria-label="'+railName(i)+'" aria-pressed="'+(i===0)+'" style="left:'+((a[4]+180)/3.6)+'%;top:'+((90-a[5])/1.8)+'%" onclick="pickMarket('+i+')">'+(i+1)+'</button>'
 return `<div class="folio-home">
 ${midnight()}
 <section id="stories"><h2><i>01</i>${t('从一笔钱开始','Follow a payment')}<a href="${langPath('tasks')}">${t('全部场景','All cases')} →</a></h2>
 <div class="plates">${cases.map(([path,z,e,q,r],i)=>'<a href="'+langPath(path)+'">'+atlasPlate(i)+'<span><small>'+t(z,e)+'</small><strong>'+t(q,r)+'</strong></span></a>').join('')}</div></section>
 <section><h2><i>02</i>${t('全球支付图鉴','Payment systems')}<a href="${langPath('guide/20/1')}">${t('全部市场','All markets')} →</a></h2>
 <div class="map-spread"><div class="market-map"><svg viewBox="0 0 720 360" aria-hidden="true">
 <path d="${coastPath}"/></svg>${rails.map(pin).join('')}</div>
 <div><div id="market-note" aria-live="polite">${atlasPreview(0)}</div><div class="currencies">${rails.map((r,i)=>'<button data-market="'+i+'" aria-pressed="'+(i===0)+'" onclick="pickMarket('+i+')">'+r[1]+'</button>').join('')}</div></div></div></section>
 <section><h2><i>03</i>${t('专题研读','Selected essays')}<a href="${langPath('explore')}" onclick="event.preventDefault();openIndex(false,8)" class="all-essays">${t('全部文章','All essays')} →</a></h2>
 ${readings.slice(0,4).map((r,i)=>'<a class="essay-line" href="'+langPath('read/'+r.id)+'"><i>0'+(i+1)+'</i><strong>'+guideT(r.title)+'</strong><span>↗</span></a>').join('')}
 <details class="atlas-more"><summary>${t('更多案例与工具','More cases and tools')}</summary>
 ${btn(t('企业付款','Business payments'),'go(3)','case-link')}
 ${btn(t('银行卡','Cards'),'go(4)','card-link')}
 ${btn(t('账簿实验室','Ledger lab'),'go(6)','lab-link')}
 ${btn(t('金融史','History'),'go(7)','archive-link')}
 ${btn(t('全球支付地图','Global payment map'),'lesson(6)')}
 </details>
 <div class="edition-links"><a href="${langPath('changes')}">${t('更新与校核','Changes and review')}</a>　·　<a href="${langPath('routes')}">${t('支付路径','Payment routes')}</a>　·　<a href="${langPath('library/1')}">${t('金融词条','Glossary')}</a></div>
 </section></div>`
}


// Reading state uses language-neutral paths. Never render stored strings.
let readingState={}, volatileReading=false
try { readingState=JSON.parse(localStorage.getItem('ma-reading-v1')||'{}')||{} }
catch { volatileReading=true }
function readingShelf(action){
 if(!entries.length)entries=createIndex()
 const items=entries.filter(r=>r.target!=='ledger'&&r.target!=='systems/15')
 for(const [section,count,zh,eng] of [['business',3,'企业付款渠道','Business channel'],['cards',3,'银行卡路径','Card path'],['ledger',2,'账簿实验','Ledger exercise']]){
  for(let i=1;i<=count;i++) items.push({target:section+'/'+i,names:[zh+' '+i,eng+' '+i]})
 }
 const valid=k=>items.some(r=>r.target===k)
 const clean=a=>new Set(Array.isArray(a)?a.filter(valid):[])
 const folders=Object.fromEntries(Object.entries(readingState.folders||{}).filter(([k,v])=>valid(k)&&typeof v==='string'&&v.length<=40))
 const saved=clean(readingState.saved), done=clean(readingState.done)
 const key=sectionPath(), active=valid(key)
 const last=active?key:valid(readingState.last)?readingState.last:null
 if(active&&action&&action!=='folder'){
  const set=action==='save'?saved:done
  if(set.has(key))set.delete(key)
  else set.add(key)
 }
 readingState={last,...(Object.keys(folders).length?{folders}:{}),saved:[...saved],done:[...done]}
 try{localStorage.setItem('ma-reading-v1',JSON.stringify(readingState))}catch{volatileReading=true}
 let box=document.getElementById('reading-shelf')
 if(!box){
  box=document.createElement('div');box.hidden=true
  box.id='reading-shelf'
  document.body.append(box)
 }
 if(!action)box.hidden=true
 const link=k=>'<a href="'+langPath(k)+'">'+choose(items.find(r=>r.target===k).names)+'</a>'
 const control=(id,on,label)=>'<button type="button" id="read-'+id+'" aria-pressed="'+on+'" onclick="readingShelf(\''+id+'\')">'+label+'</button>'
 const list=set=>[...set].reverse().map(k=>'<li>'+link(k)+'</li>').join('')
 box.innerHTML='<div>'+(active?control('save',saved.has(key),saved.has(key)?t('已收藏','Saved'):t('收藏','Save'))+
 control('done',done.has(key),done.has(key)?t('已读','Read'):t('标为已读','Mark read')):'')+
 '<section><h2>'+t('我的阅读','My reading')+'</h2>'+
 (last?'<p>'+t('继续阅读 · ','Resume · ')+link(last)+'</p>':'')+
 '<p>'+t('已标为已读','Marked as read')+' · '+done.size+' / '+items.length+'</p>'+
 '<progress max="'+items.length+'" value="'+done.size+'"></progress><h3>'+t('收藏','Saved')+' · '+saved.size+'</h3>'+
 (saved.size?'<ul>'+list(saved)+'</ul>':t('打开章节后，在此选择「收藏」。','Open a chapter and select Save here.'))+
 (done.size?'<h3>'+t('已读','Read')+'</h3><ul>'+list(done)+'</ul>':'')+
 '<p>'+t('仅保存本浏览器的阅读位置，不保存模拟金额。','Positions stay in this browser. Simulation amounts are excluded.')+'</p></section></div>'+
 (volatileReading?t('浏览器存储不可用，记录可能在刷新后丢失。','Storage unavailable. Reloading may clear progress.'):'')
 if(document.createTreeWalker&&saved.size){
  const ul=box.querySelector('ul'),filter=document.createElement('select')
  filter.setAttribute('aria-label',t('收藏夹','Folder'))
  filter.add(new Option(t('全部收藏夹','All folders'),''))
  for(const name of new Set([...saved].map(k=>folders[k]).filter(Boolean)))filter.add(new Option(name,name))
  ul.before(filter)
  const keys=[...saved].reverse()
  Array.from(ul.children).forEach((li,i)=>{
   const k=keys[i],button=document.createElement('button')
   button.textContent=folders[k]||t('归档','File')
   button.onclick=()=>{
    const v=prompt(t('收藏夹名称，留空移出','Folder name, empty to unfile'),folders[k]||'')
    if(v===null)return
    ;(readingState.folders??={})[k]=v.trim().slice(0,40)
    readingShelf('folder')
   }
   li.append(button)
  })
  filter.onchange=()=>Array.from(ul.children).forEach((li,i)=>li.hidden=!!filter.value&&folders[keys[i]]!==filter.value)
 }
 if(action)document.getElementById('read-'+action)?.focus()
}

function toggleReadingPanel(close=false){
 const box=$('#reading-shelf'),trigger=$('#my-reading')
 if(!box||!trigger)return
 box.hidden=close||!box.hidden
 trigger.setAttribute('aria-expanded',String(!box.hidden))
 if(!box.hidden){
  box.style.top=Math.max(8,trigger.getBoundingClientRect().bottom+8)+'px'
  box.querySelector("button,a")?.focus()
 }
}
document.addEventListener('click',e=>{
 if(!e.target.closest?.('#my-reading,#reading-shelf')||e.target.closest?.('#reading-shelf a'))toggleReadingPanel(true)
},true)
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&$('#reading-shelf')&&!$('#reading-shelf').hidden){
  e.stopImmediatePropagation();toggleReadingPanel(true);$('#my-reading')?.focus()
 }
},true)
