// Four independent examples. Rates are percentages, the spot quote is USD per EUR.
const maField=(zh,en,initial,min,max,step=1)=>({label:[zh,en],initial,min,max,step})
const labCases=[
 {name:['货币创造','Money creation'],title:['归还本金后，银行体系还剩多少新增存款？','How much of the new deposit survives repayment?'],
 fields:[maField('贷款本金 · CNY','Principal · CNY',100000,0,100000000),maField('偿还比例 · %','Principal repaid · %',25,0,100,0.1)],
 labels:[['新增存款余额','Remaining deposit'],['已还本金','Principal repaid'],['剩余贷款','Outstanding loan']],
 unit:'CNY',digits:2,refs:['loans'],path:'systems/9',
 note:['假设贷款直接贷记本行账户，借款人只用这笔存款归还本金。忽略利息、跨行支付及其他交易。','The bank credits a new deposit. The borrower uses only that balance to repay principal. No interest, external transfers or other transactions.']},
 {name:['利率平价','Covered interest parity'],title:['锁定未来卖出欧元的理论汇率是多少？','At what theoretical rate could euros be sold forward?'],
 fields:[maField('即期 · USD/EUR','Spot · USD per EUR',1.11,0.0001,100,0.0001),maField('美元年利率 · %','USD annual rate · %',4,-20,50,0.01),maField('欧元年利率 · %','EUR annual rate · %',2,-20,50,0.01),maField('期限 · 天','Days to delivery',360,1,720)],
 labels:[['理论远期汇率','Theoretical forward'],['即期汇率','Spot rate'],['远期点数 · 1 点 = 0.0001','Forward points · 1 pip = 0.0001']],
 unit:'USD/EUR',digits:6,refs:['cip'],path:'systems/12',
 note:['每欧元对应多少美元。两币种均按单利 ACT/360，假设借贷对称且无基差、价差及交易成本。远期价不预测未来即期价。','USD per euro. Simple ACT/360 rates, symmetric borrowing and lending, zero basis, spread and fees. A forward rate does not forecast future spot.']},
 {name:['汇率定价','FX pricing'],title:['企业买入美元，银行加点值多少钱？','What does the bank’s markup cost a dollar buyer?'],
 fields:[maField('买入美元 · USD','Purchase · USD',10000,1,100000000),maField('参考汇率 · CNY/USD','Reference · CNY per USD',7.2,0.0001,100,0.0001),maField('相对加价 · bp','Relative markup · bp',25,0,1000,0.1),maField('固定费用 · CNY','Fixed fee · CNY',80,0,100000,0.01)],
 labels:[['人民币总支出','Total cost'],['汇率加价成本','Markup cost'],['含费汇率 · CNY/USD','All-in rate · CNY/USD']],
 unit:'CNY',digits:2,refs:['fx'],path:'systems/12',
 note:['假设相对加价按参考汇率的万分比计算，另收固定费用。全部参数均可修改，结果不代表银行报价。','The markup is a proportion of the reference rate, plus a fixed fee. All inputs are hypothetical and do not represent a bank quote.']},
 {name:['流动性管理','Intraday liquidity'],title:['同样的日终余额，上午会缺钱吗？','Can a positive closing balance hide a morning shortfall?'],
 fields:[maField('期初可用 · CNY','Opening cash · CNY',6000,0,100000000),maField('上午收款 · CNY','Morning inflow · CNY',1000,0,100000000),maField('中午付款 · CNY','Noon payment · CNY',9000,0,100000000),maField('下午收款 · CNY','Afternoon inflow · CNY',5000,0,100000000)],
 labels:[['按时支付的最小缺口','Minimum intraday funding'],['中午计划余额','Projected noon balance'],['日终计划余额','Projected close']],
 unit:'CNY',digits:2,refs:['intra'],path:'systems/10',
 note:['按计划时点测算，不含授信。负值表示按时付款所需的额外资金。若无透支安排，付款可能排队。','Scheduled cash flows exclude credit facilities. Negative values indicate additional funding needed to pay on time. Without overdraft capacity the order may queue.']}
]
const labInputs=labCases.map(c=>c.fields.map(f=>f.initial))
function labCompute(k,x){
 const fields=labCases[k].fields
 if(x.length!==fields.length||x.some((v,i)=>!Number.isFinite(v)||v<fields[i].min||v>fields[i].max||Math.abs((v-fields[i].min)/fields[i].step-Math.round((v-fields[i].min)/fields[i].step))>1e-6))return null
 const [a,b,c,d]=x
 if(k===0){const paid=Math.round(a*b)/100;return [a-paid,paid,a-paid]}
 if(k===1){const f=a*(1+b*d/36000)/(1+c*d/36000);return [f,a,(f-a)*10000]}
 if(k===2){const basis=a*b,markup=basis*c/10000,total=basis+markup+d;return [total,markup,total/a]}
 const noon=a+b-c
 return [Math.max(0,-noon),noon,noon+d]
}
function labPlot(k,x,y){
 const [a,b,c,d]=x
 let names,vals
 if(k===0){names=[['发放','Issued'],['归还','Repaid'],['余额','Remaining']];vals=[a,y[1],y[0]]}
 if(k===1){names=[['即期','Spot'],['半程远期','Half tenor'],['到期远期','Full tenor']];vals=[a,a*(1+b*d/72000)/(1+c*d/72000),y[0]]}
 if(k===2){names=[['参考成本','Reference'],['加点后','After markup'],['含费合计','All-in']];vals=[a*b,a*b+y[1],y[0]]}
 if(k===3){names=[['期初','Open'],['上午','Morning'],['中午','Noon'],['日终','Close']];vals=[a,a+b,y[1],y[2]]}
 const lo=Math.min(...vals),hi=Math.max(...vals),min=k===1||k===2?lo-(hi-lo)*.16:Math.min(0,lo),max=k===1||k===2?hi+(hi-lo)*.16:Math.max(0,hi)
 const xy=vals.map((v,j)=>[35+330*j/(vals.length-1),max===min?62:108-90*(v-min)/(max-min)])
 const zero=min<0&&max>=0?108+90*min/(max-min):null
 return `<div class="ma-plot"><svg aria-hidden="true" viewBox="0 0 400 126">${[18,63,108].map(pos=>'<path d="M15 '+pos+'H385" stroke="#ffffff29"/>').join('')}
 ${zero===null?'':'<path d="M15 '+zero+'H385" stroke="#b1c5bc" stroke-dasharray="3 5"/>'}
 <polyline points="${xy.map(r=>r.join(',')).join(' ')}" fill="none" stroke="#f1c686" stroke-width="2.5"/>${xy.map(([xx,yy],j)=>`<circle cx="${xx}" cy="${yy}" r="5" fill="${vals[j]<0?'#ff9776':'#f1c686'}" stroke="#163e43" stroke-width="2"/>`).join('')}</svg>
 ${names.map((l,j)=>`<div class="ma-line"><span>${j+1} · ${guideT(l)}</span><b>${maFmt(vals[j],k===1?6:2)}</b></div>`).join('')}</div>`
}
function labResult(i,x){
 const l=labCases[i],y=labCompute(i,x)
 if(!y)return '<p role="alert">'+t('请检查标出的数值、范围与小数位。','Check the highlighted values, limits and decimal places.')+'</p>'
 const [a,b,c,d]=x
 const calc=[()=>`${maFmt(a)} × (1 − ${b}%)`,
 ()=>`${a} × (1 + ${b}% × ${d}/360) ÷ (1 + ${c}% × ${d}/360)`,
 ()=>`${maFmt(a)} × ${b} × (1 + ${c}/10,000) + ${d}`,
 ()=>`max(0, ${maFmt(c)} − ${maFmt(a)} − ${maFmt(b)})`][i]()
 return `<small>${guideT(l.labels[0])}　/　${l.unit}</small><strong class="ma-answer">${maFmt(y[0],l.digits)}</strong>
 <div class="ma-formula">${calc}</div>${y.slice(1).map((v,k)=>`<div class="ma-line"><span>${guideT(l.labels[k+1])}</span><b>${maFmt(v,i===1&&!k||i===2&&k?6:2)}</b></div>`).join('')}${labPlot(i,x,y)}`
}
function updateLab(){
 const fields=Array.from(document.querySelectorAll('.ma-fields input'))
 const x=fields.map(f=>{f.setAttribute('aria-invalid',String(!f.validity.valid));return f.validity.valid?f.valueAsNumber:NaN})
 if(labCompute(guideItem,x))labInputs[guideItem]=x
 $('#lab-result').innerHTML=labResult(guideItem,x)
}
function resetLab(){
 labInputs[guideItem]=labCases[guideItem].fields.map(f=>f.initial)
 renderGuide()
 $('.ma-fields input').focus({preventScroll:true})
}
function labView(i){
 const l=labCases[i]
 return studyTabs(24,labCases,i)+`<div class="ma-split"><section><small>${t('可调整假设','Adjust assumptions')}</small><h2>${guideT(l.title)}</h2>
 <div class="ma-fields">${l.fields.map((f,j)=>`<label><span>${guideT(f.label)}</span><input required type="number" inputmode="decimal" value="${labInputs[i][j]}" min="${f.min}" max="${f.max}" step="${f.step}" oninput="updateLab()"><small>${f.min} – ${maFmt(f.max)} · ${t('步长','step')} ${f.step}</small></label>`).join('')}</div>
 <button class="ma-text" onclick="resetLab()">↺ ${t('恢复示例','Reset example')}</button><div class="g-prompt">${guideT(l.note)}</div></section>
 <section class="ma-dark" id="lab-result" aria-live="polite">${labResult(i,labInputs[i])}</section></div>
 <div class="g-more">${evidence(...l.refs)}${maNext(l.path,'查看相关原理','Explore the underlying mechanism')}</div>`
}
