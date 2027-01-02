const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const url=require('node:url').pathToFileURL(require('node:path').resolve(__dirname,'../index.html')).href
async function verify(){
 const b=await chromium.launch(process.env.CHROME_CHANNEL?{channel:process.env.CHROME_CHANNEL}:{})
 try{
  for(const [width,lang] of [[375,'zh'],[390,'en'],[1440,'zh'],[1280,'en']]){
   const p=await b.newPage({viewport:{width,height:850}})
   const errors=[]
   p.on('pageerror',e=>errors.push(e.message))
   p.setDefaultTimeout(5000)
   for(const path of ['home','wire/1','library/1','business/1','cards/1','routes','ledger/1','history','systems/9','explore','guide/20/1','motion/1','walk/1','read/1','field/cn-us','tasks','tools','changes','missing','globe','decisions','models','timeline']){
    await p.goto(url+'#/'+lang+'/'+path)
    await p.waitForSelector('body[data-edition="'+path.split('/')[0]+'"] main')
    if(path==='tasks'){
     const search=p.locator('.case-search input')
     await search.fill(lang==="zh"?"退汇":"SWIFT")
     assert.ok(await p.locator(".fieldbook section:visible").count()>0)
     await search.fill('zz_no_matching_case')
     assert.equal(await p.locator('.fieldbook section:visible').count(),0)
     await search.fill('')
     assert.ok(await p.locator('.fieldbook section:visible').count()>0)
    }
    if(path==='field/cn-us'){
     await p.click('.contents-menu summary')
     await p.locator('.contents-menu button').first().click()
     assert.ok(await p.locator('h2:focus').count())
    }
    if(path==='decisions'){
     await p.locator('.ix-paper button').first().click()
     assert.equal(await p.locator('.outcome').count(),2)
    }
    const dims=await p.evaluate(()=>[document.documentElement.scrollWidth,innerWidth])
    if(dims[0]>dims[1]+1)errors.push(path+' '+dims.join('/'))
   }
   console.log('Edition',width,lang,errors)
   assert.deepEqual(errors,[])
   await p.close()
  }
 }finally{await b.close()}
}
verify().catch(err=>{console.error(err);process.exitCode=1})
