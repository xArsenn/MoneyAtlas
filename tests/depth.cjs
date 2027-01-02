// Run locally with Playwright. Set OFFLINE=1 to exercise the self-contained build.
const assert=require('node:assert/strict')
const {chromium}=require('playwright')
const src=process.env.OFFLINE?'../dist/MoneyAtlas-26.html':'../index.html'
const root=require('node:url').pathToFileURL(require('node:path').resolve(__dirname,src)).href
async function run(){
 const browser=await chromium.launch(process.env.CHROME_CHANNEL?{channel:process.env.CHROME_CHANNEL}:{})
 try{
  for(const width of [360,1280]){
   const p=await browser.newPage({viewport:{width,height:930},deviceScaleFactor:width>900?.75:1})
   const errors=[]
   p.on('pageerror',e=>errors.push(e.message))
   p.setDefaultTimeout(5000)
   if(process.env.OFFLINE)await p.context().setOffline(true)
   await p.goto(root)
   const fits=async()=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),p.url()+' overflow '+width)
   const photo=async n=>{if(process.env.MA_PREVIEW)await p.screenshot({path:require('node:path').join(process.env.MA_PREVIEW,n+width+'.png')})}
   await p.click('.essay-line[href$="/read/1"]')
   await p.waitForSelector('.ma-copy')
   await photo('text')
   await p.locator('.article-map button').nth(2).click()
   const gap=()=>p.locator('.ma-copy>h2').nth(2).evaluate(e=>e.getBoundingClientRect().top-document.querySelector('header').getBoundingClientRect().bottom)
   const start=await gap()
   assert.ok(start>=0&&start<100)
   for(let i=0;i<2;i++){
    await p.click('.language')
    assert.ok(Math.abs(await gap()-start)<6)
   }
   assert.equal(await p.locator('.ma-figure .story-lines>div').count(),5)
   const snapshots=await p.evaluate(()=>caseJournal.map((_,i)=>caseSnapshot(i)))
   const books=await p.evaluate(()=>caseAccounts)
   for(const [index,state] of snapshots.entries()){
    assert.equal(state[2],state[3])
    assert.equal(state[5],state[6])
    assert.equal(state[7],state[8])
    assert.equal(state[6]+state[7],300000)
    for(const bank of ['A','C','Fed','B']){
     const net=state.reduce((sum,b,i)=>sum+(books[i][0]===bank?(b-books[i][2])*(books[i][1]?1:-1):0),0)
     assert.equal(net,0,bank+' book balances at '+index)
    }
   }
   assert.deepEqual(snapshots[3],[25000,0,80000,80000,0,160000,160000,140000,140000,100000,5000])
   assert.deepEqual(snapshots[4].slice(-3),[140000,0,105000])
   await p.locator('.ma-figure').evaluate(el=>el.scrollIntoView({block:'start'}))
   await photo('book')
   await p.click('.ma-journal summary')
   for(let i=0;i<5;i++){
    await p.locator('.ma-steps button').nth(i).click()
    const vals=await p.locator('.ma-figure tbody td:last-child').allTextContents()
    assert.deepEqual(vals.map(v=>Number(v.replaceAll(',',''))),snapshots[i])
    assert.ok(await p.locator('.ma-journal').evaluate(e=>e.open))
    await fits()
   }
   await p.click('.language')
   assert.equal(await p.locator('.ma-steps button').last().getAttribute('aria-pressed'),'true')
   await p.click('#type-size')
   for(const lang of ['en','zh'])for(let i=1;i<=12;i++){
    await p.goto(root+'#/'+lang+'/read/'+i)
    await p.waitForFunction(([i,lang])=>studyId===i&&document.documentElement.lang===lang,[i,lang])
    await p.click('.ma-check summary')
    assert.ok((await p.locator('.ma-check p').innerText()).length>35)
    assert.ok(await p.locator('.ma-copy h2').count()>=4)
    assert.ok(await p.locator('.ma-refs li a[href^="https:"]').count()>=2)
    assert.doesNotMatch(await p.locator('.ma-copy').innerText(),/undefined|NaN|@wire|@fx/)
    await fits()
    if(i===4){
     const slider=p.locator('#ma-rate')
     await slider.fill('400')
     assert.match(await p.locator('#ma-out').innerText(),/\+\$4,320/)
     await slider.fill('450')
     assert.match(await p.locator('#ma-out').innerText(),/−\$1,230/)
     await fits()
    }
   }
   await p.goto(root+'#/zh/read/87')
   await p.waitForSelector('.fieldbook')
   assert.match(await p.innerText('h1'),/页面未找到/)
   await p.goto(root+'#/zh/read/1')
   await p.waitForSelector('.ma-figure table')
   await p.click('.ma-practice')
   await p.waitForSelector('.stage')
   await p.click('.ma-further')
   await p.waitForSelector('.ma-steps')
   await p.click('.start-link')
   await p.click('.all-essays')
   await p.waitForSelector('.match')
   assert.equal(await p.locator('.match').count(),12)
   assert.deepEqual(errors,[])
   await p.close()
   console.log('12 bilingual essays, balanced journals, navigation, funding and layout passed at',width)
  }
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
