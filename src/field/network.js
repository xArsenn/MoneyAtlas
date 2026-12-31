// Each edge is a subject, predicate and object. Connectivity is conceptual.
const nodeTypes=[['机构','Institution'],['货币','Currency'],['账户','Account'],['系统与安排','Systems & schemes']]
const atlasNodes=[
 [0,'汇出行 A','Sending bank A','guide/19/3','bis'],
 [0,'代理行 C','Correspondent C','wire/3','bis'],
 [0,'收款行 B','Receiving bank B','wire/5','fed'],
 [0,'美联储','Federal Reserve','systems/15/1','fed'],
 [1,'美元','US dollar','guide/23/3','dollar'],
 [1,'人民币','Renminbi','systems/15/6','cips'],
 [1,'欧元','Euro','guide/21/4','sepa'],
 [2,'付款人存款','Payer deposit','wire/2','deposits'],
 [2,'同业美元存款','Correspondent deposit','guide/19/3','bis'],
 [2,'央行准备金','Reserves','systems/10','fed'],
 [2,'收款人存款','Payee deposit','wire/5','deposits'],
 [3,'SWIFT','SWIFT','guide/20/1','swift'],
 [3,'同步交收','PvP','guide/25/2','pvp'],
 [3,'Fedwire','Fedwire','systems/15/1','fed'],
 [3,'CIPS','CIPS','guide/20/2','cips'],
 [3,'SEPA','SEPA','guide/20/3','sepa']
]
const atlasEdges=[
 [1,8,'扣减客户的美元余额','debits'],[1,9,'持有对代理行的债权','holds a claim recorded as'],[1,12,'通过该网络发送指令','sends instructions via'],
 [2,9,'记录对汇出行的负债','owes the balance on'],[2,12,'从该网络接收指令','receives instructions via'],[2,14,'发起银行间付款','initiates settlement via'],
 [3,11,'贷记客户账户','credits'],[3,14,'通过该系统接收付款','receives transfers via'],
 [4,10,'在其账簿上记录','records balances of'],[4,14,'通过联储银行运营','operates via the Reserve Banks'],
 [8,5,'本例的计价币种为','is denominated in'],[9,5,'存放币种为','is denominated in'],[11,5,'本例的到账币种为','is denominated in'],
 [14,10,'在联储账户上完成转移','transfers balances of'],[14,5,'以该币种结算','settles in'],
 [13,5,'示例中一条支付腿使用','has an example leg in'],[13,7,'示例中另一条支付腿使用','has the other example leg in'],
 [15,6,'为跨境人民币业务提供清算结算','clears and settles cross-border payments in'],
 [15,13,'支持适用交易的同步交收','supports eligible trades using'],
 [16,7,'所涵盖的支付方案使用','defines payment schemes in']
].map(([a,b,...label])=>({a:a-1,b:b-1,label}))
const networkCases=atlasNodes.map(([type,cn,eng])=>({name:[cn,eng],keywords:nodeTypes[type]}))
const neighbours=i=>atlasEdges.filter(e=>e.a===i||e.b===i).map(e=>e.a===i?e.b:e.a)
function relationPath(a,b){
 const paths=[[a]],seen=new Set([a])
 for(const p of paths){
  const end=p[p.length-1]
  if(end===b)return p
  for(const j of neighbours(end))if(!seen.has(j)){seen.add(j);paths.push(p.concat(j))}
 }
 return []
}
const nodeTitle=i=>t(atlasNodes[i][1],atlasNodes[i][2])
let graphGoal=3
function graphLink(i){
 return guideLink(26,i,nodeTitle(i))
}
function nodeOptions(chosen,omit){
 return nodeTypes.map((type,k)=>`<optgroup label="${guideT(type)}">${atlasNodes.map(([kind],j)=>kind===k&&j!==omit?`<option value="${j}" ${j===chosen?'selected':''}>${nodeTitle(j)}</option>`:'').join('')}</optgroup>`).join('')
}
function graphPathView(i){
 const path=relationPath(i,graphGoal)
 return `<div class="ma-trail">${path.map(graphLink).join('<span aria-hidden="true"> — </span>')}</div><p class="g-caption">${t('这条线按最少关联数连接两个概念，可逆向查找。它不表示真实付款路径或系统直连。','The shortest conceptual chain can follow a link in either direction. It does not imply a payment route or direct system connection.')}</p>`
}
function graphChange(j){graphGoal=j;$('#ma-chain').innerHTML=graphPathView(guideItem)}
function networkView(i){
 if(graphGoal===i)graphGoal=i===3?0:3
 const adj=neighbours(i),edges=atlasEdges.filter(e=>e.a===i||e.b===i)
 const coords=adj.map((j,k)=>{
  const ang=Math.PI*2*k/adj.length-Math.PI/2+(adj.length===4?Math.PI/4:0)
  return [50+Math.cos(ang)*33,50+Math.sin(ang)*37]
 })
 const placed=(id,x,y)=>`<a href="${guideUrl(26,id)}" class="ma-node nt${atlasNodes[id][0]}" style="left:${x}%;top:${y}%"><small>${guideT(nodeTypes[atlasNodes[id][0]])}</small>${nodeTitle(id)}</a>`
 return `<div class="ma-net-controls">
 <label>${t('中心节点','Focus')}<select onchange="location.hash=guideUrl(26,+this.value)">${nodeOptions(i,-1)}</select></label>
 <label>${t('查找与此节点的关系','Connect to')}<select onchange="graphChange(+this.value)">${nodeOptions(graphGoal,i)}</select></label>
 </div>
 <div class="ma-split ma-network"><section class="ma-compass" aria-label="${t('相邻节点','Related nodes')}">
 <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><g stroke="#98bfad" stroke-width=".15" fill="none" opacity=".44">
 ${[12,24,37,45].map(r=>`<circle cx="50" cy="50" r="${r}" stroke-dasharray="1 1.1"/>`).join('')}</g>
 ${coords.map(([x,y])=>`<path d="M50 50 L${x} ${y}" stroke="#edc587" stroke-width=".45"/>`).join('')}</svg>
 <strong class="ma-hub">${nodeTitle(i)}</strong>
 ${adj.map((id,j)=>placed(id,...coords[j])).join('')}</section>
 <section><small>${guideT(nodeTypes[atlasNodes[i][0]])}　/　${adj.length} ${t('条关系','links')}</small><h2>${nodeTitle(i)}</h2>
 ${edges.map(e=>`<div class="ma-edge">${graphLink(e.a)} <span>${guideT(e.label)}</span> ${graphLink(e.b)}</div>`).join('')}
 <div id="ma-chain">${graphPathView(i)}</div></section></div>
 <p class="g-caption">${t('机构 A、C、B 沿用深圳至纽约的美元汇款案例。货币与支付系统的关系另以各自支持的业务为准。','Banks A, C and B refer to the Shenzhen–New York wire. The currency and scheme links describe separate examples.')}</p>
 <div class="g-more">${evidence(...new Set([i,...adj].map(id=>atlasNodes[id][4])))}${maNext(atlasNodes[i][3],'打开对应章节','Go to related study')}</div>`
}
