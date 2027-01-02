// MoneyAtlas interactive edition. All financial values are fictional inputs.
const cities=[
 ['纽约','New York',-74,40.7,'America/New_York',1],
 ['圣保罗','São Paulo',-46.6,-23.5,'America/Sao_Paulo',5],
 ['伦敦','London',-.1,51.5,'Europe/London',.8],
 ['法兰克福','Frankfurt',8.68,50.1,'Europe/Berlin',.92],
 ['约翰内斯堡','Johannesburg',28,-26,'Africa/Johannesburg',18],
 ['深圳','Shenzhen',114.06,22.55,'Asia/Shanghai',7.2],
 ['香港','Hong Kong',114.17,22.32,'Asia/Hong_Kong',7.8],
 ['东京','Tokyo',139.7,35.7,'Asia/Tokyo',150],
 ['悉尼','Sydney',151,-33.9,'Australia/Sydney',1.5]]
const trip={src:5,dst:0,sum:100000,ccy:0,cut:16}
const ixTitles=[['全球汇款','Global transfer'],['财务经理模拟','Treasury decisions'],['金融实验室','Finance lab'],['货币时间轴','Money timeline']]
const ixRoutes=['globe','decisions','models','timeline']
const cityName=i=>choose(cities[i]), money=n=>n.toLocaleString(en?'en-US':'zh-CN',{maximumFractionDigits:2})
function ixNav(){
 return '<div class="ix-nav">'+ixTitles.map((v,i)=>'<a '+(page===19+i?'aria-current="page"':'')+' href="'+langPath(ixRoutes[i])+'">'+choose(v)+'</a>').join('')+
 '<a href="'+langPath('guide/26/1')+'">'+t('知识图谱','Knowledge graph')+'</a></div>'
}
function transferSteps(){
 const from=rails[trip.ccy][1],to=rails[trip.dst][1],net=to+' '+money(quoteTrip()[0][2]),system=trip.dst===0?'Fedwire':t('当地结算','Local settlement')
 return [
 ['debit',t('汇出行','Sender bank'),t('付款人存款','Payer deposit')+' −'+from+' '+money(trip.sum)+' · '+t('另扣手续费','Plus fee')+' '+from+' 10'],
 ...(from===to?[]:[['fx',t('换汇','FX'),from+' '+money(trip.sum)+' → '+net+t('（含方案 A 加价）',' (plan A spread included)')]]),
 ['message',t('指令','Message'),cityName(trip.src)+' → '+cityName(trip.dst)+t(' · 传递付款信息',' · Payment details')],
 ['nostro',t('代理行','Agent'),t('代理行扣减汇出行的存放款项','Sender bank’s deposit at agent')+' −'+net],
 ['settle',system,t('结算账户变动 · 代理行 −','Settlement accounts · Agent −')+net+t('，收款行 +',' · Receiving bank +')+net],
 ['credit',t('收款行','Receiver'),t('收款人存款 +','Beneficiary deposit +')+net+t(' · 已入账',' · Credited')]
 ]
}
function globeMarkup(){
 return '<div class="earth"><canvas width="960" height="840" tabindex="0" aria-label="'+(page===0?t('拖动地球，点击城市查看支付系统','Drag to rotate, select a city to explore its payment system'):t('拖动或用方向键旋转，点击城市设置收款地','Drag or use arrow keys to rotate. Select a destination pin.'))+'"></canvas><div class="flowBox"></div><div class="earthbar">'+
 [t('缩小','Zoom out'),t('放大','Zoom in'),t('居中','Center'),t('全屏','Full screen')].map((v,i)=>'<button title="'+[t('缩小','Zoom out'),t('放大','Zoom in'),t('定位航线','Recenter'),t('全屏','Fullscreen')][i]+'">'+v+'</button>').join('')+'</div><a class="routeTag" href="'+langPath('globe')+'"></a></div>'
}
function tripSelectors(){
 return '<div class="ix-inputs">'+['src','dst','ccy'].map((key,i)=>'<label>'+[t('汇出地','From'),t('收款地','To'),t('汇出币种','Pay in')][i]+'<select data-trip="'+key+'">'+cities.map((v,j)=>'<option value="'+j+'" '+(j===trip[key]?'selected':'')+'>'+(i===2?rails[j][1]:choose(v))+'</option>').join('')+'</select></label>').join('')+
 '<label>'+t('汇出本金','Principal')+'<input type="number" min="1" max="1000000000" step="any" data-trip="sum" value="'+trip.sum+'"></label></div>'
}
function globePage(){
 return '<div class="ix-wrap">'+ixNav()+'<div class="ix-grid">'+globeMarkup()+'<section><h1>'+t('一笔跨境汇款','A cross-border transfer')+'</h1>'+tripSelectors()+'<div id="quote"></div><a href="'+langPath('wire/1')+'">'+t('阅读深圳至纽约固定案例 →','Read the fixed Shenzhen–New York case →')+'</a></section></div>'+
 '<h2>'+t('全球金融时钟','Financial centres')+'</h2><label>'+t('假设各地工作日截单小时','Illustrative weekday cutoff hour')+' <input id="cutoff" type="number" min="1" max="23" value="'+trip.cut+'"></label><p>'+t('时间取自设备时钟。模拟窗口从当地 9 时起，不含假日调整，不代表银行营业时间。','Device clock. The example window starts at 09:00, ignores holidays and does not represent bank hours.')+'</p><div id="clocks"></div></div>'
}
function quoteTrip(){
 const rate=cities[trip.dst][5]/cities[trip.ccy][5],base=trip.sum*rate
 return [[10,.002],[30,.0005]].map(([fee,markup])=>[fee,trip.ccy===trip.dst?0:markup,base*(1-(trip.ccy===trip.dst?0:markup)),trip.sum+fee])
}
function mountEarth(){
 const panel=$('.earth'),canvas=panel.querySelector('canvas'),ctx=canvas.getContext('2d'),rad=Math.PI/180
 if(!ctx)return
 let scale=1,ids=cities.map((_,i)=>i)
 const {sin,cos,atan2,asin,hypot}=Math
 const unit=(a,b)=>[sin(a*rad)*cos(b*rad),sin(b*rad),cos(a*rad)*cos(b*rad)]
 const points=cities.map(r=>unit(r[2],r[3]))
 const a=points[trip.src],b=points[trip.dst]
 const angle=Math.acos(a.reduce((sum,n,i)=>sum+n*b[i],0))
 const arc=t=>a.map((v,i)=>(v*sin((1-t)*angle)+b[i]*sin(t*angle))/sin(angle))
 if(!globeDots){
   globeDots=[]
   const land=new Path2D("M22 46L55 37 78 48 124 34 166 47 203 30 229 56 196 70 205 85 177 98 170 112 157 129 143 119 128 128 142 143 163 151 184 163 178 171 157 160 128 151 113 132 100 122 89 104 70 82 57 61 23 67Z\n M240 28L291 16 312 33 273 61 252 59Z M181 162L203 155 224 164 242 179 269 194 250 224 239 229 227 254 213 268 220 290 202 281 198 240 189 219 171 196 168 179Z\n M326 116L344 104 377 107 395 115 416 115 439 154 459 155 442 178 441 203 430 209 416 239 393 250 378 220 375 193 362 173 341 171 328 157 323 138Z\n M340 103L345 91 359 90 353 74 370 66 371 51 404 34 422 43 458 44 485 32 528 29 550 39 595 30 647 43 681 39 713 56 671 79 653 69 633 98 616 104 603 130 580 138 566 163 553 148 538 138 513 163 499 136 472 129 450 143 426 115 399 102 376 99 363 89 355 102Z\n M341 61L352 70 348 82 338 80Z M639 92L644 105 632 117 628 112Z M551 169L576 182 595 191 575 191Z M586 162L598 151 608 173 590 176Z M625 170L660 174 664 189 636 183Z\n M586 222L609 211 619 196 640 200 650 214 657 202 671 230 662 253 642 261 622 246 592 251Z M696 248L703 259 689 274 682 271Z M451 214L460 206 453 231 446 236Z")
   for(let y=-80;y<83;y+=1.65)for(let x=-180;x<180;x+=1.65/cos(y*rad)){
     if(ctx.isPointInPath(land,360+x*2,180-y*2))globeDots.push(unit(x,y))
   }
 }
 let lon,lat,drag,hits=[]
 const ocean=ctx.createRadialGradient(375,270,12,480,420,349)
 ocean.addColorStop(0,'#2d7065');ocean.addColorStop(1,'#052d30')
 function center(){
   const [x,y,z]=arc(.5)
   lon=atan2(x,z);lat=asin(y)
   paint()
 }
 const box=panel.querySelector('.flowBox')
 const cover=page===0,reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 let idle=true,phase=0,activeStep=0,showMessage=false
 if(cover)box.remove()
 else box.before(panel.querySelector('.earthbar'),panel.querySelector('.routeTag'))
 function paint(){
   const c=cos(lon),s=sin(lon),h=sin(lat),k=cos(lat)
   function project([x,y,z],r=349){
     const depth=x*s+z*c
     return [480+r*(x*c-z*s),420-r*(y*k-depth*h),y*h+depth*k]
   }
   function circle(x,y,r,color){
     ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=color;ctx.fill()
   }
   function line(fn,n,color,width){
     ctx.beginPath();let pen=false
     for(let i=0;i<=n;i++){
       const [x,y,z]=fn(i/n)
       if(z>=0){if(pen)ctx.lineTo(x,y);else ctx.moveTo(x,y)}
       pen=z>=0
     }
     ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()
   }
   ctx.setTransform(scale,0,0,scale,480*(1-scale),420*(1-scale));ctx.clearRect(-960,-840,2880,2520)
   ctx.clearRect(0,0,960,840)
   circle(480,420,351,'#749f97');circle(480,420,349,ocean)
   for(let x=0;x<360;x+=15)line(t=>project(unit(x,180*t-90)),60,'#a1d7cd39',1)
   for(let y=-75;y<=75;y+=15)line(t=>project(unit(t*360,y)),120,'#a1d7cd39',1)
   ctx.fillStyle='#bdd5b2'
   for(const p of globeDots){const [x,y,z]=project(p);if(z>0)ctx.fillRect(x-2,y-2,4,4)}
   const flight=t=>project(arc(t),349+54*sin(t*Math.PI))
   ctx.setLineDash([10,10])
   line(flight,120,'#e2ffff',3)
   ctx.setLineDash([])
   if(cover||showMessage){
    const [x,y,z]=flight(phase)
    if(z>0){circle(x,y,16,'#ffce7555');circle(x,y,7,'#fff4c7')}
   }
   hits=[]
   for(const i of ids.sort((i,j)=>Number(i===trip.dst||i===trip.src)-Number(j===trip.dst||j===trip.src))){
    const [x,y,z]=project(points[i]);if(z<0)continue
    const key=i===trip.src||i===trip.dst
    hits.unshift([x,y,i]);circle(x,y,key?16:10,'#123334');circle(x,y,key?11:7,key?'#ffd285':'#fffbe7')
    if(key){
     ctx.font='bold 26px system-ui';ctx.textAlign=x>480?'right':'left'
     const dx=x+(x>480?-16:16)
     ctx.lineWidth=6;ctx.strokeStyle='#0c3334';ctx.strokeText(cityName(i),dx,y-16)
     ctx.fillStyle='#fff8db';ctx.fillText(cityName(i),dx,y-16)
    }
   }
 }
 function update(key,v){
  if(key==='src'&&v===trip.dst)trip.dst=trip.src
  if(key==='dst'&&v===trip.src)trip.src=trip.dst
  trip[key]=v
  if(key==='src'||key==='dst'){draw();return}
  report()
 }
 function report(){
  if(!cover)box.innerHTML='<div class="flow-caption">'+t('模拟账务 · 另收 10 单位汇出币手续费，假设目的地已有代理行存款。','Illustrative ledger · 10 extra in sending currency. Assumes local prefunding.')+'</div><div class="route-books">'+transferSteps().map((row,i)=>'<div><b>0'+(i+1)+'　'+row[1]+'</b><span>'+row[2]+'</span></div>').join('')+'</div>'
  if(!cover){
   const rows=box.querySelectorAll('.route-books>div')
   function selectStep(i){
    activeStep=i;showMessage=transferSteps()[activeStep]?.[0]==='message';phase=0
    rows.forEach((row,j)=>row.setAttribute('aria-pressed',String(i===j)))
    paint()
   }
   rows.forEach((row,i)=>{
    row.tabIndex=0;row.setAttribute('role','button')
    row.onclick=()=>selectStep(i)
    row.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();selectStep(i)}}
   })
   selectStep(0)
  }
  const target=rails[trip.dst],from=rails[trip.ccy][1],to=target[1]
  const label=cityName(trip.src)+' → '+cityName(trip.dst)
  $('.routeTag').textContent=label+'  ·  '+from+' '+money(trip.sum)+''
  if($('#route-title'))$('#route-title').textContent=t('从'+cityName(trip.src)+'汇到'+cityName(trip.dst),'From '+cityName(trip.src)+' to '+cityName(trip.dst))
  if(!$('#quote'))return
  $('#quote').innerHTML='<p>'+label+' · '+t('目的地系统示例','Local system example')+' <a href="'+langPath('systems/15/'+(trip.dst+1))+'">'+target[0]+'</a></p><p>'+target[en?8:7]+'</p><small>'+t('虚构报价，费用另付。虚线为报文，金色标记为当前步骤，实际路径依银行安排而定。','Fictional quotes with fees on top. Dashes show messages. Gold highlights the selected step. Actual routes vary.')+'</small><table><thead><tr>'+[t('方案','Plan'),t('费','Fee'),t('加价','Markup'),t('支出','Debit')+' '+from,t('到账','Credit')+' '+to].map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+quoteTrip().map(([fee,m,net,cost],i)=>'<tr><td>'+('AB'[i])+'</td><td>'+fee+'</td><td>'+Math.round(m*10000)+' bp</td><td>'+money(cost)+'</td><td>'+money(net)+'</td></tr>').join('')+'</tbody></table>'
 }
 document.querySelectorAll('[data-trip]').forEach(el=>el.oninput=()=>{
  if(!el.value||!el.checkValidity()){el.reportValidity();return}
  update(el.dataset.trip,+el.value)
 })
 function clocks(){
  if(!$('#clocks'))return
  $('#clocks').innerHTML=cities.map((c,i)=>{
   const parts=new Intl.DateTimeFormat('en-GB',{timeZone:c[4],weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date())
   const val=k=>parts.find(p=>p.type===k).value,hour=+val('hour')
   const open=hour>=9&&hour<trip.cut&&!['Sat','Sun'].includes(val('weekday'))
   return '<button data-city="'+i+'">'+choose(c)+' <b>'+val('hour')+':'+val('minute')+'</b> '+(open?t('窗口内','In window'):t('窗口外','Outside'))+'</button>'
  }).join('')
  $('#clocks').querySelectorAll('button').forEach(el=>el.onclick=()=>update('dst',+el.dataset.city))
 }
 if($('#cutoff'))$('#cutoff').oninput=e=>{if(e.target.value&&e.target.checkValidity()){trip.cut=+e.target.value;clocks()}}
 center();report();clocks()
 const origin=lon
 let last=0
 function drift(now){
  if(!canvas.isConnected)return
  if(now-last>55&&!drag&&!document.hidden&&canvas.getBoundingClientRect().bottom>0){
   if(cover&&idle)lon=origin+.22*sin(now/8500)
   phase=(phase+.012)%1
   if(cover||showMessage)paint()
   last=now
  }
  requestAnimationFrame(drift)
 }
 if(!reduced)requestAnimationFrame(drift)
 if($('#clocks'))setTimeout(function refreshClock(){
  if(canvas.isConnected){clocks();setTimeout(refreshClock,30000)}
 },30000)
 canvas.onpointerdown=e=>{idle=false;canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,lon,lat]}
 canvas.onpointermove=e=>{if(!drag)return;lon=drag[2]-(e.clientX-drag[0])*.006;lat=Math.max(-1.5,Math.min(1.5,drag[3]+(e.clientY-drag[1])*.006));paint()}
 canvas.onpointercancel=()=>drag=null
 canvas.onpointerup=e=>{
  if(drag&&hypot(e.clientX-drag[0],e.clientY-drag[1])<6){
   const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*960,y=(e.clientY-r.top)/r.height*840
   const hit=hits.find(([u,v])=>hypot((u-480)*scale+480-x,(v-420)*scale+420-y)<26)
   if(hit&&cover){
    const i=hit[2],tag=panel.querySelector('.routeTag')
    tag.href=langPath('systems/15/'+(i+1));tag.textContent=cityName(i)+' · '+railName(i)+' ↗'
    pickMarket(i)
    const [a,b,c]=points[i],start=lon,base=lat,d=atan2(a,c)-start,delta=atan2(sin(d),cos(d)),time=performance.now()
    function focusPin(now){
     if(drag||!canvas.isConnected)return
     const f=1-(1-(reduced?1:Math.min(1,(now-time)/550)))**3
     lon=start+delta*f;lat=base+(asin(b)-base)*f;paint()
     if(f<1)requestAnimationFrame(focusPin)
    }
    requestAnimationFrame(focusPin)
   }else if(hit)update('dst',hit[2])
   else if(page===0&&Array.from({length:61},(_,i)=>i/60).some(t=>{const [u,v,w]=flightPoint(t);return w>0&&hypot((u-480)*scale+480-x,(v-420)*scale+420-y)<23}))go(19)
  }
  drag=null
 }
 function flightPoint(t){
  const [x,y,z]=arc(t),d=x*sin(lon)+z*cos(lon),r=349+54*sin(t*Math.PI)
  return [480+r*(x*cos(lon)-z*sin(lon)),420-r*(y*cos(lat)-d*sin(lat)),y*sin(lat)+d*cos(lat)]
 }
 canvas.onkeydown=e=>{if(!e.key.startsWith('Arrow'))return;idle=false;e.preventDefault();lon+=e.key==='ArrowRight'?.15:e.key==='ArrowLeft'?-.15:0;lat=Math.min(1.5,Math.max(-1.5,lat+(e.key==='ArrowUp'?.12:e.key==='ArrowDown'?-.12:0)));paint()}
 panel.querySelectorAll('.earthbar button').forEach((el,i)=>el.onclick=()=>{
  if(i===3){if(document.fullscreenElement)document.exitFullscreen();else if(panel.requestFullscreen)panel.requestFullscreen().catch(()=>panel.classList.toggle('wide'));else panel.classList.toggle('wide');return}
  if(i===2){scale=1;center()}
  else scale=Math.max(.74,Math.min(2,scale+(i?1:-1)*.15))
  paint()
 })
}
const dilemmas=[
 ['批量付款超时，10 万元状态未知。原指令最终成功。|A 100,000 payment times out. The original eventually settles.','按原编号查询|Trace the reference','重新提交|Resubmit',[-100000,0,0],[-200000,100000,0],'重提会在本例造成重复支付。|A retry duplicates the payment in this case.'],
 ['10 万货款只收到 99,975。|A 100,000 invoice brings in 99,975.','直接全额核销|Close the invoice','保留差额查扣费|Investigate the difference',[99975,25,0],[99975,0,0],'两种做法现金相同。核对回单和合同后再归类差额，本例查明为手续费。|Cash is identical. The advice and contract identify a fee of 25 in this example.'],
 ['应付 10 万美元，锁定汇率 7.2，到期即期 7.5。|USD 100,000 due. Forward 7.2, final spot 7.5.','按远期购买|Buy forward','到期现购|Buy at maturity',[-720000,0,0],[-750000,0,0],'本例锁汇减少支出 30,000。若美元下跌，也会放弃更低的购汇价。|The hedge saves 30,000 here but gives up a cheaper rate if USD falls.'],
 ['子公司缺 20 万，集团有闲置资金。|A subsidiary needs 200,000 and the group has idle cash.','外借一年 5%|External loan at 5%','合规调拨，放弃 2% 存息|Eligible sweep, losing 2% yield',[200000,0,10000],[200000,0,4000],'假设调拨已获批，忽略税费。两方案经济成本相差 6,000。|Assume approval and no tax or fees. Economic costs differ by 6,000.'],
 ['30 万借款到期，续贷被拒。|A 300,000 renewal is declined.','使用已承诺备用额度|Draw committed funds','仅用现金偿还|Pay from cash',[0,0,3000],[-300000,0,0],'备用额度保留现金，但债务仍在，假设融资成本 3,000。|The facility preserves cash but leaves debt outstanding. Assumed cost 3,000.'],
 ['供应商邮件改户，实际为冒名邮件。|An impostor requests a supplier account change.','按邮件付款|Pay as emailed','暂停并通过原联系人核实|Hold and verify independently',[-80000,80000,0],[0,0,0],'错误付款后真实债务仍未清偿。|A misdirected payment leaves the supplier unpaid.'],
 ['海外公司缺 50 万，内部调拨尚未获批。|An overseas unit needs 500,000. Internal funding is pending.','动用当地获批额度|Use approved local line','等批复，错过付款日|Wait and miss payment',[500000,0,5000],[0,500000,0],'当地额度假设可及时提款。等待会留下到期缺口。|The local line is available in time. Waiting leaves a funding gap.'],
 ['第 4 周支付 60 万，第 8 周收回 60 万。|Pay 600,000 in week 4 and collect it in week 8.','只看季末余额|Use quarter-end balance','提前安排 10 万过桥|Arrange a 100,000 bridge',[-600000,100000,0],[-500000,0,800],'初始 50 万。第 4 周的缺口不会因第 8 周回款而消失。|Opening cash is 500,000. Week 8 receipts cannot cover week 4.']
]
const ixWord=v=>choose(v.split('|'))||v
let decision=0,picked=-1
function decisions(){
 const d=dilemmas[decision]
 return '<div class="ix-wrap">'+ixNav()+'<h1>'+choose(ixTitles[1])+'</h1><p>'+t('独立教学情景 · 每题期初可用现金 50 万元，金额单位为人民币。','Independent examples · Each starts with CNY 500,000.')+'</p><div class="ix-choices">'+dilemmas.map((v,i)=>btn('0'+(i+1)+' '+ixWord(['付款超时|Timeout','少到账|Short credit','外汇|FX','归集|Sweep','抽贷|Refinancing','改户|Fraud','海外融资|Funding','13 周预测|Forecast'][i]),'decision='+i+';picked=-1;draw()',decision===i?'active':'')).join('')+'</div><div class="ix-paper"><h2>'+ixWord(d[0])+'</h2><div class="ix-choices">'+[0,1].map(i=>btn(ixWord(d[i+1]),'picked='+i+';draw()',picked===i?'active':'')).join('')+'</div><div aria-live="polite">'+(picked<0?t('选择一项行动查看结果。','Choose an action to see the outcome.'):d.slice(3,5).map(([cash,risk,cost],i)=>'<section class="outcome '+(picked===i?'chosen':'')+'"><h3>'+ixWord(d[i+1])+'</h3>'+t('动作后现金（未扣成本）','Cash before costs')+' <b>'+money(500000+cash)+'</b> · '+t('未处理敞口','Open exposure')+' '+money(risk)+' · '+t('另计成本','Additional cost')+' '+money(cost)+'</section>').join('')+'<p>'+ixWord(d[5])+'</p>')+'</div></div>'
}
const ixModels=[
 ['利率平价|Covered parity','F = S × (1 + r₁T) / (1 + r₂T)',['USD/EUR',1.1,.5,2,.01],['USD %',4,0,15,.25],['EUR %',2,0,15,.25],['年|Years',1,.25,2,.25],(s,a,b,y)=>s*(100+a*y)/(100+b*y),'远期 USD/EUR，单利|Forward USD/EUR, simple rates'],
 ['现金池|Cash pool','S = B × (r − d)',['归集额|Sweep',50000,0,500000,1000],['借款 %|Debt %',5,0,12,.1],['存款 %|Deposit %',2,0,12,.1],(b,r,d)=>b*(r-d)/100,'年净节约，假设全部还贷|Annual saving if fully used to repay debt'],
 ['挤兑压力|Run stress','G = max(0, Dw − C − A(1 − h))',['提款率 %|Withdrawals %',35,0,100,1],['折价 %|Haircut %',20,0,100,1],['现金|Cash',100000,0,500000,10000],(w,h,c)=>Math.max(0,10000*w-c-300000*(1-h/100)),'存款 100 万，可售资产 30 万，结果为缺口|Gap on 1m deposits and 300k saleable assets'],
 ['久期|Duration','ΔP ≈ −D × P × Δy',['修正久期|Modified duration',5,0,20,.1],['利率变动 bp|Change bp',50,-200,200,5],(d,b)=>-d*100000*b/10000,'10 万元债券估计价格变动，忽略凸性|Estimated change on 100k, ignoring convexity'],
 ['资金成本|Funding cost','I = P × r × t / 365',['年利率 %|Rate %',5,0,20,.1],['天数|Days',90,1,365,1],(r,d)=>100000*r*d/36500,'10 万本金单利|Simple interest on 100k'],
 ['现金流折现|Discounting','PV = FV / (1 + r)ⁿ',['折现率 %|Rate %',5,0,30,.25],['年数|Years',3,1,25,1],(r,n)=>100000/(1+r/100)**n,'未来 10 万的现值|Present value of 100k'],
 ['货币乘数|Deposit multiplier','m = 1 / r',['准备金率 %|Reserve ratio %',10,1,100,1],r=>100/r,'简化上限，假设无现金漏损、无超额准备金，不预测实际信贷。|Stylised ceiling without cash leakage or excess reserves. Not a credit forecast.'],
 ['外汇对冲|FX hedge','C = N × (hF + (1 − h)S)',['对冲比例 %|Hedge %',60,0,100,5],['到期即期|Spot at maturity',7.5,6,9,.01],(h,s)=>100000*(h*.072+(1-h/100)*s),'支付 10 万美元的人民币成本，远期 7.2|CNY cost of USD 100k payable at a 7.2 forward'],
 ['利率互换|Rate swap','Net = N × (L − K) × 0.25',['浮动 %|Floating %',4,0,12,.1],['固定 %|Fixed %',3,0,12,.1],(l,k)=>1000000*(l-k)/400,'付固定收浮动，名义 100 万，季度净收款|Quarterly net receipt on 1m, pay fixed'],
 ['汇率曲线|FX curve','CNY / USD',['示例日|Sample day',1,1,12,1],d=>[7.1,7.14,7.09,7.18,7.17,7.21,7.15,7.11,7.19,7.25,7.2,7.23][d-1],'模拟序列，不是历史报价|Synthetic series, not historical quotes']
]
let ixModel=0
function models(){
 const m=ixModels[ixModel]
 return '<div class="ix-wrap">'+ixNav()+'<h1>'+choose(ixTitles[2])+'</h1><div class="ix-choices">'+ixModels.map((v,i)=>btn(ixWord(v[0]),'ixModel='+i+';draw()',ixModel===i?'active':'')).join('')+'</div><div class="ix-paper"><h2>'+m[1]+'</h2>'+m.slice(2,-2).map(([k,v,a,b,d])=>'<label>'+ixWord(k)+' <b>'+v+'</b><input type="range" min="'+a+'" max="'+b+'" step="'+d+'" value="'+v+'" oninput="updateModel()"></label>').join('')+'<output id="modelVal"></output><p>'+ixWord(m.at(-1))+'</p><div id="curve"></div></div></div>'
}
function updateModel(){
 const m=ixModels[ixModel],f=m.at(-2),values=Array.from(document.querySelectorAll('.ix-paper input'),(el,i)=>{el.previousElementSibling.textContent=el.value;m[i+2][1]=+el.value;return +el.value})
 $('#modelVal').textContent=f(...values).toLocaleString(en?'en-US':'zh-CN',{maximumFractionDigits:5})
 const [,v,a,b,d]=m[2],n=Math.min(80,Math.round((b-a)/d)),ys=Array.from({length:n+1},(_,i)=>f(a+i*(b-a)/n,...values.slice(1))),lo=Math.min(...ys),span=Math.max(...ys)-lo||1
 const pos=y=>108-94*(y-lo)/span
 $('#curve').innerHTML='<svg viewBox="0 0 600 124"><path stroke="#afc6b5" fill="none" d="M10 108H590"/><polyline fill="none" stroke="#276c62" stroke-width="3" points="'+ys.map((y,i)=>[10+580*i/n,pos(y)].join(',')).join(' ')+'"/><circle r="6" fill="#ac5928" cx="'+(10+580*(v-a)/(b-a))+'" cy="'+pos(f(...values))+'"/></svg><small>'+ixWord(m[2][0])+' · '+a+' → '+b+'</small>'
 $('#curve svg').onpointerdown=e=>{const r=e.currentTarget.getBoundingClientRect(),el=$('.ix-paper input');el.value=a+((e.clientX-r.left)/r.width*600-10)/580*(b-a);updateModel()}
}
function historyTrail(){
 return '<div class="ix-wrap">'+ixNav()+'<h1>'+choose(ixTitles[3])+'</h1>'+moneyEras.map(([date,name,q,body],i)=>'<details class="ix-era" '+(!i?'open':'')+'><summary>'+guideT(date)+'　'+guideT(name)+'</summary><h2>'+guideT(q)+'</h2><p>'+guideT(body)+'</p><a href="'+langPath('guide/18/'+(i+1))+'">'+t('阅读专题','Explore')+'</a></details>').join('')+'</div>'
}
function wireScroll(labels){
 const parts=[...document.querySelectorAll('.story-part')]
 const box=$('#ix-ledger')
 let prior=-1
 function render(){
  if(!box.isConnected){window.removeEventListener('scroll',render);return}
  const i=Math.max(0,parts.filter(p=>p.getBoundingClientRect().top<=innerHeight*.55).length-1)
  if(i===prior)return
  prior=i
  parts.forEach((p,j)=>p.classList.toggle('reading-now',i===j))
  box.innerHTML='<small>USD　 ·　0'+(i+1)+' / 05</small><h3>'+parts[i].querySelector('h2').textContent+'</h3>'+
   [[1,125000-(i>0?100000:0)],[5,5000+(i===4?100000:0)]].map(([j,v])=>'<div>'+labels[j]+'<b>'+money(v)+'</b></div>').join('')+
   '<hr>'+wire.changes[i].map(c=>'<div>'+labels[c.account]+'<b>'+formatDelta(c)+'</b></div>').join('')+
   '<div class="ix-dots">'+parts.map((p,n)=>btn('0'+(n+1),'document.getElementById(\'wire-part-'+n+'\').scrollIntoView({block:\'center\'})',n===i?'active':'')).join('')+'</div>'
 }
 window.addEventListener('scroll',render,{passive:true});render()
}
function ixQuick(){
 if($('dialog.ix-pop'))return
 const dialog=document.createElement('dialog');dialog.className='ix-pop'
 dialog.innerHTML='<form><label>'+t('快速搜索','Quick search')+'<input type="search" autocomplete="off" placeholder="'+t('搜索退汇、信用证、现金池…','Search wires, credit, liquidity…')+'" ></label><div></div><button type="button">'+t('关闭','Close')+' · Esc</button></form>'
 document.body.append(dialog)
 const input=dialog.querySelector('input'),results=dialog.querySelector('div')
 if(!entries.length)entries=createIndex()
 function show(){
  const prev=[findText,group];findText=input.value;group=0
  const matches=ranked().slice(0,input.value?7:4);[findText,group]=prev
  results.innerHTML=matches.map(r=>'<a href="'+langPath(r.target)+'">'+choose(r.names)+'</a>').join('')||t('没有匹配结果','No results')
 }
 dialog.onkeydown=e=>{
  if(e.key==="Escape"){e.preventDefault();dialog.close();return}
  if(!['ArrowDown','ArrowUp'].includes(e.key))return
  e.preventDefault()
  const opts=[input,...results.querySelectorAll('a')]
  opts[(opts.indexOf(document.activeElement)+(e.key==='ArrowDown'?1:-1)+opts.length)%opts.length].focus()
 }
 input.oninput=show
 dialog.querySelector('form').onsubmit=e=>{e.preventDefault();results.querySelector('a')?.click()}
 dialog.onclick=e=>{if(e.target===dialog||e.target.closest('button,a'))dialog.close()}
 dialog.onclose=()=>dialog.remove()
 show();dialog.showModal();input.focus()
}
function ixDecorate(){
 if(!document.createTreeWalker)return
 const main=$('main')
 if(page===13||page===14){
  const parts=main.querySelectorAll('article h2,article p')
  const anchor=new URLSearchParams(location.search)
  const n=Number(anchor.get('paragraph'))
  if(anchor.get('article')===sectionPath()&&Number.isInteger(n)&&parts[n])requestAnimationFrame(()=>parts[n].scrollIntoView({block:'center'}))
 }
 if(page===0||page===19)mountEarth()
 if(page===21)updateModel()
 if(page===1||page===13||page===14){
  const lex={'Fedwire':t('美国的实时全额结算系统','US real-time gross settlement system'),'SWIFT':t('金融报文网络，报文与资金结算是不同环节。','Financial messaging network. Messaging and settlement are separate.'),'代理行':'为其他银行提供账户或支付服务的银行。','correspondent bank':'A bank providing account or payment services to another bank.','准备金':'这里指银行存放在央行的资金。','信用证':'开证行在相符交单时按约承担付款等义务。','FX':t('外汇兑换','Foreign exchange')}
  for(const p of main.querySelectorAll('article p')){
   const walker=document.createTreeWalker(p,4);let node
   while(node=walker.nextNode()){
    if(node.parentElement.closest('a,button'))continue
    const m=node.data.match(/Fedwire|SWIFT|代理行|correspondent bank|准备金|信用证|\bFX\b/)
    if(!m)continue
    const token=document.createElement('button')
    token.className='ix-term';token.textContent=m[0];token.dataset.note=lex[m[0]];token.title=lex[m[0]]
    token.onclick=()=>token.classList.toggle('pinned')
    token.onblur=()=>token.classList.remove('pinned')
    node.splitText(m.index).splitText(m[0].length);node.nextSibling.replaceWith(token);break
   }
  }
 }
 for(const table of main.querySelectorAll('table')){
  if(table.querySelector('input,button,select')||!table.tBodies.length)continue
  const bar=document.createElement('div');bar.className='ix-export'
  const data=()=>Array.from(table.rows).filter(r=>!r.hidden).map(r=>Array.from(r.cells,c=>c.innerText.trim())).map(r=>r.join('\t')).join('\n')
  bar.innerHTML='<button>'+t('复制表格','Copy table')+'</button><button>'+t('导出 TSV','Export TSV')+'</button>'
  bar.firstChild.onclick=async()=>{try{await navigator.clipboard.writeText(data());bar.firstChild.textContent=t('已复制','Copied')}catch{window.prompt(t('复制','Copy'),data())}}
  bar.lastChild.onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+data()],{type:'text/tab-separated-values'}));a.download='MoneyAtlas.tsv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
  if(table.tHead&&table.tBodies[0].rows.length>2&&!table.querySelector('[rowspan],[colspan]')){
   const search=document.createElement('input'),body=table.tBodies[0]
   search.placeholder=t('筛选表格','Filter rows');search.type='search'
   search.oninput=()=>Array.from(body.rows).forEach(r=>r.hidden=!r.textContent.toLowerCase().includes(search.value.toLowerCase()))
   bar.prepend(search)
   Array.from(table.tHead.rows[0].cells).forEach((cell,i)=>{
    const sort=document.createElement('button')
    sort.textContent=t('排序','Sort');sort.title=t('排序','Sort')+' '+cell.textContent
    let dir=1
    sort.onclick=()=>{
     const value=r=>r.cells[i]?.textContent.replace(/,/g,'').trim()||''
     const rows=Array.from(body.rows)
     rows.sort((a,b)=>dir*(Number.isFinite(+value(a))&&Number.isFinite(+value(b))?+value(a)- +value(b):value(a).localeCompare(value(b),undefined,{numeric:true})))
     body.append(...rows);dir*=-1
    }
    cell.append(sort)
   })
  }
  table.after(bar)
 }
}
function ixStart(){
 if(!document.createTreeWalker)return
 let lastY=0,manualUntil=0
 for(const event of ['wheel','touchmove'])window.addEventListener(event,()=>manualUntil=performance.now()+350,{passive:true})
 window.addEventListener('scroll',()=>{
  const head=$('header')
  if(Math.abs(scrollY-lastY)<10&&scrollY>100)return
  head.classList.toggle('folded',performance.now()<manualUntil&&scrollY>150&&scrollY>lastY&&!head.matches(':focus-within')&&!$('dialog[open]'))
  lastY=scrollY
 },{passive:true})
 const progress=document.createElement('div');progress.id='ix-progress';document.body.append(progress)
 const update=()=>progress.style.width=Math.min(100,100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+'%'
 window.addEventListener('scroll',update,{passive:true})
 const dock=document.createElement('div');dock.className='ix-dock';document.body.append(dock)
 function refresh(){
  dock.innerHTML='<button aria-label="'+t('日夜模式','Theme')+'">'+t('日夜','Theme')+'</button><button>'+t('分享','Share')+'</button><button aria-label="'+t('回到顶部','Back to top')+'">'+t('顶部','Top')+'</button>'
  dock.firstChild.onclick=()=>{const dark=document.documentElement.classList.toggle('ix-dark');try{localStorage.setItem('ma-dark',String(dark))}catch{}}
  dock.lastChild.onclick=()=>scrollTo(0,0)
  dock.children[1].onclick=async()=>{
   let href=page===1?location.href.split('#')[0]+langPath('wire/'+(1+Math.max(0,[...document.querySelectorAll('.story-part')].filter(p=>p.getBoundingClientRect().top<=innerHeight*.55).length-1))):location.href
   if(page===13||page===14){
    const link=new URL(href),parts=[...document.querySelectorAll('main article h2,main article p')]
    const i=parts.findIndex(el=>el.getBoundingClientRect().bottom>=innerHeight*.28)
    if(i>=0){link.searchParams.set('article',sectionPath());link.searchParams.set('paragraph',i);href=link.href}
   }
   try{await navigator.clipboard.writeText(href);dock.children[1].textContent=t('已复制','Copied')}catch{prompt(t('复制链接','Copy link'),href)}
  }
  update()
 }
 try{document.documentElement.classList.toggle('ix-dark',localStorage.getItem('ma-dark')==='true')}catch{}
 new MutationObserver(refresh).observe($('header'),{childList:true});refresh()
}
