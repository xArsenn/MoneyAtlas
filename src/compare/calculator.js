
const [src,dst,amt,rate,results,globe]=['src','dst','amt','rate','results','globe'].map(id=>document.getElementById(id))
let g='<g transform="translate(292 229)" fill="none" stroke="#23494a"><circle r="210" stroke-dasharray="1 5"/><circle r="187" fill="#e2e9dc"/><g transform="rotate(25)" stroke-width=".7">'
for(let i=-18;i<=18;i++){
let t=i*Math.PI/36
g+='<ellipse rx="'+Math.abs(187*Math.sin(t))+'" ry="187" opacity=".39"/><ellipse cy="'+174*Math.sin(t)+'" rx="'+187*Math.cos(t)+'" ry="'+68*Math.cos(t)+'" opacity=".57"/>'
}
g+='</g><ellipse rx="264" ry="98" transform="rotate(-28)" stroke="#ed5622" stroke-width="2"/><ellipse rx="253" ry="114" transform="rotate(31)" stroke-dasharray="4 4"/>'
for(let [x,y,n] of [[-171,-110,'LON'],[159,-147,'HKG'],[-199,156,'NYC'],[186,119,'SGP']])g+='<circle cx="'+x+'" cy="'+y+'" r="8" stroke="#f8f7f1" stroke-width="3" fill="#ed5622"/><text x="'+(x+12)+'" y="'+(y-8)+'" stroke="none" fill="#14353a" font-family="monospace">'+n+'</text>'
globe.innerHTML=g+'</g>'
let fxSource=''
let fx={USD:1,CNY:7.2,HKD:7.8,EUR:.93,GBP:.8,SGD:1.35,JPY:150}
src.innerHTML=dst.innerHTML=Object.keys(fx).map(k=>'<option>'+k+'</option>').join('')
dst.value='CNY'

const english = document.documentElement.lang === 'en'
const labels = english
  ? ['Option','Fee','Time','Net','Standard','Wire','Express','1–2 days','2–4 days','2 hours','Too low']
  : ['方案','手续费','预计时间','到账','标准','电汇','加急','1–2 天','2–4 天','2 小时','预算不足']

// Illustrative costs only. Fees are in the source currency.
function quotes(a,b,v) {
  return [[4,v*.005,7,.004],[5,15*fx[a],8,.006],[6,v*.01,9,.002]]
    .map(([name,fee,time,markup])=>({
      name:labels[name], fee, time:labels[time],
      net:(v-fee)*(fx[b]/fx[a])*(1-markup)
    })).sort((x,y)=>y.net-x.net)
}

function render(){
  const a=src.value, b=dst.value, v=Number(amt.value)
  const fmt=x=>x.toLocaleString(english?'en-US':'zh-CN',{minimumFractionDigits:2,maximumFractionDigits:2})
  results.innerHTML=''
  if(a===b){
    rate.textContent=english?'Choose two different currencies.':'请选择两种不同的货币。'
    return
  }
  if(v<1 || v>1e8 || !Number.isFinite(v)){
    rate.textContent=english?'Enter 1 to 100,000,000.':'预算范围为 1 至 100,000,000。'
    return
  }
  rate.textContent=(fxSource||(english?'Sample rate: ':'模拟参考汇率　'))+'1 '+a+' = '+(fx[b]/fx[a]).toFixed(5)+' '+b
  const header=[labels[0],labels[1]+' '+a,labels[2],labels[3]+' '+b]
  const rows=quotes(a,b,v).map(({name,fee,time,net},i)=>[
    name, fmt(fee), time, net<=0?labels[10]:i?fmt(net):'<em>'+fmt(net)+'</em>'
  ])
  results.innerHTML=[header,...rows].map(row=>'<div class="row">'+row.map(x=>'<span>'+x+'</span>').join('')+'</div>').join('')
}
document.oninput=render
render()
