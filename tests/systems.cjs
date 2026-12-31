const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const vm=require('node:vm'),fs=require('node:fs')
const ctx={}
vm.runInNewContext(fs.readFileSync(require.resolve('../src/systems/systems.js'),'utf8'),ctx)
const run=(k,x)=>Array.from(ctx.simulate(k,x))
assert.deepEqual(run(0,[10000,100]),[10000,0])
assert.deepEqual(run(1,[6000,9000,1000]),[2000,7000,0])
assert.deepEqual(run(1,[6000,9000,3000]),[0,0,9000])
assert.deepEqual(run(3,[10000,72000,25,80]),[7200000,7218000,18000,7226000])
assert.deepEqual(run(4,[80000,50000,20000,5,2]),[50000,30000,0,1500])
assert.deepEqual(run(4,[80000,50000,20000,2,5]),[50000,30000,0,-1500])
async function test(){
 const browser=await chromium.launch(process.env.CHROME_CHANNEL?{channel:process.env.CHROME_CHANNEL}:{})
 try{
 for(const width of [390,1280]){
  const p=await browser.newPage({viewport:{width,height:900},deviceScaleFactor:.5})
  p.setDefaultTimeout(3500)
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  const base=require('node:url').pathToFileURL(require('node:path').resolve(__dirname,process.env.OFFLINE?'../dist/MoneyAtlas-26.html':'../index.html')).href
  if(process.env.OFFLINE)await p.context().setOffline(true)
  await p.goto(base+'#/en/systems/15')
  await p.waitForSelector('.world')
  assert.equal(await p.getAttribute('html','lang'),'en')
  for(const lang of ['en','zh']){
   if(lang==='zh')await p.click('header>button:last-child')
   for(let i=0;i<7;i++){
    await p.locator('.chapters button').nth(i).click()
    assert.ok(p.url().split('#')[1].split('/').slice(1,4).join('/')===lang+'/systems/'+(9+i))
    if([0,1,3,4].includes(i)){
     const slider=p.locator('input').first()
     await slider.press('End')
     await slider.press('Home')
     assert.ok(!(await p.innerText('#result')).includes('NaN'))
    }
    if(i===2){await p.selectOption('#pickrail','5');await p.selectOption('#picksecond','7')}
    if(i===5)await p.click('[onclick^="instrument=2"]')
    if(i===6){
     await p.click('[onclick="chooseFilter(1)"]')
     assert.equal(await p.locator('.pin').count(),1)
     await p.click('[onclick="chooseFilter(-1)"]')
     for(let n=0;n<9;n++){
      await p.locator('.pin').nth(n).click()
      assert.equal(await p.locator('.pin').nth(n).getAttribute('aria-pressed'),'true')
     }
     if(process.env.PREVIEW)await p.screenshot({path:'../work/map'+width+lang+'.png',fullPage:true})
    }
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
   }
  }
  assert.deepEqual(errors,[])
  await p.close()
  console.log('Systems passed',width)
 }
 }finally{await browser.close()}
}
test().catch(e=>{console.error(e);process.exitCode=1})
