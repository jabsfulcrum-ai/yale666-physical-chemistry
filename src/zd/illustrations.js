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
function measure(z){return [['T / K',fm(z.T,1)],['配分函数',fm(z.q,5)],['激发概率',fm(z.P,5)]]}
function weightD(g,T,normalized=true){
 const w=Math.exp(-500/T),q=1+g*w,d=normalized?q:1
 return seq(2,j=>{
  const y=j?62:190,n=j?g:1,p=(j?w:1)/d
  return mark(50,y+5,j?'激发':'基态')+seq(n,k=>{
   const x=284+(k-(n-1)/2)*89
   return line(x-35,y,x+35,y,3)+rect(x-28,y-48*p,56,48*p,j?signal:ink,0)+mark(x,y+27,fm(p,3),'unit')
  })+mark(559,y+6,fm(p*n,4),j?'accent':'label')
 })+mark(310,251,normalized?'格下是每态概率，右侧是该级概率':'格下是每态因子，右侧是该级权重','unit')
}
function rotors(u){const z=model.state(S.amount,u);return weightD(z.g,z.T)}
function levelD(g,T,norm){
 return plate('逐态和逐级计数',mark(310,33,'T = '+T+' K　/　激发态简并度 '+g,'accent')+'<g transform="translate(0 59)">'+weightD(g,T,norm)+'</g>')
}
function cuboidD(t){
 const x=165/Math.sqrt(1+2*t),h=x*t,dx=.5*x,dy=dx*.47,X=300-(x+dx)/2,Y=174+(h+dy)/2
 return plate('固定表面积的长方体',mark(310,34,'底面为正方形　/　高与底边之比 '+fm(t,2),'accent')+
 rect(X,Y-h,x,h,soft)+seq(2,j=>line(X+x*j,Y-h,X+dx+x*j,Y-h-dy,2))+line(X+dx,Y-h-dy,X+dx+x,Y-h-dy,2)+
 line(X+x+dx,Y-h-dy,X+x+dx,Y-dy,2)+line(X+x,Y,X+x+dx,Y-dy,2)+line(X,Y,X+dx,Y-dy,1,'4 4')+
 line(X+dx,Y-dy,X+dx,Y-h-dy,1,'4 4')+line(X+dx,Y-dy,X+dx+x,Y-dy,1,'4 4')+
 mark(X+x/2,Y+25,'x')+mark(X-24,Y-h/2,'z')+mark(X+x+dx/2+12,Y-dy/2+25,'y')+mark(310,345,'三条边一起调整，表面积始终不变','unit'))
}
function constrainedD(i){
 const x=[4,3,2,1,0][i],b=[x,8-2*x,x]
 return bars('三个能级的分布',['0','1','2'],b,8,'粒子数固定为八，能量固定为八个单位',0,1)
}
