const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const path=require('node:path')
const root=require('node:url').pathToFileURL(path.resolve(process.env.OFFLINE?'dist/MoneyAtlas-26.html':'index.html')).href
async function run(){
 const browser=await chromium.launch(process.env.CHROME_CHANNEL?{channel:process.env.CHROME_CHANNEL}:{})
 try{
 const p=await browser.newPage({viewport:{width:360,height:780}})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.setDefaultTimeout(5000)
 await p.context().setOffline(true)
 await p.goto(root+'#/zh/tools')
 assert.match(await p.innerText('#balance'),/4000.00/)
 await p.fill('#recon input:last-of-type >> nth=6','109000')
 assert.match(await p.innerText('#balance'),/　0.00$/)
 await p.selectOption('#corridor','de-cn')
 assert.match(await p.innerText('#choices'),/99,975/)
 await p.goto(root+'#/zh/explore')
 for(const q of ['拍卡','扫码','退汇','信用证','IBPS','MEPS+']){
  await p.fill('#lookup',q)
  assert.ok(await p.locator('.match').count(),q)
 }
 for(const lang of ['zh','en']){
  for(const slug of Object.keys(require('../content/practice.json'))){
   await p.goto(root+'#/'+lang+'/field/'+slug)
   await p.waitForFunction(title=>document.querySelector('main h1')?.textContent===title,require('../content/practice.json')[slug].title[lang==='en'?1:0])
   assert.equal(await p.locator('aside time').count(),require('../content/practice.json')[slug].refs.length)
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),slug)
  }
 }
 assert.deepEqual(errors,[])
 console.log('Practice, bilingual sources, search and reconciliation passed')
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
