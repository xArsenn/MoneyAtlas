const fs=require('node:fs')
const { chromium }=require('playwright')
const { pathToFileURL }=require('node:url')
const assert=require('node:assert/strict')
const root=pathToFileURL(require('node:path').resolve(__dirname,'..')).href+'/'
const inv=require('../content/us073.json')
const slugs=Object.keys(require('../content/practice.json')).concat(require('../content/essays.json').map(a=>'read-'+a.id))
const html=p=>fs.readFileSync(require('node:path').join(__dirname,'..',p),'utf8')
for(const lang of ['zh','en'])for(const slug of slugs){
 const s=html(lang+'/'+slug+'/index.html')
 assert.ok(s.includes('class="journal"'),slug)
 assert.doesNotMatch(s,/[☆★◐◎⛶✥↺↕◉]|<img\b|\.webp|og:image|<svg|class="seal"|images\//i)
 if(slug==='cn-us'){
  for(const x of [inv.nostro,inv.nostro-(inv.face-inv.advance)])assert.ok(s.includes(x.toLocaleString('en-US')))
  assert.doesNotMatch(s,/150,000/)
 }
}
async function run(){
 const b=await chromium.launch(process.env.CHROME_CHANNEL?{channel:process.env.CHROME_CHANNEL}:{})
 try{
  for(const [w,l] of [[360,'zh'],[1280,'en']]){
   const p=await b.newPage({viewport:{width:w,height:850}})
   const errors=[]
   p.on('pageerror',e=>errors.push(e.message))
   await p.context().setOffline(true)
   const open=async route=>{
    await p.goto(root+route)
    await p.waitForSelector('.journal')
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),route)
   }
   await p.goto(root+'index.html#/'+l+'/home')
   assert.equal(await p.locator('header svg,header img,.seal,[data-toggle],.flowTabs').count(),0)
   assert.equal(await p.locator('.route-books>div,[data-trip]').count(),0)
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
   await p.click('.currencies [data-market="2"]')
   assert.match(await p.innerText('#market-note'),/CHAPS/)
   await p.click('.entry-links a[href$="/globe"]')
   await p.waitForSelector('.route-books>div')
   assert.equal(await p.locator('.route-books>div').count(),5)
   await p.click('.route-books>div:nth-child(4)')
   assert.match(await p.innerText('.route-books [aria-pressed=true]'),/Fedwire/)
   assert.ok(await p.locator('#find span').isVisible())
   await open(l+'/cn-us/index.html')
   await p.fill('[data-model=route] input','80000')
   const result=k=>p.locator('[data-model='+k+'] .result-lab').innerText()
   assert.match(await result('route'),/180,000/)
   await p.selectOption('[data-model=messages] select','6')
   assert.match(await result('messages'),/pacs.004/)
   await open(l+'/read-3/index.html')
   assert.match(await result('net'),/270[\s\S]*100[\s\S]*20/)
   await p.fill('[data-model=net] input:first-of-type >> nth=2','100')
   assert.match(await result('net'),/290/)
   await open('dist/MoneyAtlas-26.html#/'+l+'/field/coffee')
   assert.match(await result('fee'),/9,940/)
   await p.fill('[data-model=fee] label:first-child input','5000')
   assert.match(await result('fee'),/4,970/)
   await open(l+'/cn/index.html')
   await p.selectOption('[data-model=market] label:first-child select','5')
   assert.match(await result('market'),/MEPS/)
   assert.deepEqual(errors,[])
   await p.close()
  }
 }finally{await b.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
