const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict')
const read=p=>fs.readFileSync(p,'utf8')
const [chapter,calc,keys]=vm.runInNewContext(['labdata','manualdata','manual'].map(n=>read('src/reading/'+n+'.js')).join('\n')+'\n;[manualChapter,manualCalc,Object.keys(manualData.cases)]')
assert.equal(keys.length,20)
for(const en of [false,true]){
 for(const k of [...keys,'cn-us','read-1']){
  const content=chapter(k,en)
  assert.ok(content.includes('class="mx-box"'),k)
  assert.ok(read((en?'en':'zh')+'/'+k+'/index.html').includes(content),k)
  assert.ok(!content.includes('undefined'))
 }
 assert.match(calc('books',[80000],en),/125,000 → 45,000/)
 assert.match(calc('books',[80000],en),/5,000 → 85,000/)
 assert.match(calc('price',[40],en),/88.6/)
 assert.match(calc('cash',[80000,100000,50000],en),/20,000.*0.*30,000/)
 assert.match(calc('time',[3],en),/15:00.*07:00.*03:00/)
 assert.match(calc('balance',[30,29.82],en),/0.18/)
}
console.log('Verified 44 bilingual pages, six books, charges, liquidity and clocks')
