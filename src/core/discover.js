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
 readings.forEach(r=>add(8,'read/'+r.id,r.title,r.name,r.lead,topics[r.id-1],r.body))
 guideSearch(add)
 rails.forEach(([name,ccy,zh,eng,x,y,type,cn,desc],i)=>add(5,'systems/15/'+(i+1),[name+' · '+zh,name+' · '+eng],[cn,desc],ccy,'地图 map',type===0?'大额 银行间 wholesale interbank':'',i===5?'人民币跨境 CIPS RMB China':''))
 for(const [slug,a] of Object.entries(handbook)) add(9,'field/'+slug,a.title,a.lead,a.tags,a.body)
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
  <small>${choose(groups[r.kind])}</small><span><strong>${markedTitle(choose(r.names))}</strong><span class="abstract">${choose(r.note)}</span></span><b aria-hidden="true">→</b></a>`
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
 ${magnifier()}<input id="lookup" type="search" autocomplete="off" aria-label="${t('全站搜索','Search the atlas')}" placeholder="${t('搜索主题、支付路径或金融术语','Search topics, routes or terms')}" oninput="findText=this.value;drawResults()" aria-controls="matches">
 <button type="button" id="reset-query" onclick="tryTopic('')" aria-label="${t('清除关键词','Clear search')}">×</button></form>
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
function magnifier(){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15L22 22"/></svg>'}
function keepReadingPosition(change){
 const selector='.fieldbook>h2,.fieldbook>p,.story-part,.ma-copy>h2,.ma-copy>p,.ma-copy>.ma-figure,.ma-check,.ma-refs'
 const parts=Array.from(document.querySelectorAll(selector))
 const edge=Math.max(0,$('header').getBoundingClientRect().bottom)
 const index=parts.findIndex(el=>el.getBoundingClientRect().bottom>edge+8)
 const top=index<0?0:parts[index].getBoundingClientRect().top-edge
 change()
 if(index>=0&&top<innerHeight*.6&&scrollY>0){
  const target=document.querySelectorAll(selector)[index]
  if(target)scrollBy(0,target.getBoundingClientRect().top-Math.max(0,$('header').getBoundingClientRect().bottom)-top)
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
 const nav=[["go(15)","场景","Scenarios",page===15],["go(5)","全球支付","Payments",page===5],["openIndex(false,0)","知识库","Library",page===9],["go(16)","工具","Tools",page===16],["go(17)","更新","Updates",page===17]]
 return btn('<span class="seal" aria-hidden="true"></span>MoneyAtlas','go(0)','logo')+
 '<nav>'+nav.map(([fn,cn,eng,active])=>btn(t(cn,eng),fn,active?'on':'')).join('')+'</nav>'+
 '<div class="tools"><button id="find" aria-keyshortcuts="/ Control+k Meta+k" aria-label="'+t('全站搜索','Search the atlas')+'" onclick="openIndex(true)">'+magnifier()+'<span>'+t('搜索','Search')+'</span><kbd>/</kbd></button>'+
 '<button id="my-reading" aria-expanded="false" aria-controls="reading-shelf" aria-label="'+t('我的阅读','My reading')+'" title="'+t('我的阅读','My reading')+'" onclick="toggleReadingPanel()"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M5 3h14v18l-7-4.5L5 21Z"/></svg></button><button id="type-size" title="'+t('放大正文','Enlarge text')+'" aria-label="'+t('放大正文','Enlarge text')+'" aria-pressed="'+readingLarge+'" onclick="setReading()">A<span>a</span></button></div>'+
 btn(en?'EN　/　中文':'中文　/　EN','switchLanguage()','language')
}
document.addEventListener('keydown',e=>{
 if(e.isComposing||e.altKey)return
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
 if((e.key==='/'&&!e.ctrlKey&&!e.metaKey)||((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k')){e.preventDefault();if(e.key==='/')openIndex(true);else ixQuick()}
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

// Etched chapter ornaments. The paths use only currentColor for print.
function printMark(i){
 const marks=[
  '<path d="M5 25L36 8 67 25ZM9 29H63M9 56H63M6 60H66M3 64H69M16 24L36 13 56 24ZM36 17v5"/>'+[13,26,39,52].map(x=>'<path d="M'+x+' 32h7m-6 0v21h5V32m-2 2v17m-4 2h7"/>').join(''),
  '<circle cx="36" cy="36" r="29"/><circle cx="36" cy="36" r="25"/><path d="M36 2V70M2 36H70M14 14L58 58M58 14L14 58" stroke-dasharray="2 3"/><path d="M36 8L41 30 64 36 41 42 36 64 31 42 8 36 31 30ZM36 8V36L41 30M64 36H36L41 42M36 64V36L31 42M8 36H36L31 30"/>',
  '<path d="M6 15Q22 10 36 19Q50 10 66 15V56Q49 51 36 60Q23 51 6 56ZM3 19V60Q20 55 36 64Q51 55 69 60V19M36 19V60M33 21V54M39 21V54"/>'+[21,26,31,36,41,46].map(y=>'<path d="M11 '+y+'q10 -2 18 2M43 '+(y+2)+'q8 -4 17 -2"/>').join('')
 ]
 return '<svg viewBox="0 0 72 72" stroke="currentColor" fill="none" stroke-width="1.35" stroke-linejoin="round" aria-hidden="true">'+marks[i]+'</svg>'
}
function frontPage(){
 const highlights=[
  ['货币与信用','Money & credit','银行放贷时，钱从哪里来？','Where does loan money come from?','lesson(0)'],
  ['全球基础设施','World map','探索九个支付与结算系统','Explore nine payment systems','lesson(6)'],
  ['金融文明','Financial history','纽约清算所的空白小票','A blank ticket in New York','go(7)']
 ]
 const cases=[
  ['02','企业付款','Business','20 笔付款中有 1 笔状态未知，要重付吗？','One of 20 payments is unconfirmed. Pay again?','go(3)','case-link'],
  ['03','银行卡','Cards','刷卡后额度已降，为什么账单没变？','Why did available credit fall before the bill changed?','go(4)','case-link card-link'],
  ['04','账簿实验室','Ledger lab','同一笔货款，跨行会改变谁的账簿？','Whose books change when a payment crosses banks?','go(6)','case-link lab-link']
 ]
 return `<section class="lead banknote">
 <div class="feature">
 <small><i></i>${t('资金实务图鉴','TREASURY FIELD GUIDE')}<em></em>${t('跨境汇款','CROSS-BORDER WIRE')}</small>
 <h1 id="route-title">${t('从深圳汇到纽约','From Shenzhen to New York')}</h1>
 <p>${t('选择两座城市，比较汇款成本，查看当地时间与支付系统。','Choose two cities to compare transfer costs, local times and payment systems.')}</p>${tripSelectors()}
 <div class="lead-actions">${btn(t('模拟汇款','Simulate transfer')+'　→','go(19)','cta')}
 <a class="cost-link" href="${en?'compare-en.html':'compare.html'}">${t('比较汇款成本','Compare costs')} ↗</a></div></div>
 ${globeMarkup()}</section>
 ${ixNav()}<section class="treasury-desk">
 <div class="desk-head"><h2>${t('从一笔业务开始','Start with a transaction')}</h2>
 <form role="search" onsubmit="event.preventDefault();findText=this.elements.topic.value.trim();group=0;openIndex(false);document.getElementById('lookup').focus()">
 ${magnifier()}<input name="topic" type="search" aria-label="${t('搜索图鉴','Search the atlas')}" placeholder="${t('搜索退汇、信用证、现金池…','Search returns, letters of credit…')}"><button aria-label="${t('搜索','Search')}">→</button></form></div>
 ${homePaths()}</section>
 <a class="ix-wire" href="${langPath('wire/1')}">${t('滚动阅读 · 跟随 10 万美元从深圳到纽约','Scroll through the $100,000 Shenzhen–New York wire')} →</a><div class="desk-head volumes"><h2>${t('专题研读','In depth')}</h2><a href="${langPath('explore')}">${t('浏览知识库','Browse the library')} →</a></div>
 ${readingCover()}
 <div class="folio">${highlights.map(([zh,eng,cn,title,action],i)=>btn(printMark(i)+'<span><small>'+t(zh,eng)+'</small><strong>'+t(cn,title)+' ↗</strong></span>',action,i===2?'archive-link':'')).join('')}</div>
 <div class="shelves"><section><div class="shelf-title"><h2>${t('支付案例','Payment cases')}</h2>${btn(t('查看全部路径','All routes')+' →','go(5)','browse')}</div>
 ${cases.map(([id,cn,eng,title,name,fn,cls])=>btn('<i>'+id+'</i><span><small>'+t(cn,eng)+'</small><strong>'+t(title,name)+'</strong></span><b>→</b>',fn,cls)).join('')}</section>
 <section><div class="shelf-title"><h2>${t('金融体系','Financial systems')}</h2>${btn(t('全站目录','Full index')+' →','openIndex(false,0)')}</div>
 ${[1,2,3,4,5].map(i=>btn('<span>'+t(...course[i].slice(2))+'</span><b>↗</b>','lesson('+i+')','studyline')).join('')}
 ${btn(t('金融词条','Glossary')+'<b>↗</b>','openIndex(false,4)','studyline')}</section></div>`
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
 box.innerHTML='<div>'+(active?control('save',saved.has(key),saved.has(key)?t('★ 已收藏','★ Saved'):t('☆ 收藏','☆ Save'))+
 control('done',done.has(key),done.has(key)?t('✓ 已读','✓ Read'):t('标为已读','Mark read')):'')+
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
