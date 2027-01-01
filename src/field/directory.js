// Entries describe scheme scope, not product reach, licence status or domestic currency.
const paymentLayers=[
 ['SWIFT',['金融报文网络','Messaging network'],['多币种支付指令','Instructions in many currencies'],['机构通过报文传递付款信息，款项由相关银行处理。','Institutions exchange instructions. The banks involved move the funds.'],['报文送达后，仍需核对银行间结算和收款入账。','After delivery, check bank settlement and the beneficiary credit.'],['跨境电汇查询','Tracing a cross-border wire'],'swift'],
 ['CIPS',['人民币清算与结算系统','RMB clearing and settlement system'],['跨境人民币 · CNY','Cross-border RMB · CNY'],['直接参与者接入系统，间接参与者通过直接参与者办理业务。','Direct participants connect to the system. Indirect participants use a direct participant.'],['向开户行确认人民币路径、受理时间和最终贷记状态。','Ask the bank about its RMB route, cut-off and final credit status.'],['人民币跨境货款','Cross-border RMB invoice'],'cips'],
 ['SEPA',['欧元支付区域与规则','Area and payment schemes'],['欧元 · EUR','Euro · EUR'],['覆盖欧元贷记转账、即时贷记转账和直接借记等不同方案。','Schemes include euro credit transfers, instant credit transfers and direct debits.'],['先确认双方机构支持相应方案。普通转账与即时转账时效不同。','Check both providers participate in the chosen scheme. Standard and instant transfers have different timelines.'],['欧元区内及其他覆盖市场的欧元付款','Euro payments within the scheme area'],'sepa','instant'],
 ['ACH',['美国电子支付网络','US electronic payment network'],['本例为美国境内美元','Domestic USD in this example'],['发薪通常由雇主发起贷记。授权缴费也可由收款机构发起借记。','An employer can initiate a payroll credit. An authorised biller can initiate a debit.'],['核对生效日、银行截止时间及后续退回记录。','Check the effective date, bank cut-off and any returns.'],['美国工资与周期账单','US payroll and recurring bills'],'ach']
]
const sepaMarkets='AT 奥地利 Austria|BE 比利时 Belgium|BG 保加利亚 Bulgaria|HR 克罗地亚 Croatia|CY 塞浦路斯 Cyprus|CZ 捷克 Czechia|DK 丹麦 Denmark|EE 爱沙尼亚 Estonia|FI 芬兰 Finland|FR 法国 France|DE 德国 Germany|GR 希腊 Greece|HU 匈牙利 Hungary|IE 爱尔兰 Ireland|IT 意大利 Italy|LV 拉脱维亚 Latvia|LT 立陶宛 Lithuania|LU 卢森堡 Luxembourg|MT 马耳他 Malta|NL 荷兰 Netherlands|PL 波兰 Poland|PT 葡萄牙 Portugal|RO 罗马尼亚 Romania|SK 斯洛伐克 Slovakia|SI 斯洛文尼亚 Slovenia|ES 西班牙 Spain|SE 瑞典 Sweden|GB 英国 United Kingdom|IS 冰岛 Iceland|NO 挪威 Norway|LI 列支敦士登 Liechtenstein|CH 瑞士 Switzerland|MC 摩纳哥 Monaco|SM 圣马力诺 San Marino|AD 安道尔 Andorra|VA 梵蒂冈 Vatican City|ME 黑山 Montenegro|AL 阿尔巴尼亚 Albania|MK 北马其顿 North Macedonia|MD 摩尔多瓦 Moldova|RS 塞尔维亚 Serbia'
const markets=sepaMarkets.split('|').map(s=>{
 const [id,zh,...enName]=s.split(' ')
 return [id,zh,enName.join(' '),'EUR','SEPA','EPC · European Payments Council · 欧洲支付委员会','sepa']
})
const marketBanks=[
 ['US',0,'Federal Reserve · 美联储 · Nacha · ACH'],
 ['BR',1,'Banco Central do Brasil · 巴西央行'],
 ['GB',2,'Bank of England · 英格兰银行 · UK'],
 ['ZA',4,'South African Reserve Bank · 南非储备银行'],
 ['CN',5,'跨境银行间支付清算有限责任公司 · Cross-border Interbank Payment System · RMB'],
 ['HK',6,'HKMA · 香港金管局 · Hong Kong Monetary Authority'],
 ['JP',7,'Bank of Japan · 日本银行'],
 ['AU',8,'Reserve Bank of Australia · 澳大利亚储备银行']
]
for(const [code,pin,institution] of marketBanks){
 const [name,ccy,cn,eng,,,,desc,info,src]=rails[pin]
 const key='pin'+pin
 guideRefs[key]=[name,pin===5?guideRefs.cips[1]:pin===0?guideRefs.fed[1]:src]
 const row=[code,cn,eng,ccy,name,institution,key,pin,desc,info]
 const existing=markets.find(a=>a[0]===code)
 if(existing)existing.extra=row
 else markets.push(row)
}
markets.push(['CA','加拿大','Canada','CAD','Lynx','Payments Canada · 加拿大支付协会','lynx',null,'参与金融机构通过 Lynx 逐笔全额结算加元电汇。','Participating institutions use Lynx to settle Canadian dollar wires individually in real time.'],
 ['SG','新加坡','Singapore','SGD','FAST','Association of Banks in Singapore · ABS · 新加坡银行公会','fast',null,'参与银行的客户可通过 FAST 在新加坡境内近乎实时地转账新元。','Customers of participating banks can transfer Singapore dollars domestically in near real time.'])
let directoryQuery='', otherLayer=2, selectedMarket='CN'
function marketStudy(code){
 return (['AT','BE','CY','DE','EE','ES','FI','FR','GR','HR','IE','IT','LT','LU','LV','MT','NL','PT','SI','SK','BG'].includes(code)?'eu':code.toLowerCase())
}
function marketMatches(){
 const words=normal(directoryQuery.trim()).split(' ')
 return markets.filter(m=>{
  const terms=normal([...m,handbook[marketStudy(m[0])]?.tags||"",...(m.extra||[]),m[0]==='CN'?'人民币 人民币跨境支付系统':m[0]==='US'?'美元 美国清算所':m[4]==='SEPA'?'欧元':''].join(' '))
  return words.every(q=>q==='sepa'?m[4]==='SEPA':/^[a-z]{2}$/.test(q)?terms.split(' ').includes(q):terms.includes(q))
 })
}
function displayMarket(code){
 selectedMarket=code
 const m=markets.find(a=>a[0]===code)
 const detail=document.getElementById('g-market')
 if(!m){detail.innerHTML='';return}
 const extra=handbook[marketStudy(code)]
 const records=m.extra?[m,m.extra]:[m]
 detail.innerHTML='<small>'+m[0]+'　/　'+t('市场速查','Market profile')+'</small><h3>'+t(m[1],m[2])+'</h3>'+(extra?'<p>'+choose(extra.lead)+'</p>'+fieldLink(marketStudy(code)):'')+records.map(row=>{
  const [id,,,ccy,network,body,ref,pin,cn,eng]=row
  const text=ref==='sepa'?t('在 SEPA 地理范围内。EUR 为该方案的支付币种。办理前仍需核实双方银行的具体方案和可达性。','Within SEPA’s geographic scope. EUR is the scheme currency. Verify the exact scheme and reachability with both providers.'):t(cn,eng)
  const open=Number.isInteger(pin)?'<a href="'+langPath('systems/15/'+(pin+1))+'">'+t('在地图中查看','View on globe')+' ↗</a>':''
  const p=id==='US'?3:id==='CN'?1:ref==='sepa'?2:null
  return '<div class="g-record"><strong>'+network+' · '+ccy+'</strong><p>'+text+'</p>'+evidence(ref)+'<div class="g-refs">'+open+(p===null?'':btn(t('比较','Compare')+' '+paymentLayers[p][0]+' →','selectLayer('+p+')'))+'</div></div>'
 }).join('')
 document.querySelectorAll('.g-list button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.id===code)))
}
function listMarkets(){
 const items=marketMatches()
 $('#g-total').textContent=items.length+' / '+markets.length
 $('.g-list').innerHTML=items.map(m=>`<button data-id="${m[0]}" onclick="displayMarket(this.dataset.id)"><i>${m[0]}</i><span>${t(m[1],m[2])}</span><b>${m[4]}${m.extra?' · '+m.extra[4]:m[0]==='US'?' · ACH':''}</b></button>`).join('')||
 '<p>'+t('未找到匹配市场。','No matching markets.')+'</p>'
 displayMarket(items.find(m=>m[0]===selectedMarket)?.[0]||items[0]?.[0])
 const active=document.querySelector('.g-list button[aria-pressed=true]')
 if(active&&active.offsetTop!==undefined)$('.g-list').scrollTop=Math.max(0,active.offsetTop-44)
}
function layerCompare(i){
 if(otherLayer===i)otherLayer=i===0?2:0
 const option=(chosen,omit)=>paymentLayers.map(([name],k)=>k===omit?'':`<option value="${k}"${chosen===k?' selected':''}>${name}</option>`).join('')
 const layer=(k,right)=>{
  const [name,type,scope,job,check,example,...refs]=paymentLayers[k]
  return `<section><select aria-label="${right?t('右侧对比项','Right entry'):t('左侧对比项','Left entry')}" onchange="${right?'otherLayer=+this.value;drawLayers()':"selectLayer(+this.value)"}">${option(k,right?i:-1)}</select>
   <strong>${guideT(type)}</strong><small>${guideT(scope)}</small><p>${guideT(job)}</p><div class="g-prompt">${guideT(check)}</div><p class="g-caption">${t('常见场景','Example')} · ${guideT(example)}</p>${evidence(...refs)}</section>`
 }
 return layer(i,false)+layer(otherLayer,true)
}
function selectLayer(i){
 const changed=guideItem!==i
 guideItem=i
 if(changed)syncAddress(true)
 drawLayers(false)
 $('.g-sub').scrollIntoView({block:'start'})
}
function drawLayers(right=true){
 $('.g-layers').innerHTML=layerCompare(guideItem)
 $('#guide-reason').innerHTML=insightBlock()
 document.querySelectorAll('.g-layers select')[right?1:0].focus({preventScroll:true})
}
function directoryView(i){
 return `<div class="g-catalogue"><section><label for="g-search">${t('查市场、支付系统或机构','Find a market, system or institution')} <span id="g-total" role="status"></span></label>
 <div class="g-search">${magnifier()}<input id="g-search" type="search" placeholder="${t('试试香港、SGD、英格兰银行','Try Hong Kong, SGD, Bank of England')}" oninput="directoryQuery=this.value;listMarkets()"><button onclick="directoryQuery='';document.getElementById('g-search').value='';listMarkets()">${t('重置','Reset')}</button></div>
 <div class="g-list"></div></section><section id="g-market" aria-live="polite"></section></div>
 <p class="g-caption">${t('收录 41 个 SEPA 市场及另外 9 个市场的支付实例。币种按方案列示。具体费用、时限及开户条件请向办理机构核实。','Includes 41 SEPA markets and examples in nine additional markets. Currencies refer to schemes. Check fees, timing and eligibility with the provider.')}</p>
 <h2 class="g-sub">${t('四种支付安排，各自做什么？','What do these four arrangements do?')}</h2>
 <div class="g-layers">${layerCompare(i)}</div>`
}
