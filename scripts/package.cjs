// Run with Node.js from any directory. No external dependencies.
const fs = require('node:fs')
const path = require('node:path')
const root = path.resolve(__dirname, '..')
const read = (name, encoding = 'utf8') => fs.readFileSync(path.join(root, name), encoding)
const css = read('atlas.css').replace(/url\((assets\/[a-z]+\.webp)\)/g,
  (_, asset) => 'url(data:image/webp;base64,' + read(asset, 'base64') + ')')
const html = read('index.html')
  .replace('<link rel="stylesheet" href="atlas.css">', () => '<style>' + css + '</style>')
  .replace(/<script defer src="(\w+\.js)"><\/script>/g, (_, script) =>
    '<script defer src="data:text/javascript;base64,' + read(script,'base64') + '"></script>')
if (!html.includes(read('LICENSE').trim()) || /(?:src|href)="(?!https:|data:)|url\(assets\//.test(html)) {
  throw Error('Check the MIT notice and offline references')
}
const out = path.join(root, 'dist')
fs.mkdirSync(out, {recursive:true})
fs.writeFileSync(path.join(out,'MoneyAtlas-17.html'), html)
