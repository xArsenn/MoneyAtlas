const {spawn}=require('node:child_process')
const queue=process.argv.length>2?process.argv.slice(2):require('fs').readdirSync('tests').filter(x=>x.endsWith('.cjs'))
function run(){
 const test=queue.shift()
 if(!test)return
 const child=spawn(process.execPath,['tests/'+test],{stdio:'inherit'})
 child.on('exit',code=>{console.log(test,code);if(code!==0)process.exitCode=1;run()})
}
run();run()
