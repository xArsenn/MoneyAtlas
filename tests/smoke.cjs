const {chromium} = require('playwright')
const assert = require('node:assert/strict')
const url = require('node:url').pathToFileURL(require('node:path').resolve(__dirname,process.env.OFFLINE ? '../dist/MoneyAtlas-02.html' : '../index.html')).href

async function test(){
  const browser=await chromium.launch(process.env.CHROME_CHANNEL ? {channel:process.env.CHROME_CHANNEL} : {})
  try {
    for(const width of [390,1280]){
      const p=await browser.newPage({viewport:{width,height:850},deviceScaleFactor:0.5})
      p.setDefaultTimeout(3000)
      const errors=[]
      p.on('pageerror',e=>errors.push(e.message))
      if(process.env.OFFLINE)await p.context().setOffline(true)
      await p.goto(url)
      assert.ok(await p.locator('.logo .seal').evaluate(async el=>{
        const img=new Image()
        img.src=getComputedStyle(el).backgroundImage.slice(5,-2)
        await img.decode()
        return img.naturalWidth===2172 && el.clientWidth>=36
      }))
      const click=s=>p.locator(s).click()
      const noOverflow=async()=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
      for(const lang of ['zh','en']){
        if(lang==='en')await click('header>button:last-child')
        await noOverflow()
        await click('.rights summary')
        assert.match(await p.locator('.rights').innerText(),/CC BY 4.0/)
        assert.match(await p.locator('.rights pre').innerText(),/MIT License/)
        await noOverflow()
        await click('.rights summary')
        await p.evaluate(()=>scrollTo(0,0))
        if(process.env.PREVIEW)await p.screenshot({path:'../work/home'+width+lang+'.png'})
        await click('.cta')
        await click('#history summary')
        for(let i=0;i<5;i++){
          await noOverflow()
          assert.equal(await p.locator('.route .active b').innerText(),'0'+(i+1))
          assert.deepEqual(await p.locator('.ledger em').allTextContents(),
            [['0'],['−100,000'],['−100,000'],['−100,000','+100,000'],['+100,000']][i])
          assert.equal(await p.locator('tbody tr').count(),[1,2,3,5,6][i])
          if(i===3){
            if(process.env.PREVIEW)await p.screenshot({path:'../work/wire'+width+lang+'.png',fullPage:true})
            await click('header>button:last-child')
            assert.equal(await p.locator('.active b').innerText(),'04')
            await click('header>button:last-child')
            await click('.explain button')
            await p.fill('aside input','fedwire')
            assert.equal(await p.locator('aside button:visible').count(),1)
            await click('article button:first-child')
            assert.equal(await p.locator('.active b').innerText(),'04')
          }
          await click('.stage .cta')
        }
        await click('.stage .row button:nth-child(2)')
        await click('.stage .row button:nth-child(2)')
        await click('.logo')
      }
      assert.deepEqual(errors,[])
      await p.close()
      console.log('Passed',width)
    }
  }finally{await browser.close()}
}
test().catch(e=>{console.error(e);process.exitCode=1})
