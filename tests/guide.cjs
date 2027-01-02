// No dependency test. Use the same ordered scripts as the browser build.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const read=path=>fs.readFileSync(require('node:path').join(__dirname,'..',path),'utf8')
const html=read(process.env.OFFLINE?'dist/MoneyAtlas-26.html':'index.html').replace(/\?v=\d+(?=\x22)/g,'')
const locations=new Map()
function el(s){
 if(!locations.has(s))locations.set(s,{innerHTML:'',textContent:'',querySelector:()=>null,focus(){},scrollIntoView(){},querySelectorAll:()=>[],remove(){},insertAdjacentHTML(){}})
 return locations.get(s)
}
const ctx=vm.createContext({location:{hash:'#/zh/home'},document:{
  documentElement:{classList:{toggle(){}}},body:{},querySelector:el,querySelectorAll:()=>[],getElementById:id=>el('#'+id),addEventListener(){},
 },matchMedia:()=>({matches:false}),window:{addEventListener(){}},history:{replaceState(a,b,hash){ctx.location.hash=hash},pushState(a,b,hash){ctx.location.hash=hash}},
 scrollTo(){},console})
const run=str=>vm.runInContext(str,ctx)
for(const [,src] of html.matchAll(/<script defer src="([^"]+)"/g)){
 run(src.startsWith('data:')?Buffer.from(src.split(',')[1],'base64').toString():read(src))
}
assert.match(el('main').innerHTML,/guide\/20\/1/)
assert.equal(run('new Set(createIndex().map(row=>row.target)).size'),145)
assert.equal(run('new Set(markets.map(row=>row[0])).size'),50)
assert.equal(run("markets.filter(row=>row[4]==='SEPA').length"),41)
for(const lang of ['zh','en']){
 for(const path of run('createIndex().filter(row=>row.kind===6).map(r=>r.target)')){
  ctx.location.hash='#/'+lang+'/'+path
  run('readAddress()')
  const body=el('main').innerHTML
  assert.equal(run('sectionPath()'),path)
  assert.ok(!body.includes('undefined')&&!body.includes('NaN'),path)
  assert.ok(body.includes('g-title'))
  const [z,e,copy,eng]=run('guideInsights[guideNo][guideItem]')
  assert.ok(body.includes('class="ma-further"'),path)
  if(!path.startsWith('guide/25/')){
    assert.ok(body.includes(lang==='zh'?z:e)&&body.includes(lang==='zh'?copy:eng),path)
  }else assert.ok(!body.includes('class="ma-why"'))
  if([21,22].includes(+path.split('/')[1]))for(const obs of [0,1]){
    const answer=run('guideT(payGuides[guideNo-21][guideItem]['+(3+obs)+'][1])')
    assert.ok(el('main').innerHTML.includes(answer))
  }
 }
 for(const id of run('markets.map(m=>m[0])')){
  run('displayMarket("'+id+'")')
  assert.match(el('#g-market').innerHTML,/https:\/\//)
  assert.ok(!el('#g-market').innerHTML.includes('undefined'))
 }
}
for (const [q,result] of [['新加坡','SG'],['雇主x',null],['英格兰银行','GB'],['Lynx','CA'],['香港','HK'],['SEPA',41],['人民币','CN'],['US',1],['UK',1],['ACH','US']]){
 ctx.q=q
 const matches=run('directoryQuery=q;marketMatches().map(m=>m[0])')
 if(typeof result==='number')assert.equal(matches.length,result)
 else if(result)assert.ok(matches.includes(result),q)
 else assert.equal(matches.length,0)
}
for(const [n,signs] of [[0,'−+'],[1,'−−−+++'],[2,'−−−−−+++']]){
 for(const value of [1000,10000,100000]){
  const book=run('bookSize='+value+';bankView('+n+')')
  const deltas=[...book.matchAll(/<b>([−+])([\d,]+)<\/b>/g)]
  assert.equal(deltas.map(x=>x[1]).join(''),signs)
  assert.ok(deltas.every(x=>Number(x[2].replaceAll(',',''))===value))
 }
}
for(const [q,count] of [['cips 人民币',3],['Ｈ２Ｈ',3],['银企直联',5],['金本位',1],['Lydia',1],['Nostro',2]]){
 ctx.q=q
 assert.equal(run('entries=createIndex();findText=q;ranked().length'),count,q)
}
console.log('51 guide targets, bilingual content, 50 markets, 9 ledger scenarios, filters and decision branches passed.')

// Extended checks. Manual steps must never schedule an advance.
const array=expression=>Array.from(run(expression))
for(let i=0;i<4;i++)for(const n of [10000,100000,1000000]){
 const a=array(`flowBalance(${i},0,${n})`),b=array(`flowBalance(${i},1,${n})`)
 assert.equal(a[4],0);assert.equal(b[4],0)
 assert.equal(a[0]+b[0],0);assert.equal(a[3]+b[3],0)
}
assert.deepEqual(array('labCompute(0,[100000,25])'),[75000,25000,75000])
assert.deepEqual(array('labCompute(0,[900,100])'),[0,900,0])
assert.ok(Math.abs(run('labCompute(1,[1.11,4,2,360])[0]')-1.131764705882353)<1e-12)
assert.equal(run('labCompute(1,[1.25,3,3,90])[2]'),0)
assert.ok(run('labCompute(1,[1.11,-1,3,180])[0]')<1.11)
assert.deepEqual(array('labCompute(2,[10000,7.2,25,80])'),[72260,180,7.226])
assert.deepEqual(array('labCompute(3,[6000,1000,9000,5000])'),[2000,-2000,3000])
assert.deepEqual(array('labCompute(3,[6000,3000,9000,3000])'),[0,0,3000])
for(const invalid of ['0,[1,-1]','1,[0,4,2,360]','1,[1,2,3,1.5]','2,[0,8,2,0]','3,[0,0,0,NaN]','3,[0,1,2]'])assert.equal(run('labCompute('+invalid+')'),null)
for(let i=0;i<4;i++)for(const bound of ['min','max','initial']){
 const v=array(`labCompute(${i},labCases[${i}].fields.map(f=>f.${bound}))`)
 assert.ok(v.length===3&&v.every(Number.isFinite))
}
assert.equal(run('atlasEdges.length'),20)
for(let a=0;a<16;a++)for(let b=0;b<16;b++){
 const path=array(`relationPath(${a},${b})`)
 assert.equal(path[0],a);assert.equal(path.at(-1),b)
 assert.equal(path.length,new Set(path).size)
 for(let k=1;k<path.length;k++)assert.ok(run(`neighbours(${path[k-1]}).includes(${path[k]})`))
}
const goto=p=>{ctx.location.hash='#/'+p;run('readAddress()')}
ctx.setTimeout=ctx.setInterval=()=>assert.fail('Unrequested automatic step')
for(const lang of ['zh','en']){
 for(let i=0;i<5;i++){
  goto(lang+'/guide/25/'+(i+1))
  for(const choice of [0,1,2]){
   run('answerRisk('+choice+')')
   assert.ok(el('main').innerHTML.includes('class="ma-why"'))
   assert.ok(el('main').innerHTML.includes(run('guideT(riskCases[guideItem].reason)')))
  }
  run('answerRisk(null)')
  assert.equal(run('riskAnswers[guideItem]'),null)
 }
 for(const type of ['motion','walk']){
  let count=0
  for(let n=1;n<=8;n++){
   const path=type+'/'+n
   goto(lang+'/'+path)
   assert.equal(run('sectionPath()'),path)
   const base=type==='motion',max=run(base?'films[film].length-4':'sceneLength()')
   for(let i=0;i<max;i++){
    const expected=run(base?'wordsFor(decodeShot(films[film]['+(i+4)+']).body)':'scenes[sceneId].steps['+i+'][en?6:5]')
    assert.ok(el('main').innerHTML.includes(expected),path+' '+i)
    count++
   }
   assert.equal((el('main').innerHTML.match(/class="story-part"/g)||[]).length,max)
   assert.doesNotMatch(el('main').innerHTML,/ma-controls|ma-play|film-play|Playback speed|播放速度|下一步|undefined|NaN/)
   goto(lang+'/home')
  }
  assert.equal(count,29)
 }
}
const storage=new Map()
ctx.localStorage={setItem:(key,value)=>storage.set(key,value)}
run("readingState={saved:['bad-url'],done:[]}")
goto('zh/guide/26/16')
run("readingShelf('save');readingShelf('done')")
goto('en/home')
const shelf=el('#reading-shelf').innerHTML
assert.ok(shelf.includes('#/en/guide/26/16')&&!shelf.includes('bad-url'))
assert.deepEqual(JSON.parse(storage.get('ma-reading-v1')),{last:'guide/26/16',saved:['guide/26/16'],done:['guide/26/16']})
for(const invalid of ['guide/26/17','guide/24/08','walk/99','motion/0','guide/18/-1']){
 goto('zh/'+invalid)
 assert.equal(run('page'),18)
}
assert.deepEqual(array("groups.map((g,i)=>i===0?entries.length:entries.filter(r=>r.kind===i).length)"),[145,14,9,5,5,9,51,16,12,24])
console.log('Flows, maths, 256 graph paths, 5 risk exercises, 58 continuous sections per language and reading state passed.')

for(const lang of ['zh','en'])for(const section of ['globe','decisions','models','timeline']){
 run("location.hash='#/"+lang+"/"+section+"';readAddress()")
 assert.equal(run("sectionPath()"),section)
 assert.ok(!el('main').innerHTML.includes('undefined'))
}
assert.equal(run('quoteTrip()[0][3]'),100010)
assert.equal(run('dilemmas.length'),8)
assert.ok(run('ixModels.every(m=>Number.isFinite(m.at(-2)(...m.slice(2,-2).map(item=>item[1]))))'))
console.log('Interactive routes and models passed')

assert.equal(run("transferSteps().map(r=>r[0]).join(',')"),'debit,message,nostro,settle,credit')
assert.ok(run("transferSteps()[3][2].includes('−USD 100,000') && transferSteps()[3][2].includes('+USD 100,000')"))
assert.ok(run("trip.dst=2;transferSteps()[1][0]==='fx' && transferSteps().at(-1)[2].includes('GBP 79,840')"))
run('trip.dst=0')
for(const lang of ['zh','en']){
 goto(lang+'/home')
 const cover=el('main').innerHTML
 assert.match(cover,/<canvas [^>]*aria-label="[^"]+"><\/canvas>/)
 assert.ok(cover.includes('atlas-hero') && cover.includes('market-map') && !cover.includes('data-trip='))
 assert.equal((cover.match(/data-market=/g)||[]).length,18)
 assert.ok(!/undefined|NaN/.test(cover))
 assert.match(el('header').innerHTML,/MoneyAtlas/)
 assert.match(el('header').innerHTML,/ixQuick\(\)/)
 goto(lang+'/globe')
 assert.match(el('main').innerHTML,/data-trip="sum"/)
 assert.match(el("main").innerHTML,/<canvas [^>]*aria-label="[^"]+"><\/canvas>/)
}
// Exercise the cover, its route-specific amounts and the bilingual drawings.
ctx.document.querySelectorAll=selector=>selector==='.passage button'?[el('choice0'),el('choice1'),el('choice2')]:[]
for(const lang of ['zh','en']){
 goto(lang+'/home')
 for(const i of [0,1,2]){
  run('choosePassage('+i+')')
  const home=el('main').innerHTML
  assert.ok(home.includes('ledger-walk')&&home.includes('class="passage"'))
  assert.ok(home.includes(run('rails[trip.dst][1]+" "+money(quoteTrip()[0][2])')))
  for(let n=0;n<run('transferSteps().length');n++){
   run('ledgerFocus('+n+')')
   assert.ok(el('.ledger-detail').innerHTML.includes(run('transferSteps()['+n+'][2]')))
   assert.doesNotMatch(el('.ledger-detail').innerHTML,/undefined|NaN/)
  }
 }
}
assert.ok(run("coastPath.length>20000"))
const calls=[]
const pen=new Proxy({createRadialGradient:()=>({addColorStop(){}}),getImageData:()=>({data:new Uint8Array(720*360*4).fill(255)})},{get:(o,k)=>o[k]||((...args)=>{if(k==='arc'||k==='fillText')calls.push(args)})})
ctx.Path2D=class {}
ctx.document.createElement=()=>({getContext:()=>pen})
ctx.requestAnimationFrame=()=>{}
ctx.setTimeout=(fn,ms)=>{assert.equal(fn.name,"refreshClock");assert.equal(ms,30000)}
const mockCanvas={getContext:()=>pen}
const panel=el('.earth')
panel.querySelector=s=>s==='canvas'?mockCanvas:el(s)
el('.flowBox').before=()=>{}
for(const path of ['zh/home','en/globe']){
 goto(path)
 calls.length=0
 run('mountEarth()')
 assert.ok(calls.length>5)
 assert.ok(calls.every(args=>args.every(v=>typeof v!=='number'||Number.isFinite(v))))
}
console.log('Nocturne routes, balances, ledger and canvas drawing calls passed.')
