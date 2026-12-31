const assert=require('node:assert/strict')
const elements={},mock=s=>elements[s]??={style:{},querySelector:mock,addEventListener(){},after(){},remove(){},focus(){},classList:{toggle(){}}}
const document={querySelector:mock,querySelectorAll:()=>[1,2,3].map(mock),addEventListener(){},documentElement:mock('html'),body:mock('body'),getElementById:mock},window=mock('win'),matchMedia=()=>({matches:false}),scrollTo=()=>{},location={hash:'#/zh/motion/1'},history={replaceState(){},pushState(){}}
const fs=require('node:fs'), root=require('node:path').resolve(__dirname,'..')
const read=p=>fs.readFileSync(root+'/'+p,'utf8')
const source=Array.from(read('index.html').replace(/\?v=\d+(?=\x22)/g,'').matchAll(/src="(src.*?js)"/g),m=>read(m[1])).join('\n')
eval(source+'\n'+run.toString()+'\nrun()')
function run(){
let count=0
for(en of [false,true])for(film=0;film<8;film++){
 frameNo=0;filmPage()
 for(let i=0;i<films[film].length-4;i++){seekFilm(i);assert(!$('.ma-caption').innerHTML.includes('undefined'));count++}
 assert.doesNotMatch($('main').innerHTML,/ma-play|toggleFilm|Playback speed/)
 seekFilm(0);assert.equal(frameNo,0);assert($('#ma-prev').disabled)
}
console.log(count,createIndex().filter(r=>r.target.startsWith('motion/')).length)
assert.equal(count,58);assert.equal(createIndex().filter(r=>r.target.startsWith('motion/')).length,8)
}
