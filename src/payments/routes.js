// The catalogue also runs under file://. No fetch, login or payment API.
const routeSources = [
  [
    "Swift",
    "https://www.swift.com/about-us/who-we-are"
  ],
  [
    "Federal Reserve",
    "https://www.federalreserve.gov/paymentsystems/fedfunds_about.htm"
  ],
  [
    "中国银行 · 银企对接",
    "https://www.bankofchina.com/ebanking/bocnet_cb/202611/t20261130_25708439.html"
  ],
  [
    "HSBCnet",
    "https://www.hsbcnet.com/-/media/hsbcnet/client-transition/hsbcnet-file-upload-guide.pdf#page=5"
  ],
  [
    "Capital One · Pending",
    "https://www.capitalone.com/help-center/credit-cards/card-pending-transactions/"
  ],
  [
    "Capital One · Statements",
    "https://www.capitalone.com/learn-grow/money-management/statement-balance-vs-current-balance/"
  ],
  [
    "Stripe · Capture",
    "https://docs.stripe.com/payments/place-a-hold-on-a-payment-method"
  ],
  [
    "Stripe · Refunds",
    "https://docs.stripe.com/refunds"
  ],
  [
    "中国银行 · 账户管理",
    "https://www.bankofchina.com/ebanking/service/cs2/201003/t20100323_989522.html"
  ]
,["BIS · 1259","https://www.bis.org/publ/work1259.htm"]]
const routeFields = {
  region: [['案例地区','Region'],{CN:['中国大陆','Mainland China'],US:['美国','United States']}],
  currency: [['交易币种','Currency'],{CNY:['人民币 CNY','CNY'],USD:['美元 USD','USD']}],
  payer: [['原付款方','Original payer'],{company:['企业','Business'],person:['个人','Individual']}],
  kind: [['交易类型','Transaction'],{wire:['跨境电汇','Cross-border wire'],batch:['供应商付款','Supplier batch'],card:['刷卡消费','Card purchase'],void:['授权撤销','Reversal'],refund:['信用卡退款','Card refund'],transfer:['境内转账','Domestic transfer']}]
}
const routeFilter={region:'',currency:'',payer:'',kind:'',query:''}
const businessRoute={region:['CN'],currency:'CNY',payer:'company',kind:'batch',page:3}
const cardRoute={region:['US'],currency:'USD',payer:'person',page:4}
const routeData=[
  {id:'01',region:['CN','US'],currency:'USD',payer:'company',kind:'wire',page:1,variant:0,
    title:['深圳至纽约 · 美元电汇','Shenzhen to New York · USD wire'],
    note:['追踪 10 万美元的指令、代理行账户和 Fedwire 结算。','Trace a $100,000 instruction, the correspondent account and Fedwire settlement.'],
    tags:'SWIFT 代理行 correspondent',sources:[0,1]},
  {...businessRoute,id:'02A',variant:0,title:['网银逐笔录入','Online banking · Manual entry'],
    note:['凭银行参考号核对第 20 笔付款。','Match the twentieth payment using its bank reference.'],tags:'企业网银 portal',sources:[8]},
  {...businessRoute,id:'02B',variant:1,title:['批量文件导入','Batch file upload'],
    note:['从文件报告追到第 20 行的单笔结果。','Find the individual result for row 20 in the file report.'],tags:'批量 上传 upload',sources:[3]},
  {...businessRoute,id:'02C',variant:2,title:['银企直联','Host-to-host banking'],
    note:['回执超时，按原指令号查证并核对流水。','Investigate a timeout using the original instruction ID and statement.'],tags:'H2H ERP 银企对接 直连',sources:[2]},
  {...cardRoute,id:'03A',kind:'card',variant:0,title:['刷卡消费与入账','Card purchase and posting'],
    note:['从授权到出账，跟踪四项余额。','Follow four balances from authorisation to statement close.'],tags:'信用卡 capture',sources:[4,5,6]},
  {...cardRoute,id:'03B',kind:'void',variant:1,title:['请款前撤销授权','Reversal before capture'],
    note:['查看待入账占用何时释放。','See how the pending hold is released.'],tags:'信用卡 取消 reversal',sources:[4,6]},
  {...cardRoute,id:'03C',kind:'refund',variant:2,title:['出账后全额退款','Refund after statement close'],
    note:['对照退款后的可用额度与历史账单。','Compare available credit after a refund with the issued statement.'],tags:'信用卡 退货 refund',sources:[5,7]},
  {id:'04A',region:['US'],currency:'USD',payer:'company',kind:'transfer',page:6,variant:0,
    title:['同行转账 · 行内划拨','Same-bank transfer'],note:['查看银行两笔存款负债的变化。','Compare the two deposit liabilities at one bank.'],tags:'ledger on-us 账簿 分录',sources:[9]},
  {id:'04B',region:['US'],currency:'USD',payer:'company',kind:'transfer',page:6,variant:1,
    title:['跨行转账 · 准备金结算','Interbank transfer'],note:['同步核对五个主体的分录。','Check entries across five sets of books.'],tags:'Fedwire reserves ledger 账簿 分录',sources:[1,9]}
].map(r=>({...r,checked:'2026-12-27',effective:null}))

const routeLabel=pair=>pair[en?1:0]
const fieldText=(key,value)=>routeLabel(routeFields[key][1][value])
function matchingRoutes(){
  const words=routeFilter.query.trim().toLowerCase().split(/\s+/)
  return routeData.filter(r=>{
    const fields=Object.keys(routeFields)
    if(!fields.every(k=>!routeFilter[k]||[r[k]].flat().includes(routeFilter[k])))return false
    const text=[r.id,r.title,r.note,r.tags,r.currency,r.region,
      fields.map(k=>[r[k]].flat().map(v=>routeFields[k][1][v])),
      r.sources.map(i=>routeSources[i][0])].flat(Infinity).join(' ').toLowerCase()
    return words.every(word=>text.includes(word))
  })
}
function launchRoute(id){
  const r=routeData.find(x=>x.id===id)
  if(r.page===3)Object.assign(batch,{channel:r.variant,result:0,stage:0,warning:false})
  if(r.page===4)Object.assign(card,{path:r.variant,index:0,amount:24000})
  if(r.page===6)Object.assign(lab,{cross:r.variant,amount:10000,book:2})
  go(r.page,0)
}
function filterRoutes(key,value){
  routeFilter[key]=value
  renderRouteRows()
}
function resetRoutes(){
  for(const key of Object.keys(routeFilter))routeFilter[key]=''
  renderCatalogue()
  $('#routequery').focus()
}
function renderRouteRows(){
  const rows=matchingRoutes()
  $('#routecount').textContent=t('匹配路径','Matches')+'　'+rows.length+' / '+routeData.length
  $('#routes').innerHTML=rows.length?rows.map(r=>{
    const geo=r.region.map(v=>fieldText('region',v)).join(' → ')
    const links=r.sources.map(i=>{
      const [name,url]=routeSources[i]
      const label=en&&i===8?'Bank of China · Accounts':en&&i===2?'Bank of China · Connectivity':name
      return '<a href="'+url+'" target="_blank" rel="noopener">'+label+' ↗</a>'
    }).join('　')
    return `<section class="routeentry"><i>${r.id}</i><div>
      <small>${geo}　/　${r.currency}　/　${fieldText('payer',r.payer)}</small>
      <h3>${routeLabel(r.title)}</h3><p>${routeLabel(r.note)}</p>
      <details><summary>${t('资料与日期','Sources and dates')}</summary>
      <p>${t('资料核验','Reviewed')} · ${r.checked}　${t('规则生效日','Rule effective date')} · ${r.effective||t('不适用（模拟路径）','N/A (simulation)')}</p>
      <p>${links}</p></details></div>
      <button class="enter" data-route="${r.id}" onclick="launchRoute('${r.id}')">${t('进入演示','Open demo')} →</button></section>`
  }).join(''):`<div class="noresults"><h3>${t('目录中暂无匹配案例','No examples match these filters')}</h3><p>${t('可减少一个条件，或清空后重新查找。','Remove a filter or clear all to start again.')}</p><button onclick="resetRoutes()">${t('清空筛选','Clear filters')} ↺</button></div>`
}
function renderCatalogue(){
  const selects=Object.entries(routeFields).map(([key,[name,opts]])=>
    `<label>${routeLabel(name)}<select id="by-${key}" onchange="filterRoutes('${key}',this.value)">
    <option value="">${t('全部','All')}</option>${Object.keys(opts).map(v=>'<option value="'+v+'" '+(routeFilter[key]===v?'selected':'')+'>'+fieldText(key,v)+'</option>').join('')}</select></label>`).join('')
  $('main').innerHTML=`<section class="catalog"><div class="plate"><div><small>MoneyAtlas　/　${t('图鉴索引','Atlas index')}</small>
  <h2>${t('支付路径目录','Payment routes')}</h2></div><div class="etch"></div></div>
  <p>${t('从 4 个教学案例中查找路径。地区表示案例涉及的地点，信用卡以美国为示例。目录不代表银行服务覆盖范围。','Explore four teaching cases. Regions refer to the examples, with the US assumed for cards. Listings do not imply service availability.')}</p>
  <div class="routefilters"><label>${t('中英文检索','Search both languages')}<input id="routequery" type="search" placeholder="${t('如 银企直联、SWIFT','Try H2H or SWIFT')}" oninput="filterRoutes('query',this.value)"></label>${selects}</div>
  <div class="row"><strong id="routecount" role="status"></strong><button id="clearRoutes" onclick="resetRoutes()">${t('重置筛选','Reset filters')} ↺</button></div>
  <div id="routes"></div></section>`
  $('#routequery').value=routeFilter.query
  renderRouteRows()
}
