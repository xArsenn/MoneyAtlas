const riskCases=[
 {name:['银行挤兑','Bank run'],title:['客户集中提现，银行有多少即时缺口？','How much cash is missing during a run?'],
 desc:['未来一小时需兑付 1,200 万元，手头现金 500 万元，已确认可以及时提取的融资 300 万元。另有明日才到账的证券出售款 600 万元。','Withdrawals of CNY 12m fall due within an hour. The bank has 5m cash, 3m of confirmed funding available in time and 6m of sale proceeds due tomorrow.'],
 options:[['无缺口，资金共 1,400 万元','None, resources total 14m'],['缺口 400 万元','A 4m gap'],['缺口 700 万元','A 7m gap']],correct:1,
 reason:['1,200 − 500 − 300 = 400 万元。明天的资金赶不上今天的兑付。流动性缺口本身无法判断银行是否资不抵债。','12 − 5 − 3 = 4m. Tomorrow’s proceeds cannot meet today’s deadline. A liquidity gap alone does not establish insolvency.'],
 action:['核实可动用抵押品、融资时点和提款速度，并按应急融资计划升级处理。','Verify available collateral, funding times and withdrawal speed. Escalate under the contingency funding plan.'],refs:['run','intra'],path:'guide/24/4'},
 {name:['清算与结算','Settlement risk'],title:['美元已付，欧元还没收到，风险多大？','The dollar leg is final. What is still at risk?'],
 desc:['外汇交易约定支付 USD 110,000、收取 EUR 100,000。美元已不可撤回地支付，对手方此时违约。两条支付腿独立结算。','An FX trade exchanges USD 110,000 for EUR 100,000. The dollar leg is irrevocably paid when the counterparty defaults. The two legs settle independently.'],
 options:[['只有汇率变动损失','Only the change in FX rates'],['清算结束即没有风险','No exposure after clearing'],['已付本金可能损失','The full principal paid may be lost']],correct:2,
 reason:['在另一币种最终交付前，已付本金可能面临损失。清算核定应付金额，与两条腿都完成最终结算是不同的环节。','Until the other currency settles, the principal already paid is exposed. Clearing the obligation does not make both transfers final.'],
 action:['核对两腿的最终状态。对适用交易评估同步交收（PvP），使一种货币的最终交付以另一种货币的最终交付为条件。','Confirm finality on both legs. For eligible trades, consider payment versus payment (PvP), where final transfer of either currency is conditional on the other.'],refs:['pvp'],path:'guide/26/13'},
 {name:['支付欺诈','Payment fraud'],title:['供应商临时改收款账户，今天还要付吗？','A supplier changes accounts at the deadline. What now?'],
 desc:['有人在原邮件往来中要求更换收款账户，附件带有公司印章，并提供了新的联系电话。','A reply in an existing email thread requests new bank details. The attachment bears a company seal and lists a new phone number.'],
 options:[['暂停变更，通过原有可信渠道回拨','Pause and call a previously verified number'],['按新邮件里的电话确认','Call the number in the new email'],['先付一笔小额测试款','Send a small test payment first']],correct:0,
 reason:['邮件线程、印章和新号码可能来自同一来源。小额到账只能说明账户可收款，无法证明收款人身份。','The thread, seal and new number may share one compromised source. A test credit establishes reachability, not ownership.'],
 action:['用既有合同或已验证名录独立联系对方，留存核验记录，交由另一人复核账户变更。','Use trusted records to contact the supplier independently. Document verification and obtain separate review of the change.'],refs:['bec','control'],path:'guide/21/1'},
 {name:['资金安全','Funds protection'],title:['刚发现款项可能打错，第一步做什么？','A transfer may have gone astray. What comes first?'],
 desc:['财务人员刚确认收款信息异常。银行端显示付款已发出，尚不清楚收款人是否已入账。','Treasury has identified a suspicious beneficiary change. The bank shows the payment as sent. Recipient credit is unknown.'],
 options:[['等对方回复后再处理','Wait for an email reply'],['立即联系汇出行并启动内部应急流程','Contact the bank immediately and trigger incident response'],['另付一笔保证交期','Pay again to meet the deadline']],correct:1,
 reason:['尽快通过银行官方渠道请求追踪，了解能否止付、召回或联系收款行。能否追回取决于实际状态与适用流程。','Ask the bank through official channels to trace the transfer and explore a stop, recall or contact with the receiving bank. Recovery depends on timing and procedures.'],
 action:['保存原始往来、付款编号和审批记录，暂停关联可疑指令，并按所在地要求报告。勿把召回申请当作退款到账。','Preserve messages, payment references and approvals. Hold related suspect orders and follow local reporting requirements. A recall request does not confirm recovery.'],refs:['recall','bec'],path:'wire/4'},
 {name:['内部控制','Internal controls'],title:['同一人能改账户、付款和对账，怎么调整？','One employee can change, pay and reconcile. What should change?'],
 desc:['公司刚上线批量付款。经办人可以维护供应商信息、放行付款并核销银行流水。','A new batch process lets the same employee maintain beneficiaries, release payments and reconcile the statement.'],
 options:[['只提高付款限额','Only raise the release limit'],['仍由经办人自行复核','Let the preparer self-review'],['拆分维护、放行和对账职责','Separate maintenance, release and reconciliation']],correct:2,
 reason:['独立复核能发现未经授权的变更，独立对账能发现实际扣款与审批记录的差异。','Independent review can detect unauthorised changes. Separate reconciliation can reveal differences between approved orders and debits.'],
 action:['分别指定责任人，保留变更与审批日志。小团队无法完全分岗时，安排独立事后复核并记录例外。','Assign roles and retain change and approval logs. Where staffing is limited, arrange independent follow-up review and log exceptions.'],refs:['control'],path:'business/2'}
]
const riskAnswers=riskCases.map(()=>null)
function answerRisk(j){
 riskAnswers[guideItem]=j
 renderGuide()
 const target=j===null?$('.ma-decide button') : $('#risk-feedback')
 target.focus({preventScroll:true})
 target.scrollIntoView({block:'nearest'})
}
function riskView(i){
 const c=riskCases[i],a=riskAnswers[i],complete=riskAnswers.filter(v=>v!==null).length
 return studyTabs(25,riskCases,i)+`<div class="ma-split"><section><small>${t('情境演练','Practice')}　/　${complete} · 5</small><h2>${guideT(c.title)}</h2>
 <p>${guideT(c.desc)}</p><div class="ma-decide">${c.options.map((option,k)=>`<button aria-pressed="${a===k}" onclick="answerRisk(${k})"><b>${'ABC'[k]}</b>${guideT(option)}</button>`).join('')}</div></section>
 <section class="ma-dark" id="risk-feedback" tabindex="-1" aria-live="polite">${a===null?
 `<small>${t('待判断','Your call')}</small><div class="ma-dial">0${i+1}</div><p>${t('选一项处理方式，查看可能的后果与下一步措施。','Choose an action to reveal the exposure and the next check.')}</p>`:
 `<small>${t('复盘','Review')} · ${'ABC'[c.correct]}</small><h3>${a===c.correct?t('判断正确','Correct'):t('再看一个关键条件','Check this condition')}</h3>
 <p>${guideT(c.reason)}</p><strong>${guideT(c.options[c.correct])}</strong><p>${guideT(c.action)}</p>
 <div class="ma-actions"><button onclick="answerRisk(null)">↺ ${t('再试一次','Retry')}</button>${guideLink(25,(i+1)%5,t('下一情境','Next case')+' →')}</div>`}</section></div>
 <div class="g-more">${evidence(...c.refs)}${maNext(c.path,'查看相关案例','See related case')}</div>`
}
