// Only the public USD reference table is requested. Never transmit user inputs.
;(()=>{
 const sample={...fx}
 const state=document.getElementById('fxState')
 const request=document.getElementById('fetchFX')
 const reset=document.getElementById('resetFX')
 const label=(zh,en)=>english?en:zh
 function restore(){
   fx={...sample};fxSource=''
   state.textContent=label('模拟汇率','Sample rates')
   render()
 }
 reset.onclick=restore
 request.onclick=async()=>{
   request.disabled=reset.disabled=true
   state.textContent=label('正在查询…','Loading…')
   const controller=new AbortController()
   const timer=setTimeout(()=>controller.abort(),9000)
   try{
     const response=await fetch('https://api.frankfurter.dev/v2/rates?base=USD&quotes=CNY,EUR,GBP,HKD,JPY,SGD',{signal:controller.signal,credentials:'omit',referrerPolicy:'no-referrer'})
     if(!response.ok)throw Error()
     const rows=await response.json(), next={USD:1}, dates=[]
     for(const code of Object.keys(sample).filter(c=>c!=='USD')){
       const item=rows.find(r=>r.base==='USD'&&r.quote===code)
       if(!item||!Number.isFinite(item.rate)||item.rate<=0||!/^\d{4}-\d{2}-\d{2}$/.test(item.date))throw Error()
       next[code]=item.rate;dates.push(item.date)
     }
     dates.sort()
     fx=next
     fxSource=label('参考汇率　','Reference rate: ')
     state.textContent='Frankfurter · '+[...new Set(dates)].join(' / ')+label(' · 非实时报价',' · Not live quotes')
     render()
   }catch{
     restore()
     state.textContent=label('参考价获取失败，已使用模拟汇率。','Reference rates unavailable. Using sample rates.')
   }finally{
     clearTimeout(timer);request.disabled=reset.disabled=false
   }
 }
})()
