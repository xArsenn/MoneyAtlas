// Chapters 23–26 use language-neutral identifiers and local, illustrative cases.
guideChapters.push(
 ['全球资金流动','Global flows','同一笔美元交易，在两国的账上如何对应？','How does one transaction appear in two economies?'],
 ['金融数学实验室','Financial maths','改变一个条件，看看结果和计算过程。','Change an assumption and follow the calculation.'],
 ['金融风险与安全','Financial risk','如果你是当班的资金主管，先做哪一步？','You are on treasury duty. What do you check first?'],
 ['全球金融知识图谱','Financial network','选择一个节点，沿着关系追踪一笔钱。','Select a node and follow its connections.']
)
Object.assign(guideRefs,{
 imf:['IMF · BPM6 §2','https://www.imf.org/external/pubs/ft/bop/2007/pdf/chap2.pdf'],
 imffa:['IMF · BPM6 §8','https://www.elibrary.imf.org/abstract/book/9781589068124/ch08.xml'],
 dollar:['BIS · USD','https://www.bis.org/publications/cgfs-paper-65-us-dollar-funding-international-perspective'],
 offshore:['BIS · Banking','https://www.bis.org/publications/what-constitutes-international-banking'],
 cip:['BIS · CIP','https://www.bis.org/publications/cip-fx-swaps-cross-currency-swaps-and-factors-move-basis'],
 loans:['Bank of England','https://www.bankofengland.co.uk/quarterly-bulletin/2014/q1/money-creation-in-the-modern-economy'],
 intra:['BCBS · Liquidity','https://www.bis.org/media-releases/20130411-framework-monitoring-tools-intraday-liquidity-management-issued-basel-committee'],
 run:['Federal Reserve · SVB','https://www.federalreserve.gov/publications/2023-April-SVB-Key-Takeaways.htm'],
 pvp:['BIS · PvP','https://www.bis.org/publications/qr-202212/fx-settlement-risk-unsettled-issue'],
 bec:['FBI · BEC','https://www.fbi.gov/how-we-can-help-you/common-frauds-and-scams/business-email-compromise'],
 recall:['IC3','https://www.ic3.gov/PSA/2024/PSA240911'],
 control:['GAO','https://www.gao.gov/assets/a76457.html'],
 pool:['J.P. Morgan','https://www.jpmorgan.com/payments/client-resource-center/cash-concentration-service-enhancements/international'],
 fx:['ECB','https://www.ecb.europa.eu/ecb-and-you/explainers/tell-me-more/html/role_of_exchange_rates.en.html']
})
const studyTabs=(n,items,i)=>'<div class="g-picks ma-tabs">'+items.map((item,j)=>guideLink(n,j,guideT(item.name),j===i?'chosen':'')).join('')+'</div>'
const maFmt=(v,d=0)=>Number(v).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d})
const maNext=(path,cn,eng)=>'<a href="'+langPath(path)+'">'+t(cn,eng)+' →</a>'
const flowCases=[
 {name:['国际收支','Balance of payments'],heading:['出口商收到美元，为什么也算对外投资？','Why does an export create a foreign asset?'],
 desc:['甲国公司向美国客户出口货物。客户用本国存款支付，出口商把美元留在美国银行。','A firm in economy A exports goods to a US customer, who pays from a domestic account. The exporter leaves the dollars at a US bank.'],
 left:['甲国出口商','Exporter in A'],right:['美国进口商','US importer'],out:['交付货物','Goods delivered'],back:['支付美元','USD payment'],
 books:[[[1,1,0],['出口收入增加，对美国银行的存款债权也增加。','Exports rise, as does the claim on the US bank.']], [[-1,0,1],['进口记为负值。美国银行对非居民的存款负债增加。','Imports enter with a minus sign. The US bank owes more to a non-resident.']]],
 lesson:['出口发生时，即使货款没有汇回甲国，也要记录货物交易以及相应的对外债权。','The goods transaction and foreign claim are recorded even if the proceeds stay abroad.'],refs:['imf','imffa']},
 {name:['资本流动','Capital flows'],heading:['用境外存款认购新债，净流量是多少？','Does buying a new bond change net flows?'],
 desc:['甲国投资者用原有美国银行存款，按面值认购美国企业新发行的美元债券。假设无关联持股。','An investor in A uses an existing US deposit to subscribe at par to a new dollar bond from an unrelated US company.'],
 left:['甲国投资者','Investor in A'],right:['美国发行人','US issuer'],out:['支付认购款','Subscription'],back:['交付债券','Bond issued'],
 books:[[[0,0,0],['持有的境外债券增加，境外存款等额减少。对外资产净获得为零。','Foreign bonds rise and foreign deposits fall by the same amount. Net acquisition of assets is zero.']],[[0,0,0],['对外债券负债增加，银行对非居民的存款负债等额减少。','External bond liabilities rise while deposit liabilities to non-residents fall equally.']]],
 lesson:['日常所说的资本流动常记录在金融账户。本例有两笔相反的金融交易，净额为零。','This capital flow belongs in the financial account. Two offsetting transactions leave a zero net balance.'],refs:['imffa']},
 {name:['美元循环','Dollar recycling'],heading:['出口收入再买美债，美元去了哪里？','Where do export dollars go after reinvestment?'],
 desc:['甲国出口商先收取货款，再用全部美元存款购买美国财政部新发国债。这里合并展示两步完成后的净额。','An exporter in A receives dollars, then spends the full deposit on newly issued US Treasuries. The accounts below combine both steps.'],
 left:['甲国出口商','Exporter in A'],right:['美国市场','United States'],out:['出口后认购国债','Export, then invest'],back:['收到美元后换成债券','USD, then a bond'],
 books:[[[1,1,0],['出口形成经常账户收入。存款先增后减，最后持有的是美国国债。','The export generates current account income. The deposit rises and falls, leaving a Treasury security.']], [[-1,0,1],['进口形成经常账户支出。对非居民的新增负债最终表现为国债。','The import is a current account debit. The final additional external liability is a Treasury security.']]],
 lesson:['买债改变了债权的形式。这里假设直接认购新债，二级市场交易的对手方可能不同。','Reinvestment changes the form of the claim. A secondary-market purchase could involve a different counterparty.'],refs:['imffa','dollar']},
 {name:['离岸金融','Offshore finance'],heading:['一笔美元贷款，借贷双方能否都在美国以外？','Can both sides of a dollar loan be outside the US?'],
 desc:['一家英国银行向新加坡企业发放美元贷款，并把贷款记入该企业在本行的美元存款账户。尚未提款或换汇。','A UK bank lends dollars to a Singapore firm and credits the firm’s dollar account at that bank. The funds have not been moved or exchanged.'],
 left:['英国银行','UK bank'],right:['新加坡企业','Singapore firm'],out:['贷记美元存款','Deposit credited'],back:['形成偿还义务','Loan obligation'],
 books:[[[0,1,1],['对境外企业的贷款资产和对该企业的存款负债同步增加。','A loan to a non-resident and a deposit owed to that firm increase together.']],[[0,1,1],['企业取得境外存款资产，同时承担等额的对外贷款负债。','The firm gains a foreign deposit and a matching external loan liability.']]],
 lesson:['币种和居民身份是两个维度。这里的离岸美元存款是英国银行的负债。','Currency and residence are distinct. The offshore dollar deposit is a liability of the UK bank.'],refs:['offshore','imffa']}
]
let flowSide=0,flowSize=100000
function flowBalance(i,s,n){
 const [ca,assets,debts]=flowCases[i].books[s][0].map(k=>k*n)
 return [ca,assets,debts,assets-debts,ca-assets+debts]
}
function maSwitch(items,active,fn){
 return '<div class="ma-switch">'+items.map((label,k)=>`<button type="button" aria-pressed="${k===active}" onclick="${fn}(${k})">${label}</button>`).join('')+'</div>'
}
const transferArt=(left,right,up,down)=>`<div class="ma-exchange"><strong>${left}</strong><div><span>${up}</span><i class="ma-wire"></i><i class="ma-wire back"></i><span>${down}</span></div><strong>${right}</strong></div>`
function flowDetail(i){
 const c=flowCases[i],b=flowBalance(i,flowSide,flowSize)
 const labels=[['经常账户 CA','Current account CA'],['对外资产净获得 A','Net acquisition of assets A'],['对外负债净发生 L','Net incurrence of liabilities L'],['金融账户 FA = A − L','Financial account FA = A − L'],['核对差额 CA − FA','Difference CA − FA']]
 return `<div class="ma-dark"><small>USD　/　${t('按经济体记账','By economy')}</small>
 ${maSwitch(i===3?[t('英国','United Kingdom'),t('新加坡','Singapore')]:[t('甲国','Economy A'),t('美国','United States')],flowSide,'chooseEconomy')}
 ${b.map((n,k)=>`<div class="ma-line"><span>${guideT(labels[k])}</span><b>${n>0?'+':''}${maFmt(n)}</b></div>`).join('')}
 <p>${guideT(c.books[flowSide][1])}</p></div>`
}
function chooseEconomy(s){flowSide=s;$('#flow-book').innerHTML=flowDetail(guideItem);$('#flow-book button[aria-pressed=true]').focus({preventScroll:true})}
function chooseFlowSize(j){flowSize=[10000,100000,1000000][j];renderGuide();$('#flow-size button[aria-pressed=true]').focus({preventScroll:true})}
function flowView(i){
 const c=flowCases[i]
 return studyTabs(23,flowCases,i)+`<div class="ma-split"><section><small>${t('示例金额','Example amount')}　/　USD ${maFmt(flowSize)}</small><h2>${guideT(c.heading)}</h2><p>${guideT(c.desc)}</p>
 ${transferArt(...[c.left,c.right,c.out,c.back].map(guideT))}
 <div id="flow-size">${maSwitch(['$10,000','$100,000','$1,000,000'],[10000,100000,1000000].indexOf(flowSize),'chooseFlowSize')}</div>
 <div class="g-prompt">${guideT(c.lesson)}</div></section><section id="flow-book" aria-live="polite">${flowDetail(i)}</section></div>
 <p class="g-caption">${t('按 IMF 国际收支第六版的符号展示单笔交易的增量。假设资本账户、净误差与遗漏均为零，无费用、利息及估值变动。连线表示交易关系。','Incremental entries follow IMF BPM6 signs. The capital account and net errors and omissions are zero. Fees, interest and valuation changes are excluded. Lines depict transaction relationships.')}</p>
 <div class="g-more">${evidence(...c.refs)}${maNext('guide/26/1','在图谱中查看机构关系','Explore the network')}</div>`
}
