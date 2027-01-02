const fs=require('node:fs')
function rows(file,n){
 return fs.readFileSync('content/'+file+'.txt','utf8').trim().split(/\r?\n/).map(line=>{
  const row=line.split('|')
  if(row.length!==n || row.some(x=>!x || /[<>]/.test(x)))throw Error(line)
  return row
 })
}
const cases={}
for(const [id,a,b,...words] of rows('cases',9)){
 if(cases[id]||!Number.isFinite(+a- +b))throw Error(id)
 cases[id]=[+a,+b,...words]
}
const manual={wire:rows('manual',2),cases}
fs.writeFileSync('src/reading/manualdata.js','// Generated from content/manual.txt and content/cases.txt\nconst manualData = '+JSON.stringify(manual)+'\n')
