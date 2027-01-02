// Shared by the offline reader and the static publisher.
function renderField(slug,english,root='',supplement=''){
 const pick=(a,b)=>english?b:a, at=english?1:0
 const a=handbook[slug], path=root+'#/'+pick('zh','en')+'/'
 const body=a.body.slice()
 if(a.code)body.push(
 ['从截止时间倒推','Work backwards from the deadline','把合同约定的收款人可用时间、当地时区、双方假期与银行渠道截单放进同一张表。假设银行要求当地 15:00 前提交，内部复核需 90 分钟，至少在 13:30 前备齐资料，还要另留补件时间。此处是倒排示例。向银行确认单笔、日累计和操作员限额，以及即时服务的参与行范围。','Record when funds must be usable, local time zones, holidays on both sides and bank cutoffs. A hypothetical 15:00 submission cutoff with 90 minutes of review means documents by 13:30, earlier for repairs. Confirm per-item, daily and user limits and reachable participants.'],
 ['什么时候可以销账？','When can you close the item?','分开记录企业审批、银行受理、银行间最终结算和收款人可用四个时点。若只看到扣款，向付款行索取参考号与状态，收款人核对贷记明细。误付须立即向银行申请拦截或追索，记录时点和答复。能否撤回取决于当前状态、系统规则和对手方配合。','Track approval, acceptance, interbank finality and usable credit separately. Obtain the reference and status from the sender bank and credit detail from the recipient. Request intervention immediately for errors. Record replies. Recovery depends on state, rules and counterparty cooperation.'],
 ['跨境和线下的边界','Cross-border and retail checks','确认本地账户能否接收境外款项、是否需换汇、交易用途与证明材料。门店另核实终端支持的卡组织或钱包、退款周期、拒付期限和净划款规则。系统开放时间不能直接推算商户到账日。','Confirm incoming eligibility, FX, purpose and evidence. Check accepted schemes, refund timing, dispute deadlines and payout terms with the acquirer. System hours do not determine merchant payout dates.'])
 const related=({coffee:['reconcile','controls'],connect:['payroll','automation'],'de-cn':['cn-de','eu','cn'],'cn-us':['us-cn','us','cn'],'us-cn':['cn-us','us','reconcile'],'cn-de':['de-cn','eu','trade'],cn:['cn-us','de-cn'],us:['us-cn','cn-us'],eu:['cn-de','de-cn'],forecast:['hedge','trade'],reconcile:['coffee','automation'],trade:['de-cn','hedge']})[slug]||['connect','reconcile','forecast'].filter(k=>k!==slug)
 return `<article class="fieldbook"><small>MONEYATLAS　/　${domains[a.domain][at]}</small>
 <h1>${a.title[at]}</h1><p class="standfirst">${a.lead[at]}</p>
 ${a.table?'<table class="case-summary"><thead><tr>'+a.table[0].map(c=>'<th scope="col">'+c[at]+'</th>').join('')+'</tr></thead><tbody>'+a.table.slice(1).map(row=>'<tr><th scope="row">'+row[0][at]+'</th>'+row.slice(1).map(c=>'<td>'+c[at]+'</td>').join('')+'</tr>').join('')+'</tbody></table>':''}
 ${body.map((r,i)=>`<section id="part-${i+1}"><h2>${r[at]}</h2><p>${r[at+2]}</p></section>`).join('')}
 ${supplement}<aside><h2>${pick('依据与适用范围','Sources and scope')}</h2>
 <p>${pick('案例、金额和控制流程为教学假设。下列链接支持相关机制，日期为公开资料查阅日。银行产品、法律和会计适用性仍需经办行及专业人员复核。','Illustrative cases, amounts and controls. Dates indicate public source consultation. Confirm product terms and obtain professional review for legal and accounting treatment.')}</p>
 ${a.refs.map(k=>{const r=bookSources[k];return `<div><a href="${r.url}" target="_blank" rel="noopener">${r.name}</a> · <time>${r.checked}</time></div>`}).join('')}</aside>
 <h2>${pick('相关问题','Related questions')}</h2>
 ${related.map(k=>`<a class="fieldlink" href="${root?'../'+k+'/':path+'field/'+k}">${handbook[k].title[at]}</a>`).join('')}
 <a class="fieldlink" href="${path}tools">${pick('打开路径比较和对账工具','Compare routes and reconcile')}</a>
 </article>`
}
let fieldSlug='coffee'
function fieldLink(k,label){
 return `<a class="fieldlink" href="${langPath('field/'+k)}">${label||choose(handbook[k].title)}</a>`
}
function homePaths(){
 return `<div class="pathways">${[
 ['coffee','看懂一笔钱','Follow the money','30 元咖啡，扫码与拍卡','One coffee, QR or tap'],
 ['connect','解决一件事','Solve a problem','银企直连超时，能否重付？','Can I retry a timed-out payment?'],
 ['cn','了解一个市场','Explore a market','从中国的支付系统开始','Start with China’s payment systems']
 ].map(([k,z,e,d,f],i)=>`<a href="${langPath('field/'+k)}"><span><strong>${t(z,e)}</strong>${t(d,f)}</span></a>`).join('')}</div>
 <div class="tasks">${[['de-cn','少到账','Short credit'],['us-cn','收美元','Collect USD'],['cn-de','付欧元','Pay EUR'],['trade','信用证','Credit letters'],['forecast','现金缺口','Cash gap'],['reconcile','对账','Reconcile']].map(([k,z,e])=>fieldLink(k,t(z,e))).join('')}<a href="${langPath('guide/20/1')}">${t('查看全部市场','All markets')}</a></div>`
}
function practiceIndex(){
 const paths=['read/2','guide/19/1','cards/1','business/1','read/5','wire/1','guide/20/1','read/9','systems/9','read/4','guide/25/1','library/1','read/10']
 return `<article class="fieldbook"><h1>${t('按业务场景阅读','Browse by task')}</h1>${domains.map((name,i)=>`<section><h2>${choose(name)}</h2>${Object.keys(handbook).filter(k=>handbook[k].domain===i).map(k=>fieldLink(k)).join('')}<a class="fieldlink" href="${langPath(paths[i])}">${t('图解与案例','Illustrated study')}</a></section>`).join('')}</article>`
}
function updates(){
 return `<article class="fieldbook"><h1>${t('更新与校核','Changes and review')}</h1><h2>2027-01-02</h2><p>${t('新增 36 篇双语实务分析、账户关系比较、报文索引、清算与费用试算。教学模型使用假设数据。','Added 36 case notes, account comparisons, message index, settlement and fee models. Illustrative figures only.')}</p><h2>2027-01-01</h2><p>${t('深化 24 篇双语案例与市场指南，补充银行记账、资金缺口、报文追踪和异常处理。公开来源逐项记录，存量条目待复查。','Expanded 24 bilingual cases and market guides covering bank ledgers, liquidity gaps, tracing and recovery. Public references are dated individually. Legacy records await review.')}</p>${Object.values(bookSources).map(s=>`<div>${s.checked} · <a href="${s.url}">${s.name}</a></div>`).join('')}<p><a href="https://github.com/xArsenn/MoneyAtlas/issues">${t('提交勘误，请勿包含账户信息','Report an error without account information')}</a></p></article>`
}
function treasuryTools(){
 return `<article class="fieldbook"><h1>${t('财务工具','Treasury tools')}</h1>
 ${deskIndex(en)}
 <div class="tasks"><a href="${langPath('ledger')}">${t('账簿实验室','Ledger lab')}</a><a href="${t('compare.html','compare-en.html')}">${t('汇款成本','Wire costs')}</a><a href="${langPath('guide/24/1')}">${t('计算练习','Calculators')}</a><a href="${langPath('routes')}">${t('路径目录','Routes')}</a></div>
 <h2>${t('比较跨境路径','Compare payment routes')}</h2><form id="routecheck" oninput="refreshTools()" onsubmit="event.preventDefault()">
 <label>${t('收付方向','Direction')}<select id="corridor">${['cn-us','us-cn','cn-de','de-cn'].map((k,i)=>`<option value="${k}">${['CN → US','US → CN','CN → DE','DE → CN'][i]}</option>`).join('')}</select></label>
 <label>${t('金额','Amount')}<input type="number" id="amount" min="0.01" step="0.01" value="100000"></label>
 <label>${t('币种','Currency')}<select id="ccy"><option>USD</option><option>EUR</option><option>CNY</option></select></label>
 <label>${t('时效','Timing')}<select id="deadline"><option>${t('普通','Standard')}</option><option>${t('当天','Same day')}</option></select></label></form>
 <output id="choices"></output>
 <h2>${t('结算单与银行入账核对','Payout reconciliation')}</h2><p>${t('同一币种、同一批次，所有金额填正数。仅在本页计算。','One currency and batch. Enter positive amounts. Local only.')}</p>
 <form id="recon" oninput="refreshTools()" onsubmit="event.preventDefault()">${[120000,5000,1000,2000,4000,1000,105000].map((v,i)=>`<label>${t(['销售','退款','拒付','费用','冻结','释放','实收'][i],['Sales','Refunds','Disputes','Fees','Holds','Releases','Received'][i])}<input type="number" required step=".01" min="0" max="100000000000" value="${v}"></label>`).join('')}</form>
 <output id="balance"></output><button class="cta" onclick="saveCheck()">${t('导出核对表','Export CSV')}</button>${fieldLink('reconcile')}</article>`
}
function refreshTools(){
 const k=$('#corridor').value,c=$('#ccy').value,v=$('#amount').valueAsNumber
 $('#choices').innerHTML=(!$('#amount').value||!$('#amount').checkValidity()?t('请输入有效金额','Enter a valid amount'):`<p>${c} ${v.toLocaleString()} · ${c==='CNY'?t('核实双方人民币账户及跨境人民币渠道，确认境外换汇报价。','Check RMB eligibility and offshore conversion.'):c===(k.includes('us')?'USD':'EUR')?t('比较直接电汇与合资格本地账户分段收付，分别问清两段费用和限额。','Compare a direct wire with eligible local collection plus onward remittance. Confirm both fees and limits.'):t('涉及第三币种，请先核对合同和两端换汇。','Third currency. Check contractual terms and both conversions.')} ${$('#deadline').selectedIndex?t('当天要求须逐行确认时区、截单与收款可用时间。','Confirm time zones, cutoffs and usable credit with each bank.'):t('核对假期、费用承担和查询渠道。','Check holidays, fee allocation and tracing.')}</p>`)+fieldLink(k)
 $('#balance').textContent=calculateCheck()?.join('　')||t('请检查金额','Check amounts')
}
function calculateCheck(){
 if(!$('#recon').checkValidity())return
 const [s,r,d,f,h,u,c]=Array.from($('#recon').elements,x=>Math.round(x.valueAsNumber*100))
 const net=s-r-d-f-h+u
 return [t('应结','Expected'),(net/100).toFixed(2),t('应结减实收','Less received'),((net-c)/100).toFixed(2)]
}
function saveCheck(){
 const out=calculateCheck()
 if(!out)return $('#recon').reportValidity()
 const rows=Array.from($('#recon').elements,i=>[i.parentNode.textContent,i.valueAsNumber]).concat([out.slice(0,2),out.slice(2)])
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob(['\ufeff'+rows.map(r=>r.join(',')).join('\r\n')],{type:'text/csv'}))
 a.download='reconciliation.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
