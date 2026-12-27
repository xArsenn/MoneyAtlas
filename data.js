// v1 exports use one row per ledger account or one per clearing member.
function dataRows(kind){
  const base={schema_version:'1.0.0',dataset:kind,currency:'USD',origin:'synthetic'}
  if(kind==='ledger'){
    const ids=['buyer','supplier','bank_a','bank_b','fed']
    return buildBooks(lab.cross,lab.amount).flatMap((book,i)=>book.lines.map(r=>({
      ...base,scenario:lab.cross?'interbank':'same_bank',payment:lab.amount,
      entity:ids[i],entity_zh:book.name[0],entity_en:book.name[1],
      account_zh:r.label[0],account_en:r.label[1],category:r.type,
      opening:r.open,debit:Math.max(0,r.dr),credit:Math.max(0,-r.dr),
      change:r.delta,closing:r.close,
      source:'https://github.com/xArsenn/MoneyAtlas/blob/main/cases/ledger.md'
    })))
  }
  if(kind!=='netting')throw Error('Unknown dataset')
  const {rows,gross,payable}=netPositions(clearing.flows)
  return rows.map(({due,incoming,net},i)=>({
    ...base,bank:'ABC'[i],creditor:'BCA'[i],due,incoming,net,
    gross_total:gross,net_payable_total:payable,
    source:'https://github.com/xArsenn/MoneyAtlas/blob/main/cases/clearing.md'
  }))
}
function asCsv(rows){
  const keys=Object.keys(rows[0])
  const cell=v=>typeof v==='number'?String(v):'"'+v.replaceAll('"','""')+'"'
  return '\uFEFF'+[keys.join(','),...rows.map(row=>keys.map(k=>cell(row[k])).join(','))].join('\r\n')+'\r\n'
}
function saveRows(kind,format){
  const rows=dataRows(kind)
  const json=format==='json'
  const blob=new Blob([json?JSON.stringify(rows,null,2):asCsv(rows)],
    {type:(json?'application/json':'text/csv')+';charset=utf-8'})
  const a=document.createElement('a')
  const tag=kind==='ledger'?rows[0].scenario+'-'+lab.amount:clearing.flows.join('-')
  a.download='MoneyAtlas-'+kind+'-'+tag+'-v1.'+format
  a.href=URL.createObjectURL(blob)
  document.body.append(a)
  a.click()
  a.remove()
  setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function dataPanel(kind){
  const books=kind==='ledger'
  const info=books?
    t('已应用金额 $'+lab.amount.toLocaleString('en-US')+' · 五套账簿，含未变动科目','Applied $'+lab.amount.toLocaleString('en-US')+' · All five ledgers, including unchanged accounts'):
    t('当前三笔债务与各行净额 · 正数为净收，负数为净付','Three current obligations · Positive net receives, negative net pays')
  return `<section class="data-panel">
    <div><small>${t('开放数据','OPEN DATA')}　/　v1.0.0　·　USD</small>
    <strong>${info}</strong>
    <span>${books?t('请先应用修改。借方、贷方分别列示，期末等于期初加变动。','Apply edits first. Debits and credits are separate. Closing equals opening plus change.'):t('总额在每行重复，只取一次。','Totals repeat on each row. Read them once.')}</span>
    <a target="_blank" rel="noopener" href="https://github.com/xArsenn/MoneyAtlas/blob/main/data/README${t('.zh-CN','')}.md">${t('字段说明 ↗','Field guide ↗')}</a></div>
    <div class="choices">${['csv','json'].map(fmt=>`<button id="save-${fmt}" onclick="saveRows('${kind}','${fmt}')">${t('下载 ','Download ')}${fmt.toUpperCase()} ↓</button>`).join('')}</div>
  </section>`
}
