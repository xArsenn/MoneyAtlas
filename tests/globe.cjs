const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const url=name=>require('node:url').pathToFileURL(require('node:path').resolve(__dirname,'..',name)).href
async function check(){
 const browser=await chromium.launch(process.env.CHROME_CHANNEL?{channel:process.env.CHROME_CHANNEL}:{})
 try{
  const p=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'})
  p.setDefaultTimeout(6000)
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  await p.goto(url('index.html')+'#/zh/systems/15')
  await p.selectOption('#arrival','1')
  await p.selectOption('#origin','3')
  assert.equal(await p.innerText('#orbit h3'),'Pix')
  assert.equal(await p.locator('#playGeo').count(),0)
  await p.locator('#orbit canvas').press('ArrowRight')
  await p.click('#centerGeo')
  await p.goto(url('compare.html'))
  const api='https://api.frankfurter.dev/**'
  await p.route(api,r=>r.fulfill({json:['EUR','HKD','CNY','GBP','JPY','SGD'].map(quote=>({quote,base:'USD',rate:3,date:'2026-12-29'}))}))
  await p.click('#fetchFX')
  await p.waitForFunction(()=>document.querySelector('#rate').innerText.includes('3.00000'))
  await p.unroute(api)
  await p.route(api,r=>r.abort())
  await p.click('#fetchFX')
  await p.waitForFunction(()=>document.querySelector('#fxState').innerText.includes('失败'))
  assert.ok((await p.innerText('#rate')).includes('7.20000'))
  assert.deepEqual(errors,[])
  console.log('Globe and FX fallback passed')
 }finally{await browser.close()}
}
check().catch(e=>{console.error(e);process.exitCode=1})
