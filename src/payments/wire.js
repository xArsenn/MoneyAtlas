// One payment, selected changes on separate ledgers. All values in US cents.
const wire = {
  amount: labBook.invoice.due * 100,
  changes: [
    [{account: 1, delta: 0}],
    [{account: 1, delta: -1}],
    [{account: 2, delta: -1}],
    [{account: 3, delta: -1}, {account: 4, delta: 1}],
    [{account: 5, delta: 1}]
  ]
}

function formatDelta(entry) {
  const dollars = wire.amount * entry.delta / 100
  return new Intl.NumberFormat('en-US',{signDisplay:'exceptZero'})
    .format(dollars).replace('-', '−')
}

function ledgerAt(step, labels, t) {
  const rows = wire.changes.slice(0, step + 1).flatMap((entries, index) =>
    entries.map(entry =>
      '<tr class="' + (index === step ? 'current' : '') + '"><td>0' + (index + 1) +
      '</td><td>' + labels[entry.account] + '</td><td>' + formatDelta(entry) + '</td></tr>'
    )
  )
  return '<details id="history" open><summary>' + t('汇总核对整笔汇款','Reconcile the full transfer') +
    '</summary><table><thead><tr><th>' + t('步骤','Step') + '</th><th>' +
    t('账户','Account') + '</th><th>USD</th></tr></thead><tbody>' + rows.join('') +
    '</tbody></table></details>'
}
