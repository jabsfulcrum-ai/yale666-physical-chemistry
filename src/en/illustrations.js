// Dimensioned drawings use a common 620 × 360 plate. Orange indicates the quantity being followed.
const ink='currentColor',signal='var(--signal)',paper='var(--paper)',rule='var(--line)',soft='var(--soft)'
const plate=(title,g,h=360)=>svg(620,h,g,`class="en-fig" role="img" aria-label="${title}"`)
const mark=(x,y,t,kind='',anchor='middle')=>txt(x,y,t,'en-'+(kind||'label'),anchor)
const focus=(x,y,t,c=signal)=>dot(x,y,16,c,0)+txt(x,y+6,t,'en-id')
const axis=(x,y,x2,y2,labX,labY)=>arrow(x,y,x2,y,1.7)+arrow(x,y,x,y2,1.7)+mark(x2,y+28,labX,'math')+mark(x-16,y2+7,labY,'math','end')
const locus=(fn,n=48)=>Array.from({length:n+1},(_,i)=>fn(i/n))
const string=pts=>pts.map(([x,y])=>x.toFixed(2)+' '+y.toFixed(2)).join('L')
const curve=(pts,w=2,c=ink,d='')=>path('M'+string(pts),w,c,'none',d)
const fillArea=(pts,fill='url(#hatch)')=>path('M'+string(pts)+'Z',0,ink,fill)
function tip(a,b,col=signal,r=7){
 const h=Math.atan2(b[1]-a[1],b[0]-a[0])
 return `<path d="M -${r} -${r*.64} L ${r} 0 -${r} ${r*.64} Z" transform="translate(${b.join(' ')}) rotate(${180*h/Math.PI})" fill="${col}"/>`
}
const directed=(points,dir=1,c=signal,w=3,dash='',index=.5)=>{
 const j=Math.round(index*(points.length-1))
 return curve(points,w,c,dash)+tip(points[j-dir],points[j],c,10)
}
function partition(){
 const n=S.cells,k=Math.min(n-1,Math.floor(S.strip*n/100))
 const pt=(s,T)=>{const [v,p]=EN.ideal(s,T);return [90+(v-9)*38,292-(p-126)*.82]}
 const outer=top=>locus(s=>pt(s,EN.branch(s,top)),140)
 const high=outer(true),low=outer(false)
 let g=axis(57,315,580,27,'V','p')
 const bands=[]
 for(let i=0;i<n;i++){
  const a=i/n,b=(i+1)/n,h=EN.branch((a+b)/2,true),l=EN.branch((a+b)/2,false)
  const iso=T=>locus(u=>pt(a+(b-a)*u,T),8),ad=s=>locus(u=>pt(s,h+(l-h)*u),30)
  const lines=[iso(h),ad(b),iso(l).reverse(),ad(a).reverse()]
  bands.push(lines)
  if(i===k)g+=fillArea(lines.flat(), 'var(--en-tint)')
 }
 for(const i of [...[...bands.keys()].filter(i=>i!==k),k]){
  const selected=i===k
  for(const [j,pts] of bands[i].entries()){
   const col=selected?signal:soft
   g+=curve(pts,selected?2.6:j%2?1:1.7,col,j%2?'6 5':'')
   if(selected&&(j%2||n<=8))g+=tip(pts[3],pts[4],col,n>16?4:6)
  }
 }
 g+=directed(high,1,ink,2.6,'',.52)+directed(low,-1,ink,2.6,'',.48)
 g+=line(403,41,446,41,2)+mark(459,48,'原循环','','start')+line(403,78,446,78,2,'6 5',soft)+mark(459,85,'绝热线','','start')
 return plate('由等温线与可逆绝热线围成的 '+n+' 个小卡诺循环',g)
}
function returning(ir,j){
 const a=locus(t=>[116+390*t,76+184*(1-Math.cos(t*Math.PI/2))])
 const b=locus(t=>[116+390*t,76+184*Math.sin(t*Math.PI/2)])
 const forward=ir?j>=2:j===2
 let g=axis(57,310,578,30,'V','p')
 g+=directed(a,1,signal,3,ir?'10 8':'')+mark(356,108,ir?'a　不可逆':'甲　可逆','accent')
 if(j>0)g+=directed(b,forward?1:-1,ink)+mark(225,262,ir?'b　可逆':'乙　可逆','label')
 else g+=curve(b,1.5,rule,'3 6')
 g+=focus(116,76,'1',ink)+focus(506,260,'2',ink)
 return plate(ir?'不可逆去程与可逆回程组成的循环':'连接相同端态的两条可逆路径',g)
}
function tsPlot(){
 const x=188,X=485
 let g=axis(91,302,569,26,'S','T / K')
 // Use a true zero baseline to keep heat areas proportional.
 const temp=t=>302-.418*t,a=temp(300),b=temp(S.isot)
 for(let t=0;t<=600;t+=150){
  g+=line(91,temp(t),550,temp(t),1,'5 5',rule)+mark(75,temp(t)+6,t,'tick','end')
 }
 g+=rect(x,b,X-x,302-b,'var(--en-tint)',0)+rect(x,a,X-x,302-a,'url(#hatch)',0)
 if(S.isot>300){
  g+=arrow(x,a-12,x,b+4,2,'6 5')+arrow(X,b+5,X,a-11,2,'6 5')+line(x,a,X,a,2,'5 5')
 }
 g+=directed(locus(s=>[x+s*(X-x),b]),1,signal)+mark((x+X)/2,b-16,S.isot+' K','accent')
 g+=focus(x,a,1,ink)+focus(X,a,2,ink)+mark((x+X)/2,275,'ΔS = 2 J/K','number')
 g+=mark(x,332,'S₁','math')+mark(X,332,'S₂','math')
 return plate('可逆热量是 T–S 图上曲线下的面积',g)
}
function particles(){
 const n=S.count,x0=S.opened?S.pattern%(2**n):0
 let g=rect(49,58,522,242,'none',2.4)+line(310,58,310,300,2,S.opened?'8 7':'',S.opened?rule:ink)
 g+=mark(181,38,'左室','label')+mark(439,38,'右室','label')
 for(let i=0;i<n;i++){
  const right=(x0>>i)&1,x=125+110*(i%2)+258*right,y=97+Math.floor(i/2)*55
  g+=focus(x,y,i+1,right?signal:ink)
 }
 g+=mark(310,337,'分配　'+Array.from({length:n},(_,i)=>(x0>>i)&1?'右':'左').join('  '),'label')
 return plate('区分每个粒子所在的半室',g)
}
function phases(){
 const j=st(9)
 let g=rect(75,30,470,269,'none',2.3)
 for(let i=0;i<40;i++){
  const k=i%8,m=Math.floor(i/8),a=i*2.4
  const x=j===0?191+k*34:j===1?112+k*53+Math.sin(a)*11:112+k*55+17*Math.sin(a)
  const y=j===0?133+m*36:j===1?173+25*m+9*Math.cos(a):62+51*m+9*Math.cos(a)
  const r=j===0?9:8
  g+=`<g transform="translate(${x} ${y})"><g class="en-molecule m${j}" style="animation-delay:${-i*.187}s;--dx:${(i%2?1:-1)*[1.6,7,16][j]}px;--dy:${(Math.sin(i)<0?1:-1)*[1.8,6,17][j]}px">${dot(0,0,r,i%7?paper:signal,2)}</g></g>`
 }
 g+=mark(310,335,['固态　围绕格点振动','液态　近邻不断更替','气态　遍及整个容器'][j],'label')
 return plate('相同粒子数的三种聚集状态，运动范围示意',g)
}
function thermalMachine(eta,quotients=false){
 const {out,release,sum}=EN.engine(eta),x=212
 let g=rect(68,19,288,53,'url(#hatch)',1.5)+rect(68,284,288,53,paper,1.5)
 g+=rect(100,27,224,37,paper,0)+mark(x,53,'T₁  =  600 K','number')+mark(x,318,'T₂  =  300 K','number')
 g+=arrow(x,72,x,126,2.8)+arrow(x,227,x,283,2.8)+arrow(x+50,177,526,177,2.6)
 g+=dot(x,177,50,paper,2.1)+mark(x,185,eta+'%','number')
 g+=mark(239,105,'Q₁  =  +600 J','number','start')+mark(239,263,'Q₂  =  '+fmt(release,0)+' J','number','start')
 g+=mark(402,161,'输出  '+out+' J','accent')+mark(403,212,quotients?'Q₁ + Q₂':'−W','math')
 if(eta>50)g+=mark(478,55,'假设值','accent')
 return plate('在两个热源之间工作的循环热机',g)
}
function enginePlot(){
 const {out,release,sum}=EN.engine(S.eta)
 const x=t=>83+6.67*t,y=v=>167-v*120
 let g=mark(71,29,'Σ Qᵢ / Tᵢ　·　J/K','label','start')
 g+=rect(x(50),y(.4),x(70)-x(50),y(-1)-y(.4),'url(#hatch)',0)
 for(let i of [-1,-.5,0,.4])g+=line(x(0),y(i),x(70),y(i),i===0?2:1,'',i===0?ink:rule)+mark(68,y(i)+7,i,'tick','end')
 g+=line(83,66,83,287,1.4)+line(83,287,x(70),287,1.4)+line(x(50),65,x(50),287,1.6,'7 5')
 for(let i of [0,20,40,50,70])g+=mark(x(i),315,i,'tick')
 g+=line(83,y(-1),x(50),y(0),3.2)+line(x(50),y(0),x(70),y(.4),3,'7 5',signal)+mark(310,347,'效率 η / %','label')
 g+=mark(x(50),86,'可逆上限','accent')+mark(x(60),264,'排除','label')+target(x(S.eta),y(sum))
 return plate('热温商之和对热机效率，超过百分之五十的部分不可实现',g)
}
function reservoirs(){
 const n=st(12),{Q,T,sum}=EN.bank(S.loss)
 let g=''
 for(let i=0;i<3;i++){
  const x=112+i*198,col=n===i+1?signal:ink
  g+=rect(x-86,25,172,80,i<n?'var(--en-tint)':paper,2,col)+mark(x,56,T[i]+' K','number')+mark(x,88,fmt(Q[i],0)+' J','label')
  g+=curve([[x,105],[x,145],[310+(i-1)*113,197]],2,col,i>=n?'6 5':'')
  g+=tip([x,i===2?148:100],[x,124],col,7)
 }
 g+=rect(110,197,400,72,paper,2)+mark(310,242,'工质　/　'+(n===3?'回到初态':'已计入 '+n+' 个热源'),'label')
 g+=mark(310,327,Q.map((q,i)=>i<n?fmt(q/T[i],1):'···').join('　　')+'　 J/K','number')
 return plate('逐项累加三个恒温热源的热温商',g)
}
function freePlot(){
 const j=st(14),r=S.ratio,w=528/r
 let g=rect(46,36,528,138,'none',2.4)
 const end=j>0
 if(!end)g+=rect(46+w,36,528-w,138,'url(#hatch)',0)+line(46+w,36,46+w,174,3,'',signal)+mark(46+(528+w)/2,112,r>1.3?'真空':'','label')
 else g+=line(46+w,36,46+w,174,1.6,'5 6',soft)
 g+=seq(48,i=>{
  const x=56+(i%12+.33*Math.sin(3*i))/11.42*(w-20),y=56+32*Math.floor(i/12)+5*Math.sin(i*1.7)
  const X=56+((i*31)%48)/48*506
  return `<g transform="translate(${end?X:x} ${y})"><g class="${j===1?'en-atom':''}" style="--start:${end?x-X:0}px;animation-delay:${(i%5)*.036}s">${dot(0,0,4.3,i%8?ink:signal,0)}</g></g>`
 })
 g+=mark(310,205,end?'末态　T₂ = 300 K':'初态　T₁ = 300 K','label')
 if(j>1){
  const top=locus(s=>[92+394*s,318-79/(1+(r-1)*s)])
  g+=axis(67,318,550,237,'V','p')+fillArea([[92,318],...top,[486,318]])+directed(top)
  g+=mark(373,241,'可逆等温　p = RT / V','accent')+mark(92,346,'V₁','math')+mark(486,346,'V₂','math')
 }else g+=mark(310,280,end?'Q = 0　　 W = 0　　 ΔU = 0':'刚性绝热容器　/　1 mol 理想气体','number')
 return plate('抽去隔板，对比可逆等温替代路径',g)
}
function adiabats(){
 const k=st(15),ir=k===1
 let g=rect(161,73,298,215,k<2?'url(#hatch)':paper,2)+rect(177,89,266,183,paper,1.8)
 g+=mark(310,159,k===0?'可逆膨胀':ir?'自由膨胀':'等温搅拌','label')+mark(310,210,k===0?'ΔS = 0':ir?'ΔS > 0':'ΔS = 0','math')
 if(k===0)g+=arrow(310,89,310,20,2.3)+mark(331,47,'输出功','accent','start')
 if(k===2)g+=arrow(312,21,312,90,2.3)+mark(335,47,'输入功','accent','start')+arrow(442,174,571,174,2.3)+mark(513,150,'放热','accent')
 g+=mark(310,331,k===2?'有摩擦的搅拌与放热相抵，状态不变':'绝热边界　/　Q = 0','label')
 return plate('绝热和等熵的区别',g)
}
function outlineBody(s){
 const gap=(1-S.contact)*38
 let g=rect(33,65,554,172,'none',2.5)
 for(const [i,t] of [s.A,s.B].entries()){
  const x=168+i*284
  g+=rect(x-109,91,218,119,'url(#hatch)',1.6)+dot(x,151,64,paper,2)+dot(x,151,59,paper,1)
  g+=seq(33,j=>`<path d="M${x} 96v${j%4?5:10}" transform="rotate(${-128+j*8} ${x} 151)" stroke="currentColor" stroke-width="1.3"/>`)
  g+=`<g transform="rotate(${(t-400)*.8} ${x} 151)">${line(x,162,x,106,3,'',signal)}</g>`+dot(x,151,4)+mark(x,185,i?'B':'A','label')
 }
 return g+rect(238,80-gap,144,10,signal,0)+rect(304,18-gap/3,12,62-gap*2/3,paper,1.8)+rect(279,13-gap/3,62,11,ink,0)
}
function transferLine(s){
 const x=u=>100+420*u,y=t=>129-97*(t-S.sink)/Math.max(1,S.hot-S.sink)
 let g=''
 if(S.hot===S.sink)return plate('初温相等，净传热量为零',line(100,75,520,75,2)+mark(310,55,'A 与 B 温度相同','label'),157)
 for(const [t,tag] of [[S.hot,'A'],[S.sink,'B']]){
  g+=mark(75,y(t)+7,tag,'label')+line(x(0),y(t),x(1),y((S.hot+S.sink)/2),1.5,'6 6',soft)
 }
 for(const [i,t] of [s.A,s.B].entries()){
  const c=i?signal:ink
  g+=line(x(0),y(i?S.sink:S.hot),x(S.phase),y(t),3,'',c)+dot(x(S.phase),y(t),6,c,0)
 }
 g+=mark(547,y((S.hot+S.sink)/2)+7,'平衡','tick')
 return plate('两块金属随传热份额变化的温度',g,157)
}
function equilibrium(){
 const h=S.hot,c=S.sink,u=S.phase,s=EN.pair(h,c,u),max=EN.pair(h,c,1)
 const x=t=>91+375*t,y=v=>287-194*(v/Math.max(max.total,1e-12))
 let g=axis(91,287,571,42,'Q / J','ΔS')
 g+=mark(101,44,'J/K','tick','start')
 if(max.q===0)return plate('两块金属初温相等',g+mark(322,163,'初温相等　/　净传热量为零','label')+target(91,287))
 g+=line(91,93,466,93,1,'5 4',soft)+line(466,93,466,287,1,'5 4',soft)
 g+=mark(84,100,max.total.toFixed(max.total<.01?5:2),'tick','end')+mark(466,316,max.q,'tick')+mark(88,315,0,'tick')
 g+=mark(460,68,'同温','accent')+mark(504,213,'试算','tick')+mark(306,36,'斜率 = 1 / Tᴮ − 1 / Tᴬ','tick')
 const v=t=>[x(t),y(EN.pair(h,c,t).total)]
 g+=curve(locus(v),2.6)+curve(locus(t=>v(1+.23*t)),2,soft,'7 6')
 if(S.lock&&S.lock.hot===h&&S.lock.sink===c)g+=dot(...v(S.lock.phase),9,paper,2,'3 3')
 const tangent=t=>[x(t),y(s.total+(t-u)*s.slope*max.q)]
 g+=curve([tangent(Math.max(0,u-.14)),tangent(Math.min(1.23,u+.14))],2.6,signal)+target(...v(u))
 return plate('拖动橙色点观察熵随传热量增加，在同温处达到最大值',g,338)
}
function boundary(){
 let g='',n=S.boundary,f=S.flip?-1:1
 for(let i=0;i<2;i++){
  const x=156+308*i
  g+=rect(x-93,79,186,175,'none',1.8)+rect(x-93,79,186,45,'url(#hatch)',1.4)
  g+=mark(x,165,i?'300 K':'600 K','number')+mark(x,212,fmt(f*(i?2:-1),0)+' J/K','accent')
 }
 g+=arrow(f===1?251:369,161,f===1?369:251,161,2.5)+mark(310,144,'600 J','tick')
 g+=`<rect x="${n===1?350:42}" y="58" width="${n===2?536:228}" height="216" fill="none" stroke="var(--signal)" stroke-width="2.2" stroke-dasharray="9 6"/>`
 g+=mark(310,317,['系统只含高温热源','系统只含低温热源','两个热源构成孤立整体'][n],'label')
 return plate('系统边界与恒温热源的熵变',g)
}
