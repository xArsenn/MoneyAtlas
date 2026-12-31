const assert=require('node:assert/strict')
const vm=require('node:vm')
const fs=require('node:fs')
const ctx={}
vm.runInNewContext(fs.readFileSync(require.resolve('../src/accounting/ledger.js'),'utf8'),ctx)
for(const n of [-1,0,1.5,30001,Infinity,NaN])assert.throws(()=>ctx.buildBooks(1,n))
for(const cross of [0,1]){
  for(let n=1;n<=30000;n++){
    const books=ctx.buildBooks(cross,n)
    assert.ok(books.every(b=>b.balanced && b.lines.every(r=>r.close>=0)))
    const [payer,seller,a,b,fed]=books
    assert.equal(payer.lines[1].close,30000-n)
    assert.equal(seller.lines[1].close,payer.lines[1].close)
    assert.equal(payer.lines[0].close,a.lines[2].close)
    assert.equal(seller.lines[0].close,(cross?b.lines[2]:a.lines[3]).close)
    assert.equal(a.lines[0].close,60000-cross*n)
    assert.equal(b.lines[0].close,40000+cross*n)
    assert.equal(fed.lines[1].close,a.lines[0].close)
    assert.equal(fed.lines[2].close,b.lines[0].close)
    assert.equal(fed.after[1],100000)
  }
}
console.log('Passed 60,000 transfer scenarios and six invalid inputs')
