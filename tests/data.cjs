const fs=require('node:fs')
const vm=require('node:vm')
const assert=require('node:assert/strict')
const ctx=vm.createContext({})
for(const file of ['ledger','clearing','data'])
  vm.runInContext(fs.readFileSync(require.resolve('../src/accounting/'+file+'.js'),'utf8'),ctx)
function sample(kind,values){
  const key=kind==='ledger'?'lab':'clearing'
  vm.runInContext('Object.assign('+key+','+JSON.stringify(values)+')',ctx)
  const rows=ctx.dataRows(kind)
  assert.ok(rows.every(r=>r.currency==='USD'&&r.schema_version==='1.0.0'))
  const spec=require('../data/schema.json').oneOf.find(s=>s.items.properties.dataset.const===kind)
  assert.equal(rows.length,spec.minItems)
  for(const row of rows){
    assert.deepEqual(Object.keys(row).sort(),[...spec.items.required].sort())
    for(const [key,rule] of Object.entries(spec.items.properties)){
      const v=row[key]
      if(rule.const)assert.equal(v,rule.const)
      if(rule.enum)assert.ok(rule.enum.includes(v))
      if(rule.type==='integer')assert.ok(Number.isInteger(v)&&v>=(rule.minimum??-Infinity)&&v<=(rule.maximum??Infinity))
      if(rule.type==='string')assert.ok(typeof v==='string'&&v.length>0)
      if(rule.format==='uri')assert.equal(new URL(v).protocol,'https:')
    }
  }
  const csv=ctx.asCsv(rows)
  assert.ok(csv.startsWith('\uFEFFschema_version,'))
  assert.equal(csv.trim().split('\r\n').length,rows.length+1)
  return JSON.parse(JSON.stringify(rows))
}
for(const cross of [0,1])for(const amount of [1,12345,30000]){
  const rows=sample('ledger',{cross,amount})
  assert.equal(rows.length,20)
  assert.ok(rows.every(r=>r.opening+r.change===r.closing &&
    r.change===(r.category==='A'?1:-1)*(r.debit-r.credit)))
  for(const id of ['buyer','supplier','bank_a','bank_b','fed']){
    const group=rows.filter(r=>r.entity===id)
    const sum=key=>group.reduce((s,r)=>s+r[key],0)
    assert.equal(sum('debit'),sum('credit'))
    assert.equal(sum('debit'),!cross&&['bank_b','fed'].includes(id)?0:amount)
  }
}
for(const flows of [[0,0,0],[100,100,100],[100,80,60],[150,0,20]]){
  const rows=sample('netting',{flows})
  assert.deepEqual(rows.map(r=>r.due),flows)
  assert.ok(rows.every((r,i)=>r.incoming===flows[(i+2)%3]&&r.net===r.incoming-r.due))
  assert.equal(rows.reduce((s,r)=>s+r.net,0),0)
  assert.equal(rows[0].net_payable_total,Math.max(...flows)-Math.min(...flows))
}
for(const [name,rows] of [
  ['interbank',sample('ledger',{cross:1,amount:10000})],
  ['same-bank',sample('ledger',{cross:0,amount:10000})],
  ['netting',sample('netting',{flows:[100,80,60]})]
]){
  const path=__dirname+'/../data/'+name+'.json'
  if(process.argv.includes('--generate'))fs.writeFileSync(path,JSON.stringify(rows,null,2)+'\n')
  assert.deepEqual(JSON.parse(fs.readFileSync(path,'utf8')),rows)
}
console.log('Export tests passed')
