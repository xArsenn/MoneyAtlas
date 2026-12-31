// Fictional credit card. Integer USD cents. Each event is a snapshot.
const card = {limit: 200000, opening: 30000, amount: 24000, path: 0, index: 1}
const cardPaths = [
  ['open','hold','capture','post','close'],
  ['open','hold','void','release','close'],
  ['open','hold','capture','post','close','refund','credit']
]

function cardSnapshot(event) {
  const pending = ['hold','capture','void'].includes(event) ? card.amount : 0
  const billed = card.path !== 1 && ['close','refund','credit'].includes(event)
  const posted = card.opening + (['post','refund'].includes(event) || (event==='close' && billed) ? card.amount : 0)
  return [card.limit - posted - pending, pending, posted, card.opening + (billed ? card.amount : 0)]
}

function cardAction(key,value){
  if(key==='path'){card.path=value;card.index=1}
  if(key==='index')card.index=value
  if(key==='amount')card.amount=value
  const focus=document.activeElement.id
  draw()
  if(focus) (document.getElementById(focus) || document.querySelector('.cardstep.current')).focus({preventScroll:true})
}

function cardPage(){
  const usd=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n/100)
  const a=usd(card.amount)
  const events={
    open:[t('消费前','Before'),t('上期账单已生成','The last statement has closed'),t('信用额度为 2,000 美元。上期账单为 300 美元，此后还没有还款或新消费。','The card limit is $2,000. The last statement closed at $300. No payments or purchases have posted since.')],
    hold:[t('授权','Authorise'),t('额度先被占用','Credit is reserved'),t('商户通过收单机构和卡组织向发卡行申请授权。发卡行同意后预留 '+a+'，可用额度下降，本笔消费还没有记入欠款。','The merchant requests approval through its acquirer and the card network. The issuer reserves '+a+'. Available credit falls while the posted balance stays unchanged.')],
    capture:[t('请款','Capture'),t('商户确认交易','The merchant confirms the sale'),t('商户提交请款，交易进入后续清算流程。此处停在发卡行记账之前，授权占用暂时保留。','The merchant submits the charge for processing. This snapshot is taken before issuer posting, with the hold still in place.')],
    post:[t('入账','Post'),t('同一笔消费只占一次额度','One purchase uses credit once'),t('发卡行将 '+a+' 从待入账转入已入账余额，原授权占用同时解除。可用额度不再下降。此时上一期账单仍为 300 美元。','The issuer posts '+a+' and releases the matching hold. Available credit stays level. The previous statement still shows $300.')],
    void:[t('撤销','Reverse'),t('请款前取消消费','The sale is cancelled before capture'),t('商户发出授权撤销。这里模拟发卡行尚未解除占用的短暂阶段，尚无已入账消费可退。','The merchant requests an authorisation reversal. In this example the hold remains briefly while the issuer processes it. No purchase has posted.')],
    release:[t('释放','Release'),t('解除占用，额度恢复','The hold is released'),t('待入账金额归零，可用额度恢复。本例没有先记消费再记退款，流水中无需出现一笔退款贷记。','The pending amount disappears and available credit returns. No charge posted, so this example has no separate refund credit.')],
    close:[t('出账','Close'),t('账单记录结账日余额','The statement takes a snapshot'),t('新一期账单记录此刻的已入账余额。出账本身不会再扣一次额度。','The new statement records the posted balance at the close of this cycle. Closing the statement does not consume more credit.')],
    refund:[t('发起退款','Request'),t('商户确认退货','The merchant accepts the return'),t('商户为原交易发起全额退款。发卡行尚未将退款记入账户，本例的四项数字都没有变化。','The merchant initiates a full refund. The issuer has not posted the credit yet, so all four values stay the same.')],
    credit:[t('退款入账','Credit'),t('余额减少，旧账单仍可查','A credit posts after closing'),t('发卡行记入 '+a+' 的退款，已入账余额下降，可用额度恢复。刚刚生成的历史账单仍保留原金额。最低还款额和到期应付金额请查发卡行的最新通知。','The issuer posts a '+a+' refund. The current balance falls and available credit returns. The issued statement retains its original figure. Check the issuer’s current notice for any payment due.')]
  }
  const path=cardPaths[card.path], event=path[card.index], item=events[event]
  const values=cardSnapshot(event), prev=cardSnapshot(path[Math.max(0,card.index-1)])
  const labels=[t('可用额度','Available credit'),t('待入账占用','Pending hold'),t('已入账余额','Current balance'),t('最近一期账单','Last statement')]
  const choices=(key,list,selected)=>list.map(([n,title])=>
    `<button type="button" id="choice-${key}-${n}" aria-pressed="${selected===n}" onclick="cardAction('${key}',${n})">${title}</button>`).join('')
  const stepButton=(i,label,id,cls)=>`<button id="${id}" class="${cls}" onclick="cardAction('index',${i})">${label}</button>`
  const end=card.index===path.length-1
  const tracks=path.map((k,i)=>stepButton(i,'<i>0'+(i+1)+'</i>'+events[k][0],'ev-'+i,'cardstep'+(i===card.index?' current':''))).join('')
  const metrics=values.map((v,i)=>{
    const change=v-prev[i]
    return `<div><span>${labels[i]}</span><b>${usd(v)}</b><small>${change===0?t('未变','Same'):(change>0?'+':'−')+usd(Math.abs(change))}</small></div>`
  }).join('')
  const rows=path.slice(0,card.index+1).map(k=>'<tr><th scope="row">'+events[k][0]+'</th>'+cardSnapshot(k).map(v=>'<td>'+usd(v)+'</td>').join('')+'</tr>').join('')
  return `<section class="cardlab">
    <small>03　/　${t('个人支付 · 信用卡','Personal payments · Credit card')}</small>
    <h2>${t('额度已经少了，账单为什么没变？','Why did my credit fall before my bill changed?')}</h2>
    <div class="cardsettings">
      <div><small>${t('交易路径','Scenario')}</small><div class="choices">${choices('path',[[0,t('正常入账','Purchase')],[1,t('授权撤销','Reversal')],[2,t('出账后退款','Refund after close')]],card.path)}</div></div>
      <div><small>${t('消费金额 · 美元','Purchase · USD')}</small><div class="choices">${choices('amount',[8000,24000,120000].map(n=>[n,usd(n)]),card.amount)}</div></div>
    </div>
    <div class="cardtrack">${tracks}</div>
    <section class="cardbook" aria-live="polite">
      <div class="cardnote"><small>0${card.index+1} / 0${path.length}　·　${item[0]}</small>
      <h3>${item[1]}</h3><p>${item[2]}</p></div>
      <div class="cardnumbers">${metrics}</div>
    </section>
    <div class="row cardmoves">
      ${card.index?stepButton(card.index-1,'← '+t('上一步','Back'),'card-prev',''):'<span></span>'}
      <span>${t('信用额度','Credit limit')}　$2,000</span>
      ${stepButton(end?0:card.index+1,(end?t('回到第一步','First step'):t('下一步','Next'))+' →','card-next','cta')}
    </div>
    <details id="cardhistory"><summary>${t('逐步核对四项余额','Compare balances through this step')}</summary>
    <p>${t('本例可用额度 = 信用额度 − 已入账余额 − 待入账占用。账单金额已反映在相应交易中，不再另减。','In this model, available credit equals the limit less the current balance and pending holds. Do not subtract the statement again.')}</p>
    <div class="cardtable" tabindex="0"><table><thead><tr><th>${t('步骤','Step')}</th>${labels.map(l=>'<th>'+l+'</th>').join('')}</tr></thead><tbody>${rows}</tbody></table></div></details>
    <details id="cardlimits"><summary>${t('模型假设与资料来源','Assumptions and sources')}</summary>
    <p>${t('虚构美元信用卡，期初已入账 300 美元，无其他交易、还款、费用或利息。假设请款额等于授权额，退款入账即恢复额度。实际额度更新时间、交易展示和还款规则依发卡行而定。发卡行记账和商户收到结算款可以发生在不同时间。','Fictional USD card with $300 outstanding and no other activity, fees or interest. Capture equals authorisation. Credit returns on refund posting. Issuer timing, display and payment rules vary. Merchant settlement can occur at a different time from issuer posting.')}</p>
    <p>Capital One · <a href="https://www.capitalone.com/help-center/credit-cards/card-pending-transactions/" target="_blank" rel="noopener">${t('待入账交易','Pending transactions')}</a> · <a href="https://www.capitalone.com/learn-grow/money-management/statement-balance-vs-current-balance/" target="_blank" rel="noopener">${t('账单和当前余额','Statement versus current balance')}</a></p>
    <p>Stripe · <a href="https://docs.stripe.com/payments/place-a-hold-on-a-payment-method" target="_blank" rel="noopener">${t('授权与请款','Authorisation and capture')}</a> · <a href="https://docs.stripe.com/refunds" target="_blank" rel="noopener">${t('退款与撤销','Refunds and reversals')}</a></p></details>
    <p class="cardfine">${t('教学模拟 · 无真实交易 · 变化值与上一步对比','Illustration only · No live transactions · Changes refer to the previous step')}</p>
  </section>`
}
