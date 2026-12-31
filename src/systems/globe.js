// Orthographic globe. Reuse the atlas's schematic coastline for offline rendering.
let departure=5, globeDots, globePaused
function mountGlobe(){
 const panel=document.querySelector('#orbit')
 const ids=rails.map((_,i)=>i).filter(i=>filter<0||rails[i][6]===filter)
 if(departure===rail)departure=rail===5?0:5
 if(globePaused===undefined)globePaused=matchMedia('(prefers-reduced-motion: reduce)').matches
 const options=(list,value)=>list.map(i=>'<option value="'+i+'" '+(i===value?'selected':'')+'>'+rails[i][en?3:2]+' · '+rails[i][1]+'</option>').join('')
 panel.innerHTML='<canvas width="960" height="840" tabindex="0" aria-label="'+t('拖动地球或用方向键旋转','Drag or use arrow keys to rotate')+'"></canvas><div class="orbitside"><small>'+t('跨境路线模拟','TRANSFER SIMULATION')+'</small>'+
 '<label>'+t('汇出市场','From')+'<select id="origin">'+options(rails.map((_,i)=>i).filter(i=>i!==rail),departure)+'</select></label>'+
 '<label>'+t('收款市场','To')+'<select id="arrival">'+options(ids,rail)+'</select></label>'+
 '<h3>'+rails[rail][0]+'</h3><p>'+rails[rail][en?8:7]+'</p>'+
 '<div><button id="centerGeo">'+t('定位路线','Recenter')+'</button> <button id="playGeo"></button></div>'+
 '<small>'+t('拖动旋转，点击金色节点切换市场。连线仅示意汇款方向，不表示系统直连或真实交易。','Drag to rotate. Select a gold point to change markets. Arcs show direction only, not live transfers or direct links.')+'</small></div>'
 const get=id=>panel.querySelector('#'+id)
 get('origin').onchange=e=>{departure=+e.target.value;mountGlobe()}
 get('arrival').onchange=e=>select(+e.target.value)
 function select(i){if(i===departure)departure=rail;rail=i;draw()}
 const canvas=panel.querySelector('canvas'),ctx=canvas.getContext('2d'),rad=Math.PI/180
 const {sin,cos,atan2,asin,hypot}=Math
 const unit=(a,b)=>[sin(a*rad)*cos(b*rad),sin(b*rad),cos(a*rad)*cos(b*rad)]
 const points=rails.map(r=>unit(r[4],r[5]))
 const a=points[departure],b=points[rail]
 const angle=Math.acos(a.reduce((sum,n,i)=>sum+n*b[i],0))
 const arc=t=>a.map((v,i)=>(v*sin((1-t)*angle)+b[i]*sin(t*angle))/sin(angle))
 if(!globeDots){
   globeDots=[]
   const land=new Path2D(document.querySelector('.world path').getAttribute('d'))
   for(let y=-80;y<83;y+=1.65)for(let x=-180;x<180;x+=1.65/cos(y*rad)){
     if(ctx.isPointInPath(land,360+x*2,180-y*2))globeDots.push(unit(x,y))
   }
 }
 let lon,lat,drag,hits=[],time=.65,previous=0,frame
 const ocean=ctx.createRadialGradient(375,270,12,480,420,349)
 ocean.addColorStop(0,'#27616a');ocean.addColorStop(1,'#08242d')
 function center(){
   const [x,y,z]=arc(.5)
   lon=atan2(x,z);lat=asin(y)*.68
   paint()
 }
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
   ctx.clearRect(0,0,960,840)
   circle(480,420,351,'#749f97');circle(480,420,349,ocean)
   for(let x=0;x<360;x+=15)line(t=>project(unit(x,180*t-90)),60,'#a1d7cd39',1)
   for(let y=-75;y<=75;y+=15)line(t=>project(unit(t*360,y)),120,'#a1d7cd39',1)
   ctx.fillStyle='#8cc0b4'
   for(const p of globeDots){const [x,y,z]=project(p);if(z>0)ctx.fillRect(x-2,y-2,4,4)}
   const flight=t=>project(arc(t),349+54*sin(t*Math.PI))
   line(flight,100,'#f9cf89',4)
   const [x,y,z]=flight(time)
   if(z>0){circle(x,y,18,'#fcf3b548');circle(x,y,8,'white')}
   hits=[]
   for(const i of new Set([...ids,departure,rail])){
     const [u,v,w]=project(points[i])
     if(w<0)continue
     const selected=i===rail||i===departure
     circle(u,v,selected?15:11,'#102e36')
     circle(u,v,selected?11:7,i===rail?'#ff8962':'#ffda91')
     if(ids.includes(i))hits.push({i,u,v})
     if(selected){
       ctx.font='bold 24px Arial';ctx.textAlign='center';ctx.fillStyle='#fff9e7'
       ctx.lineWidth=5;ctx.strokeStyle='#092c34'
       const top=v+(i===rail?43:-24)
       ctx.strokeText(rails[i][1],u,top);ctx.fillText(rails[i][1],u,top)
     }
   }
 }
 function tick(now){
   if(!panel.isConnected||!canvas.isConnected||globePaused)return
   if(now-previous>40){time=(time+Math.min(now-previous,80)/3800)%1;previous=now;paint()}
   frame=requestAnimationFrame(tick)
 }
 function playback(){
   cancelAnimationFrame(frame)
   get('playGeo').textContent=globePaused?t('播放','Play'):t('暂停','Pause')
   if(!globePaused)frame=requestAnimationFrame(tick)
 }
 get('playGeo').onclick=()=>{globePaused=!globePaused;playback()}
 get('centerGeo').onclick=center
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,lon,lat]}
 canvas.onpointermove=e=>{
   if(!drag)return
   lon=drag[2]-(e.clientX-drag[0])*3/canvas.clientWidth
   lat=Math.max(-1.55,Math.min(1.55,drag[3]+(e.clientY-drag[1])*3/canvas.clientWidth));paint()
 }
 canvas.onpointercancel=()=>drag=null
 canvas.onpointerup=e=>{
   if(!drag)return
   const click=hypot(e.clientX-drag[0],e.clientY-drag[1])<6;drag=null
   if(!click)return
   const rect=canvas.getBoundingClientRect()
   const dist=p=>hypot((e.clientX-rect.left)*960/rect.width-p.u,(e.clientY-rect.top)*840/rect.height-p.v)
   const hit=hits.sort((m,n)=>dist(m)-dist(n))[0]
   if(hit&&dist(hit)<32)select(hit.i)
 }
 canvas.onkeydown=e=>{
   if(!e.key.startsWith('Arrow'))return
   e.preventDefault()
   lon+=.17*((e.key==='ArrowRight')-(e.key==='ArrowLeft'))
   lat=Math.max(-1.55,Math.min(1.55,lat+.15*((e.key==='ArrowUp')-(e.key==='ArrowDown'))));paint()
 }
 center();playback()
}
