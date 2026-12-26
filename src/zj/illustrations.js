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
function bathZJ(t,theta,n=80){
 const p=1/(1+Math.exp(theta/t)),k=Math.round(n*p)
 return plate('等温副本的占据',mark(310,31,'N、V 固定　　热浴 '+t+' K')+seq(n,j=>{
  const x=80+j%10*51,y=64+30*Math.floor(j/10)
  return path('M'+(x-20)+' '+(y-12)+'h40v24h-40Z',1,rule,'none')+dot(x,y,6,j*37%n<k?signal:ink,0)
 })+mark(310,329,k+' / '+n+'　　连续概率 '+fm(p,4)))
}
function distZJ(k){
 const c=[1,4,6,4,1]
 return plate('四个副本的可区分排列',seq(5,j=>{
  const x=98+106*j
  return seq(c[j],q=>{
   let mask=Array.from({length:16},(_,i)=>i).filter(i=>i.toString(2).split('1').length===j+1)[q]
   return seq(4,v=>dot(x-24+v*16,267-38*q,5.7,mask&(1<<v)?signal:ink,0))
  })+mark(x,302,'n = '+j,j===k?'accent':'')+mark(x,51,'Ω = '+c[j],j===k?'accent':'')
 })+mark(310,341,'每行一种安排，橙点为激发态'))
}
function populationZJ(t,theta){
 const f=x=>1/(1+Math.exp(theta/x)),q=graph('激发概率','T / K','P',100,1000,0,.5,3,5)
 return q.draw(q.series(f)+q.point(t,f(t)),'能隙折合温度 '+theta+' K，两态各不简并')
}
function termZJ(t){
 const w=Math.exp(-400/t),q=1+w,p=w/q
 return {w,q,p,cv:p*(1-p)*(400/t)**2}
}
function measure(z){return [['T / K',fm(z.T,1)],['激发概率',fm(z.p,4)],['热容 / k',fm(z.cv,4)]]}
function rotors(u){
 const z=model.state(S.amount,u), k=Math.round(80*z.p)
 return mark(310,25,'八十个系统　　热浴 '+fm(z.T,1)+' K')+seq(80,i=>{
  const x=92+48*(i%10),y=55+23*Math.floor(i/10)
  return rect(x-16,y-9,32,18,'none',1)+dot(x,y,5,i*37%80<k?signal:ink,0)
 })+mark(310,250,'基态 '+(80-k)+'　　激发态 '+k)
}
