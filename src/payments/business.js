// Fictional exercise. Amounts are CNY cents. No external account access.
const batch = {channel: 2, result: 0, stage: 0, warning: false}
const suppliers = Array.from({length:20}, (_,i)=>({
  id:'P-'+String(i+1).padStart(3,'0'),
  cents: i===19 ? 1280000 : (i+1)*100000
}))
const amount = cents => (cents/100).toLocaleString('en-US',{minimumFractionDigits:2})
const sum = rows => rows.reduce((total,row)=>total+row.cents,0)

function investigate(action, value){
  if(action==='channel') batch.channel=value
  if(action==='result') {batch.result=value;batch.stage=0}
  if(action==='advance') batch.stage=Math.min(2,batch.stage+1)
  if(action==='reset') batch.stage=0
  batch.warning=action==='resend'
  draw()
  if(action==='advance'||action==='reset'||action==='resend'){
    const note=document.querySelector('.decision')
    note.focus({preventScroll:true})
    note.scrollIntoView({block:'nearest'})
  }
}

function businessPage(){
  const {channel,result,stage,warning}=batch
  const names=[t('网银录入','Online entry'),t('文件导入','File upload'),t('银企直联','Host-to-host')]
  const evidence=[
    t('经办人在网银调出 P-020，按原交易参考号核对付款详情。','Open P-020 in online banking and match the original transaction reference.'),
    t('在上传报告中找到 B-017 第 20 行，再查该行的银行处理结果。文件通过校验只说明格式等检查通过。','Locate row 20 of B-017 in the upload report. Check its individual bank status. File validation alone only confirms file checks.'),
    t('从财务系统按原指令号 P-020 查银行结果，核对银行参考号。保留超时记录，不新建付款指令。','Query the bank using original instruction P-020. Match its bank reference and retain the timeout log without creating a new order.')
  ]
  const sources=[t('网银交易详情','Portal record'),t('文件明细行','File detail'),t('原单查询响应','Status response')]
  const outcomes=[t('已执行','Executed'),t('明确拒绝','Rejected'),t('处理中','Pending')]
  const results=[
    t('银行确认执行。下一步核对付款账户流水，确认这笔扣款对应原单。','The bank confirms execution. Match the debit to the original order on the payer’s statement.'),
    t('银行明确拒绝原单，并确认不会再执行。接下来检查流水及退回原因。','The bank confirms final rejection with no further execution. Check the statement and reason.'),
    t('银行仍在处理。即使暂时没有扣款，也不能判定原单失败。','The bank is processing the order. A missing debit cannot establish failure.')
  ]
  const verdict=[
    t('保留原单，禁止重付。将银行参考号与付款流水关联。收款人是否到账需要另行核实。','Keep the original. Do not pay again. Link the debit to its bank reference. Confirm beneficiary credit separately.'),
    t('转入更正复核。核实收款资料与失败原因，确认没有在途指令。仍需付款时，关联原单并重新审批。','Route to review. Verify the beneficiary details and reason, and rule out outstanding instructions. If still payable, link the replacement to the original and obtain fresh approval.'),
    t('保持待核实。记录跟进人和下次查询时间，超出约定时限后请银行追查。暂停重付。','Keep on hold. Assign an owner and a follow-up time. Ask the bank to trace the item after the agreed window. Do not resubmit.')
  ]
  const resolved=stage===2&&result!==2
  const paid=resolved&&result===0
  const last=suppliers[19]
  const confirmed=sum(suppliers.slice(0,19))+(paid?last.cents:0)
  const status=resolved?outcomes[result]:t('待核实','Unresolved')
  const picker=(items,action,selected)=>items.map((name,i)=>
    '<button aria-pressed="'+(i===selected)+'" onclick="investigate(\''+action+'\','+i+')">'+name+'</button>').join('')
  const rows=suppliers.map((row,i)=>'<tr><td>'+row.id+'</td><td>'+ (i===19?status:outcomes[0])+'</td><td>'+amount(row.cents)+'</td></tr>').join('')
  const duties=[
    [t('发起','Initiation'),t('经办逐笔录入','Operator keys each order'),t('经办上传核准文件','Operator uploads checked file'),t('财务系统发送核准指令','System sends approved orders')],
    [t('授权','Approval'),t('复核人逐笔核对','Reviewer checks each item'),t('复核人核对笔数、总额和明细','Reviewer verifies count, sum and rows'),t('按签约规则核验签名及授权','Check signing and agreed mandate')],
    [t('受理','Acceptance'),t('银行返回单笔回执','Bank gives order receipt'),t('银行返回文件与行级结果','Bank reports file and item results'),t('银行返回受理信息或待查询状态','Bank responds or status needs query')],
    [t('扣款','Debit'),...names.map(()=>t('银行执行，查付款流水','Bank posts debit. Check statement.'))],
    [t('对账','Matching'),t('财务核对网银参考号','Finance matches portal reference'),t('财务核对批次、行号与流水','Finance matches batch, row and debit'),t('系统匹配原单，财务查异常','System matches IDs. Finance reviews exceptions.')]
  ]
  const act=(label,action,cls='')=>btn(label,"investigate('"+action+"')",cls)
  return `<section class="batch">
    <div class="plate"><div><small>02　/　${t('供应商付款练习','Supplier payment exercise')}</small>
    <h2>${t('第 20 笔，要再付一次吗？','Should you pay the last supplier again?')}</h2></div><div class="etch"></div></div>
    <article class="story"><p>${t('先暂停重付。20 笔合计 202,800 元，已核对的 19 笔扣款共 190,000 元。差额 12,800 元正好等于最后一笔。若银行已执行、只有回执丢失，重发会让总扣款变成 215,600 元。','Hold the retry. The approved total is ¥202,800. The 19 confirmed debits total ¥190,000. The difference of ¥12,800 matches the last order. If only its reply was lost, sending it again could bring debits to ¥215,600.')}</p>
    <h3>${t('按原单号查询后，三种结果怎样处理？','What does the original order status tell us?')}</h3>
    ${outcomes.map((name,i)=>`<p><strong>${name}　</strong>${verdict[i]}</p>`).join('')}</article>
    <small>${t('可选练习 · 模拟一次查证','Optional exercise · Trace an order')}</small>
    <div class="totals">
    <div>B-017 · ${t('应付总额','Batch total')}<b>¥${amount(sum(suppliers))}</b></div>
    <div>${t('已核扣款','Matched debits')} · ${paid?20:19}/20<b>¥${amount(confirmed)}</b></div>
    <div>P-020 · ${status}<b>¥${amount(last.cents)}</b></div></div>
    <div class="desk"><div>
    <small>${t('提交渠道','Submission channel')}</small><div class="choices">${picker(names,'channel',channel)}</div>
    <p>${evidence[channel]}</p>
    <small>${t('模拟银行结果','Simulated bank outcome')}</small>
    <div class="choices">${picker(outcomes,'result',result)}</div>
    </div>
    <div class="decision" tabindex="-1" aria-live="polite">
    <small>P-020　/　${sources[channel]}</small>
    <h3>${stage?outcomes[result]:t('未取得单笔回执','Receipt missing')}</h3>
    ${stage?'<b>REF-7020 · CNY 12,800.00</b>':''}
    ${stage===2?'<p>'+t('付款流水','Statement')+' · '+(paid?'REF-7020　−12,800.00':t('未见匹配扣款','No matching debit'))+'</p>':''}
    <p>${stage===0?t('选择下一步。所有操作均使用虚构数据。','Choose your next action. All records are fictional.'):stage===1?results[result]:verdict[result]}</p>
    ${warning?'<p class="alert">'+t('已拦截。回执缺失时原付款仍可能执行，再次提交可能多付 12,800 元。','Blocked. The first payment could still execute. A second order risks an extra CNY 12,800.')+'</p>':''}
    <div class="actions">${stage<2?act(stage?t('核对付款流水','Match statement'):t('查询原单','Check order'),'advance','cta'):act(t('重新演练','Start over'),'reset','cta')}
    ${stage===0?act(t('直接重付','Resubmit now'),'resend','retry'):''}</div></div></div>
    <details id="items"><summary>${t('查看 20 笔付款明细','Show all 20 payments')}</summary>
    <table><thead><tr><th>ID</th><th>${t('核对状态','Review status')}</th><th>CNY</th></tr></thead><tbody>${rows}</tbody></table></details>
    <details id="matrix"><summary>${t('三种渠道的责任与凭证对照','Compare roles and evidence')}</summary>
    <table><thead><tr><th>${t('环节','Step')}</th>${names.map(n=>'<th>'+n+'</th>').join('')}</tr></thead>
    <tbody>${duties.map(row=>'<tr>'+row.map(cell=>'<td>'+cell+'</td>').join('')+'</tr>').join('')}</tbody></table></details>
    <details id="systems"><summary>${t('云联、SaaS 与多银行系统有什么区别？','Where do cloud, SaaS and treasury systems fit?')}</summary>
    <p>${t('银企云联侧重连接服务部署在哪里、谁运维。SaaS 支付关注业务软件如何发起指令。多银行财资系统把不同银行的账户和回执集中管理。三者可以同时使用。','Cloud connectivity concerns hosting and operations. Embedded SaaS payments concern where instructions originate. A multi-bank treasury system brings accounts and reports together. All three can coexist.')}</p>
    <p>${t('示例路径：经办人 → 企业审批 → 财资系统 → 签名与授权 → 银行执行 → 流水回传 → 财务核对。逐项确认谁能改收款人、谁保管签名凭据、银行是否另行复核。','Example path: operator → approval → treasury system → signing and authorisation → bank execution → statement → reconciliation. Check who may change beneficiaries, who controls signing credentials and whether the bank requires separate approval.')}</p></details>
    <p class="refs">${t('教学模拟，未连接银行。状态含义与权限以具体协议为准。资料','Simulation only. Status meanings and controls depend on the agreement. Sources')} ·
    <a href="https://www.bankofchina.com/ebanking/bocnet_cb/202611/t20261130_25708439.html" target="_blank" rel="noopener">${t('中国银行 · 银企对接','Bank of China · Connectivity')}</a> ·
    <a href="https://www.hsbcnet.com/-/media/hsbcnet/client-transition/hsbcnet-file-upload-guide.pdf#page=5" target="_blank" rel="noopener">HSBCnet ↗</a></p>
  </section>`
}
