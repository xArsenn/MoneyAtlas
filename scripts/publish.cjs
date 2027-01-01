// GitHub Pages serves the root. Also prepare a self-contained static distribution.
const fs=require('node:fs')
const {join}=require('node:path')
const urls=['https://xarsenn.github.io/MoneyAtlas/']
for(const lang of ['zh','en']){
 const root=join('site-dist',lang)
 for(const slug of fs.readdirSync(root)){
  const path=join(lang,slug,'index.html')
  const html=fs.readFileSync(join('site-dist',path),'utf8')
  if(!html.includes('rel="canonical"')||html.includes('undefined')||(html.match(/<h1>/g)||[]).length!==1)throw Error(path)
  fs.mkdirSync(join(lang,slug),{recursive:true})
  fs.writeFileSync(path,html)
  urls.push(urls[0]+lang+'/'+slug+'/')
 }
}
fs.writeFileSync('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(u=>'<url><loc>'+u+'</loc></url>').join('\n')+'\n</urlset>\n')
for(const f of ['index.html','compare.html','compare-en.html','404.html','assets','src','sitemap.xml','LICENSE']){
 fs.cpSync(f,join('site-dist',f),{recursive:true})
}
fs.copyFileSync('dist/MoneyAtlas-26.html','site-dist/MoneyAtlas.html')
