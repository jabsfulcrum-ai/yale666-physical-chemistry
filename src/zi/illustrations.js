// Dimensioned drawings use a common 620 × 360 plate. Orange indicates the quantity being followed.
const ink='currentColor',signal='var(--signal)',paper='var(--paper)',rule='var(--line)',soft='var(--soft)'
const plate=(title,g,h=360)=>svg(620,h,g,`class="en-fig" role="img" aria-label="${title}"`)
const mark=(x,y,t,kind='',anchor='middle')=>txt(x,y,String(t).replace(/([)])[ᵥₜₛₚ]/g,m=>')<tspan dy="5" font-size="70%">'+({'ᵥ':'V','ₜ':'T','ₛ':'S','ₚ':'p'})[m[1]]+'</tspan>'),'en-'+(kind||'label'),anchor)
const focus=(x,y,t,c=signal)=>dot(x,y,16,c,0)+txt(x,y+6,t,'en-id')
const axis=(x,y,x2,y2,labX,labY)=>arrow(x,y,x2,y,1.7)+arrow(x,y,x,y2,1.7)+mark(588,y+25,labX,'math')+mark(73,34,labY,'math','end')
const locus=(fn,n=48)=>Array.from({length:n+1},(_,i)=>fn(i/n))
const string=pts=>pts.map(([x,y])=>x.toFixed(2)+' '+y.toFixed(2)).join('L')
const curve=(pts,w=2,c=ink,d='')=>path('M'+string(pts),w,c,'none',d)
function ladder(items,n){
 return plate('推导路径',seq(4,i=>{
 const y=48+i*86
 return (i?arrow(89,y-58,89,y-24):'')+dot(89,y,21,i===n?signal:paper)+mark(89,y+6,'0'+(i+1))+line(129,y+27,558,y+27,i===n?3:1,'',i===n?signal:rule)+mark(140,y+7,items[i],i===n?'accent':'math','start')
 }))
}
function graph(label,xTitle,yTitle,x0,x1,y0,y1,cols=4,rows=4){
 const X=x=>101+432*(x-x0)/(x1-x0),Y=y=>264-200*(y-y0)/(y1-y0)
 const num=x=>String(+x.toFixed(4)).replace('-','−')
 const frame=mark(96,30,yTitle,'label','start')+mark(574,30,label,'accent','end')+
 seq(rows+1,j=>{const y=y0+(y1-y0)*j/rows;return mark(73,Y(y)+4,num(y),'unit','end')+line(101,Y(y),533,Y(y),1,'3 5',rule)})+
 seq(cols+1,j=>{const x=x0+(x1-x0)*j/cols;return mark(X(x),290,num(x),'unit')+line(X(x),264,X(x),271,2)})+
 arrow(101,265,567,265)+arrow(101,265,101,47)+mark(316,319,xTitle)
 const series=(fn,col=ink,w=2.8,d='')=>curve(locus(u=>{const x=x0+(x1-x0)*u;return [X(x),Y(fn(x))]},90),w,col,d)
 const point=(x,y)=>line(X(x),Y(y),X(x),264,1.5,'5 4',signal)+line(101,Y(y),X(x),Y(y),1.5,'5 4',signal)+dot(X(x),Y(y),6,signal,0)
 return {frame,X,Y,series,point,draw:(pic,note)=>plate(label,frame+pic+mark(310,350,note,'unit'))}
}
function bars(label,names,values,scale,units,nd=1,selected=names.length-1){
 const W=362
 return plate(label,mark(310,38,label)+seq(5,j=>line(112+W*j/4,61,112+W*j/4,296,1,'3 4',rule))+
 seq(names.length,j=>{
 const y=62+(j+.5)*235/names.length
 return mark(95,y+6,names[j],'label','end')+rect(112,y-13,W*values[j]/scale,26,j===selected?signal:ink,0)+mark(489,y+6,fm(values[j],nd),'label','start')
 })+line(112,296,474,296,2)+mark(310,338,units))
}
function flow(title,steps,n){
 return plate(title,mark(310,29,title,'accent')+seq(4,i=>{
 const y=76+i*76
 return (i?arrow(86,y-54,86,y-25):'')+dot(86,y,20,n===i?signal:paper,2)+mark(86,y+6,pad(i+1))+
 mark(137,y+6,steps[i],n===i?'accent':'label','start')+line(137,y+23,575,y+23,n===i?2:1,'',n===i?signal:rule)
 }))
}
const Rzi=8.31446261815324
const namesZI=['H₂','O₂','CO','CO₂','CH₄','H₂O']
const minusPhiZI=[[102.28,176.09,168.52,182.37,152.66,155.67],[117.24,191.24,183.62,199.56,170.61,172.91],[137.09,212.24,204.17,226.51,199.48,196.85],[149.02,225.25,216.77,244.79,221.49,211.87]]
const heatZI=[8.468,8.660,8.673,9.364,10.029,9.910]
function measure(z){return [['T / K',fm(z.T,1)],['标准常数',fm(z.K,4)],['B 的摩尔分数',fm(z.y,4)]]}
function rotors(u){
 const z=model.state(S.amount,u)
 return mark(310,34,'A ⇌ B　　　基态简并度比 '+z.g)+seq(2,j=>{
 const y=83+j*74,p=j?z.y:1-z.y
 return mark(72,y+7,j?'B':'A')+rect(102,y-17,363,34,soft)+rect(102,y-17,363*p,34,j?signal:ink,0)+mark(530,y+7,fm(100*p,2)+'%')
 })+mark(310,237,'K = yB / yA　　ΔU₀ = 5 kJ/mol')
}
function tableZI(i){
 const a=i===4?heatZI:minusPhiZI[i]
 return bars(i===4?'298.15 K 焓增量':'−Φ　'+[298,500,1000,1500][i]+' K',namesZI,a,i===4?12:250,i===4?'单位 kJ/mol':'单位 J/(mol K)，取表列的正值',i===4?3:2,-1)
}
function hiZI(t){
 const qt=(2*Math.PI*2.1239e-25*1.380649e-23*t/6.62607015e-34**2)**1.5*Rzi*t/1e5,qr=t/9.125,qv=1/(-Math.expm1(-3208/t)),q=qt*qr*qv
 return {qt,qr,qv,q,phi:-Rzi*Math.log(q/6.02214076e23)}
}
function contrastZI(i){
 const d=[[226.51,137.09,204.17,196.85],[9.364,8.468,8.673,9.910],[-393.15,0,-110.52,-241.82]][i]
 return plate('水煤气变换数据',mark(314,36,['−Φ，1000 K','焓增量，298.15 K','标准生成焓，298.15 K'][i])+seq(4,j=>{
  const y=91+53*j
  return line(93,y+13,525,y+13,1,'',rule)+mark(156,y,['CO₂','H₂','CO','H₂O'][j])+mark(310,y,j<2?'产物　+1':'反应物　−1')+mark(468,y,fm(d[j],i===1?3:2),j<2?'accent':'label')
 })+mark(310,338,i?'单位 kJ/mol':'单位 J/(mol K)，记得将表值变号'))
}
function evalZI(T,g){return g*Math.exp(-5000/(Rzi*T))}
function kgraphZI(T,g){
 const f=t=>evalZI(t,g),q=graph('两态模型','T / K','K',200,1000,0,2.5,4,5)
 return q.draw(q.series(f)+q.point(T,f(T)),'基态简并度比为 '+g+'，升温减弱能量差的影响')
}
