const assert = require('node:assert/strict')
const { chromium } = require('playwright')
const { resolve } = require('node:path')
const { pathToFileURL } = require('node:url')
const cases = require('../content/practice.json')
const refs = require('../content/references.json')

async function main() {
  const browser = await chromium.launch(process.env.CHROME_CHANNEL ? {channel: process.env.CHROME_CHANNEL} : {})
  try {
    for (const width of [360, 1280]) {
      const page = await browser.newPage({viewport:{width, height:850}})
      await page.context().setOffline(true)
      for (const [slug, article] of Object.entries(cases)) {
        for (const [i, lang] of ['zh','en'].entries()) {
          const file = resolve(__dirname,'..',lang,slug,'index.html')
          await page.goto(pathToFileURL(file).href)
          assert.equal(await page.locator('main h1').textContent(), article.title[i], file)
          const copy = await page.locator('main section p').allTextContents()
          assert.deepEqual(copy.slice(0,article.body.length),article.body.map(row=>row[i+2]),file)
          const urls = await page.locator('main aside a').evaluateAll(links=>links.map(a=>a.getAttribute('href')))
          assert.deepEqual(urls, article.refs.map(k=>refs[k].url),file)
          assert.equal(await page.locator('.case-summary tr').count(),article.table?.length||0,file)
          assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth &&
            Array.from(document.querySelectorAll('th,td')).every(c=>c.scrollWidth<=c.clientWidth+1)),file+' width '+width)
        }
      }
      await page.close()
      console.log('Verified static cases in both languages at',width)
    }
  } finally {
    await browser.close()
  }
}
main().catch(error=>{console.error(error);process.exitCode=1})
