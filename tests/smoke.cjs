const {chromium} = require('playwright')
const assert = require('node:assert/strict')
const url = require('node:url').pathToFileURL(require('node:path').resolve(__dirname,process.env.OFFLINE ? '../dist/MoneyAtlas-26.html' : '../index.html')).href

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
        return img.naturalWidth===2172 && el.clientWidth===el.clientHeight &&
          (matchMedia("(max-width:390px)").matches ? el.clientWidth===24 : el.clientWidth>=36)
      }))
      const click=s=>p.locator(s).click()
      const noOverflow=async()=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
      async function download(fmt){
        const [item]=await Promise.all([p.waitForEvent('download'),click('#save-'+fmt)])
        assert.ok(item.suggestedFilename().endsWith('-v1.'+fmt))
        return require('node:fs').readFileSync(await item.path(),'utf8')
      }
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
        assert.equal(await p.locator('.stage .row button').count(),2)
        assert.equal(await p.innerText('.route .active b'),'01')
        await click('.logo')
        await click('.case-link:not(.card-link):not(.lab-link)')
        await click('#items summary')
        await click('#matrix summary')
        await click('#systems summary')
        assert.equal(await p.locator('#items tbody tr').count(),20)
        assert.equal(await p.locator('#matrix tbody tr').count(),5)
        const pick=(group,i)=>p.locator('.choices').nth(group).locator('button').nth(i).click()
        for(let i=0;i<3;i++){
          await pick(0,i)
          await pick(1,i)
          await click('.retry')
          assert.ok(await p.locator('.alert').isVisible())
          await click('.actions .cta')
          await click('header>button:last-child')
          await click('header>button:last-child')
          await pick(0,(i+1)%3)
          await click('.actions .cta')
          const total=await p.locator('.totals b').allTextContents()
          assert.deepEqual(total,['¥202,800.00',i===0?'¥202,800.00':'¥190,000.00','¥12,800.00'])
          const expected=lang==='zh'?['已执行','明确拒绝','待核实']:['Executed','Rejected','Unresolved']
          assert.equal(await p.locator('#items tbody tr:last-child td:nth-child(2)').innerText(),expected[i])
          await noOverflow()
          await click('.actions .cta')
        }
        if(process.env.PREVIEW)await p.screenshot({path:'../work/batch'+width+lang+'.png',fullPage:true})
        await click('.logo')
        await click('.card-link')
        await click('#cardhistory summary')
        await click('#cardlimits summary')
        for(const path of [0,1,2]){
          for(const dollars of [80,240,1200]){
            await click('#choice-path-'+path)
            await click('#choice-amount-'+(dollars*100))
            await click('#card-prev')
            const initial=[1700,0,300,300]
            const hold=[1700-dollars,dollars,300,300]
            const post=[1700-dollars,0,300+dollars,300]
            const close=[1700-dollars,0,300+dollars,300+dollars]
            const states=[
              [initial,hold,hold,post,close],
              [initial,hold,hold,initial,initial],
              [initial,hold,hold,post,close,close,[1700,0,300,300+dollars]]
            ][path]
            for(const [i,expected] of states.entries()){
              if(i)await click('#card-next')
              if(i===2 && dollars===240){
                await click('header>button:last-child')
                await click('header>button:last-child')
              }
              const actual=await p.locator('.cardnumbers b').allTextContents()
              assert.deepEqual(actual.map(v=>Number(v.replace(/[^0-9]/g,''))),expected)
              assert.equal(await p.locator('#cardhistory[open] tbody tr').count(),i+1)
              await noOverflow()
            }
          }
        }
        if(process.env.PREVIEW)await p.screenshot({path:'../work/card'+width+lang+'.png',fullPage:true})
        await click('#card-next')
        assert.equal(await p.locator('.cardstep.current i').innerText(),'01')
        await click('.logo')
        await click('.browse')
        const ids=async()=>p.locator('.enter').evaluateAll(list=>list.map(b=>b.dataset.route))
        const filter=(name,value)=>p.selectOption('#by-'+name,value)
        assert.deepEqual(await ids(),['01','02A','02B','02C','03A','03B','03C','04A','04B'])
        await noOverflow()
        await filter('region','US')
        await filter('currency','USD')
        await filter('payer','company')
        await filter('kind','wire')
        assert.deepEqual(await ids(),['01'])
        await click('header>button:last-child')
        assert.deepEqual(await ids(),['01'])
        await click('header>button:last-child')
        await click('#routes summary')
        assert.equal(await p.locator('#routes a').count(),2)
        await filter('currency','CNY')
        assert.deepEqual(await ids(),[])
        await click('.noresults button')
        await p.fill('#routequery',lang==='zh'?'H2H':'银企直联')
        assert.deepEqual(await ids(),['02C'])
        await click('.enter')
        assert.ok(await p.locator('.batch .choices').first().locator('button').nth(2).getAttribute('aria-pressed')==='true')
        await click('header nav button:nth-child(2)')
        assert.deepEqual(await ids(),['02C'])
        await click('#clearRoutes')
        for(const id of await ids()){
          await click('[data-route="'+id+'"]')
          if(id==='01')assert.equal(await p.locator('.active b').innerText(),'01')
          else if(id.startsWith('04')){
            assert.equal(await p.locator('#lab-cross-'+(id==='04A'?0:1)).getAttribute('aria-pressed'),'true')
          }
          else {
            const active=id.startsWith('02')?'.batch .choices':'.cardsettings .choices'
            assert.equal(await p.locator(active).first().locator('button').nth('ABC'.indexOf(id[2])).getAttribute('aria-pressed'),'true')
          }
          await click('header nav button:nth-child(2)')
        }
        await noOverflow()
        if(process.env.PREVIEW)await p.screenshot({path:'../work/routes'+width+lang+'.png',fullPage:true})
        await click('.logo')
        await click('.lab-link')
        await click('#allbooks summary')
        for(const mode of [0,1]){
          await click('#lab-cross-'+mode)
          for(const dollars of [1,10000,30000]){
            await p.fill('#labamount',String(dollars))
            await click('#applylab')
            assert.equal(await p.locator('#allbooks tbody tr').count(),5)
            assert.deepEqual(await p.locator('#allbooks tbody td:last-child').allTextContents(),Array(5).fill('✓'))
            const amounts=await p.locator('#allbooks tbody td:first-of-type').allTextContents()
            assert.deepEqual(amounts.map(x=>Number(x.replaceAll(',',''))),[dollars,dollars,dollars,mode*dollars,mode*dollars])
            await noOverflow()
          }
        }
        await p.fill('#labamount','30001')
        const ledgers=JSON.parse(await download('json'))
        assert.ok(ledgers.every(row=>row.payment===30000&&row.scenario==='interbank'))
        assert.equal(new Set(ledgers.map(r=>r.entity)).size,5)
        assert.match(await download('csv'),/^\uFEFFschema_version,.*[\s\S]*付款企业/)
        assert.ok(await p.locator('#labamount:invalid').count())
        await p.fill('#labamount','10000')
        await click('#applylab')
        for(let i=0;i<5;i++){
          await click('#lab-book-'+i)
          await noOverflow()
        }
        await click('header>button:last-child')
        await click('header>button:last-child')
        assert.equal(await p.locator('#lab-book-4').getAttribute('aria-pressed'),'true')
        await click('#lab-book-2')
        await p.evaluate(()=>scrollTo(0,0))
        if(process.env.PREVIEW)await p.screenshot({path:'../work/lab'+width+lang+'.png',fullPage:true})
        await click('.logo')
        await click('.archive-link')
        await noOverflow()
        const totals=async expected=>assert.deepEqual((await p.innerText('#netresult')).match(/\d+/g),expected)
        await totals(['240','40'])
        await click('[onclick="checkSlip(2)"]')
        await click('[onclick="setClearing([100,100,100])"]')
        await totals(['300','0'])
        await p.press('#flow0','Home')
        await totals(['200','100'])
        assert.deepEqual(JSON.parse(await download('json')).map(r=>r.net),[100,-100,0])
        assert.match(await download('csv'),/,-100,200,100,/)
        await click('header>button:last-child')
        await totals(['200','100'])
        await click('header>button:last-child')
        assert.match(await p.innerText('#slipresult'),/核对通过|Correct/)
        await p.press('#flow1','Home')
        await p.press('#flow2','Home')
        await totals(['0','0'])
        await click('[onclick="setClearing([100,80,60])"]')
        await click('.clearing summary')
        await noOverflow()
        if(process.env.PREVIEW)await p.screenshot({path:'../work/history'+width+lang+'.png',fullPage:true})
        await click('.backlab')
        await p.waitForSelector('#labamount')
        await click('.logo')
      }
      assert.deepEqual(errors,[])
      await p.close()
      console.log('Passed',width)
    }
  }finally{await browser.close()}
}
test().catch(e=>{console.error(e);process.exitCode=1})
