// Each outstanding claim is counted once, from debtor to creditor.
const clearing={flows:[100,80,60],answer:0}
function netPositions(flows){
  const rows=flows.map((due,i)=>{
    const incoming=flows[(i+2)%3]
    return {due,incoming,net:incoming-due}
  })
  return {rows,gross:flows.reduce((a,b)=>a+b,0),
    payable:rows.reduce((sum,r)=>sum+Math.max(0,-r.net),0)}
}
function updateClearing(){
  const {rows,gross,payable}=netPositions(clearing.flows)
  rows.forEach((row,i)=>$('#amt'+i).textContent='$'+row.due)
  $('#netrows').innerHTML=rows.map(({due,incoming,net},i)=>
    '<tr><th scope="row">'+'ABC'[i]+'</th><td>'+due+'</td><td>'+incoming+'</td><td>'+
    (net<0?t('付 ','Pay ')+(-net):net>0?t('收 ','Receive ')+net:t('结平','Even'))+'</td></tr>').join('')
  $('#netresult').textContent=t('应付总额 $','Gross due $')+gross+t('　·　净付款合计 $','  ·  Net payable $')+payable
  $('#netnote').textContent=!gross?t('没有待清算的款项。','No obligations to clear.'):
    !payable?t('每家应收都等于应付。三笔债务相互抵销，客户交易仍有记录。','Each bank is owed exactly what it owes. The three obligations offset in full. Customer transactions remain on record.'):
    t('把净付款方的金额相加即可。再加上净收款方，就把同一笔钱算了两次。','Add only the net payers. Adding the receivers as well would count the same money twice.')
}
function setClearing(flows){
  clearing.flows=flows
  flows.forEach((v,i)=>$('#flow'+i).value=v)
  updateClearing()
}
function checkSlip(choice){
  clearing.answer=choice
  $('#slipresult').textContent=[
    t('请选择核对方式。','Choose how to reconcile the blank.'),
    t('还有一种可能：递送员漏交了票据包。请再核对小票。','A packet might be missing. Check the ticket before entering zero.'),
    t('核对通过。对应编号的空白小票确认了当天没有票据。如果连小票也缺失，就需要追查。','Correct. A matching blank ticket confirms no items. A missing ticket calls for investigation.')
  ][choice]
}
function renderHistory(){
  $('main').innerHTML=`<article class="clearing">
    <small>NEW YORK　 /　 11 OCT 1853　　 ·　　 ${t('金融文明','FINANCIAL HISTORY')}　 01</small>
    <h2>${t('一张空白小票，如何证明没有漏账？','How could a blank ticket explain a gap in the books?')}</h2>
    <p>${t('1853 年 10 月 11 日，银行代表在纽约华尔街 14 号的地下室首次集中交换票据。把各家银行的应收和应付放在一起核算后，只需结算差额。','On 11 October 1853, bank representatives met in the basement of 14 Wall Street for the New York Clearing House’s first exchange. Comparing what each bank owed with what it could collect left just the balances to settle.')}</p>
    <div class="totals">${[t('首日交换总额','First-day exchanges'),t('结算差额合计','Balances'),t('差额占比','Balances / exchanges')].map((label,i)=>'<div>'+label+'<strong>'+['$22,648,109.87','$1,290,572.38','5.70%'][i]+'</strong></div>').join('')}</div>
    <div class="exhibit">
      <aside><small>${t('教学示意 · 据 1910 年报告第 193 页','INTERPRETATION · 1910 REPORT, P. 193')}</small>
      <strong>SMALL TICKET</strong>No. 1 · Bank of New York<br>From No. 61 · Fourth National Bank
      <div>USD　 _____________</div></aside>
      <section><h3>${t('没有票据，也要交小票','A ticket even when there was no packet')}</h3>
      ${t('多年后，坎农记录了纽约清算所的核对办法。假设你在 1 号桌，61 号银行没有交来票据包。能直接记零吗？','Decades later, James Cannon described a check used in New York. You are at desk 1. No packet arrives from bank 61. Can you record zero?')}
      <div class="choices">${btn(t('直接记零','Enter zero'),'checkSlip(1)')}${btn(t('先核对编号小票','Match the ticket first'),'checkSlip(2)')}</div>
      <div id="slipresult" role="status"></div></section>
    </div>
    <h3>${t('三家银行，最后要付多少钱？','Three banks. How much must change hands?')}</h3>
    <p>${t('虚构实验，单位为美元。箭头从欠款银行指向债权银行。拖动金额，观察每家银行的净额（应收减应付）。','Illustrative USD amounts. Arrows run from debtor to creditor. Adjust the amounts to see each bank’s net position, calculated as incoming less outgoing.')}</p>
    <div class="netgrid"><div>${clearing.flows.map((v,i)=>`<label>${['A → B','B → C','C → A'][i]}<b id="amt${i}"></b><input id="flow${i}" type="range" min="0" max="150" value="${v}" oninput="clearing.flows[${i}]=Number(this.value);updateClearing()"></label>`).join('')}
    <div class="choices">${btn(t('等额循环','Equal cycle'),'setClearing([100,100,100])')}${btn(t('重置金额','Reset amounts'),'setClearing([100,80,60])')}</div></div>
    <div><table><thead><tr>${(en?['Bank','Due','Incoming','Net']:['银行','应付','应收','净额']).map(h=>'<th>'+h+'</th>').join('')}</tr></thead><tbody id="netrows"></tbody></table>
    <strong id="netresult" role="status"></strong><div id="netnote"></div></div></div>
    ${dataPanel('netting')}
    <h3>${t('从纸质小票到电子结算文件','From paper tickets to settlement files')}</h3>
    <p>${t('清算算出谁欠多少，结算才履行付款义务。今天，美国的全国结算服务（NSS）允许结算代理提交电子文件，由联储银行在相关机构的主账户上记借贷。这里假设所有净付款方均能履约，未模拟违约处理。首日差额占比也不能用来推算流动性节省比例。','Clearing determines who owes what. Settlement discharges the obligations. Today, a settlement agent can submit an electronic file to the US National Settlement Service (NSS) for posting to institutions’ Federal Reserve master accounts. This model assumes all net payers perform. The historical ratio alone cannot measure liquidity savings.')}</p>
    ${btn(t('对照逐笔结算的账簿 →','Compare gross settlement in Ledger lab →'),'lab.cross=1;go(6)','backlab')}
    <details><summary>${t('史料、实物与使用说明','Documents, object and credits')}</summary>
    <p><a href="https://fraser.stlouisfed.org/title/clearing-house-methods-practices-619/fulltext" target="_blank" rel="noopener">J. G. Cannon · Clearing House Methods and Practices (1910)</a> · ${t('第 153–154 页转录 1853 年 8 月 23 日会议决议并记载首次交换。第 192–193 页记录小票及其用法。上方为文字示意，未复制原图。','Pages 153–154 reproduce the August 23, 1853 resolution and recount the first exchange. Pages 192–193 describe the ticket and show its form. Original typesetting above, no scan reproduced.')}</p>
    <a href="https://www.frbservices.org/financial-services/national-settlement-service/" target="_blank" rel="noopener">Federal Reserve · National Settlement Service</a> · 2026-12-27</details>
  </article>`
  checkSlip(clearing.answer)
  updateClearing()
}
