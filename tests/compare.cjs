const assert=require('node:assert/strict')
const vm=require('node:vm')
const source=require('node:fs').readFileSync(require.resolve('../src/compare/calculator.js'),'utf8')
for(const lang of ['zh','en']){
  const fields={src:{value:'USD'},amt:{value:'10000'}}
  const context={document:{documentElement:{lang},getElementById:id=>fields[id]??={}}}
  vm.runInNewContext(source,context)
  assert.match(fields.results.innerHTML,/71,460\.65/)
  assert.ok(fields.results.innerHTML.includes(lang==='zh'?'电汇':'Wire'))
  for(const a of Object.keys(context.fx||vm.runInNewContext('fx',context))){
    for(const b of ['USD','CNY','HKD','EUR','GBP','SGD','JPY']){
      fields.src.value=a
      fields.dst.value=b
      context.render()
      assert.equal(fields.results.innerHTML==='',a===b)
      assert.doesNotMatch(fields.results.innerHTML,/NaN|Infinity/)
      const rows=context.quotes(a,b,10000)
      assert.ok(rows[0].net>=rows[1].net && rows[1].net>=rows[2].net)
    }
  }
  fields.src.value='USD'
  fields.dst.value='CNY'
  for(const value of [0,-1,100000001,'bad']){
    fields.amt.value=value
    context.render()
    assert.equal(fields.results.innerHTML,'')
  }
}
console.log('Comparison checks passed')
