// Node 18+, no dependencies. Keep the Pages entry points usable on file:// too.
const fs = require('node:fs')
const path = require('node:path')
const root = path.resolve(__dirname, '..')
const read = (name, encoding = 'utf8') => fs.readFileSync(path.join(root,name),encoding)
function inline(name){
  return read(name).replace(/\?v=\d+(?=\x22)/g,'')
    .replace(/<link rel="stylesheet" href="(src\/styles\/[\w-]+\.css)">/g, (_,file)=>{
      const css=read(file).replace(/url\(\.\.\/\.\.\/(assets\/[\w-]+\.webp)\)/g,
        (_,asset)=>'url(data:image/webp;base64,'+read(asset,'base64')+')')
      return '<style>'+css+'</style>'
    })
    .replace(/<script( defer)? src="(src\/[\w/-]+\.js)"><\/script>/g, (_,defer,file)=>
      '<script'+(defer||'')+' src="data:text/javascript;base64,'+read(file,'base64')+'"></script>')
}
const pages = Object.fromEntries(['compare.html','compare-en.html'].map(name=>[name,inline(name)]))
function mount(pages){
  const frame=document.createElement('iframe')
  frame.title='MoneyAtlas'
  frame.style.cssText='position:fixed;inset:0;width:100%;height:100%;border:0;background:#f8f7f1;z-index:2147483647'
  frame.onload=()=>{
    const doc=frame.contentDocument
    if(!doc)return
    doc.addEventListener('click',event=>{
      const href=event.target.closest('a')?.getAttribute('href')
      if(!href)return
      if(href.startsWith('#')){
        event.preventDefault()
        if(href==='#')frame.contentWindow.scrollTo(0,0)
        else doc.getElementById(href.slice(1))?.scrollIntoView()
      }else if(href.startsWith('./index.html#')){
        event.preventDefault()
        frame.remove()
        location.hash=href.split('#')[1]
      }else openTool(event)
    })
  }
  function openTool(event){
    const key=event.target.closest('a')?.getAttribute('href')
    if(!Object.hasOwn(pages,key))return
    event.preventDefault()
    frame.srcdoc=pages[key]
    if(!frame.isConnected)document.body.append(frame)
    frame.focus()
  }
  document.addEventListener('click',openTool)
}
const payload='('+mount.toString()+')('+JSON.stringify(pages)+')'
const html=inline('index.html').replace('</body>',()=>'<script src="data:text/javascript;base64,'+Buffer.from(payload).toString('base64')+'"></script></body>')
if(!html.replaceAll('\r','').includes(read('LICENSE').replaceAll('\r','').trim()) || !html.includes(Buffer.from(payload).toString('base64')) ||
   [html,...Object.values(pages)].some(page=>/(?:src|href)="src\/|url\(\.\.\/\.\.\/assets\//.test(page))){
  throw Error('Check MIT notice and offline resources')
}
const out=path.join(root,'dist')
fs.mkdirSync(out,{recursive:true})
fs.writeFileSync(path.join(out,'MoneyAtlas-26.html'),html)
