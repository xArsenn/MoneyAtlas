const vm=require('node:vm')
const fs=require('node:fs')
const netPositions=vm.runInNewContext(fs.readFileSync(require.resolve('../src/accounting/clearing.js'),'utf8')+'\nnetPositions')
let count=0
for(let a=0;a<=150;a++)for(let b=0;b<=150;b++)for(let c=0;c<=150;c++){
  const {rows,gross,payable}=netPositions([a,b,c])
  const [x,y,z]=rows.map(r=>r.net)
  if(gross!==a+b+c || x!==c-a || y!==a-b || z!==b-c ||
     x+y+z!==0 || payable!==Math.max(a,b,c)-Math.min(a,b,c))
    throw Error([a,b,c].join(','))
  count++
}
console.log('Passed',count,'clearing scenarios')
