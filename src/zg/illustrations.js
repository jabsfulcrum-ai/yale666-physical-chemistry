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
function measure(z){return [['左室粒子',z.n],['组合数',z.omega],['熵 / k',fm(z.s,4)]]}
function waysZG(N,n){let w=1;for(let j=1;j<=n;j++)w=w*(N+1-j)/j;return Math.round(w)}
function roomsZG(N,n){
 const w=waysZG(N,n)
 return seq(2,j=>rect(60+250*j,37,250,149,soft,1.6)+mark(184+250*j,27,j?'右室':'左室'))+
 seq(N,j=>{const k=j<n?j:j-n,x=(j<n?92:342)+(k%4)*59,y=64+46*Math.floor(k/4)
 return dot(x,y,19,j<n?signal:paper,1)+mark(x,y+6,j+1)})+mark(310,229,'左 '+n+'　　右 '+(N-n)+'　　相同计数共有 '+w+' 种')
}
function rotors(u){const z=model.state(S.amount,u);return roomsZG(z.N,z.n)}
function binZG(N,n){
 const p=waysZG(N,N/2)
 return plate('两室分布',mark(310,38,'N = '+N+'　　左室有 '+n+' 个粒子')+line(62,272,554,272)+seq(N+1,j=>{
  const x=80+460*j/N,h=204*waysZG(N,j)/p
  return rect(x-12,272-h,24,h,j===n?signal:ink,0)+mark(x,297,j,'unit')
 })+mark(310,341,'横轴是左室粒子数，柱高正比于组合数'))
}
const Rzg=8.31446261815324
function partsZG(t,m=.0280134,p=1e5){
 const x=3352/t,a=Rzg*(1.5*Math.log(m)+2.5*Math.log(t)-Math.log(p)+20.723)
 return [a,Rzg*(Math.log(t/(2*2.863))+1),Rzg*(x/Math.expm1(x)-Math.log1p(-Math.exp(-x)))]
}
function n2ZG(t,i){return bars('氮气的三项摩尔熵',['平动','转动','振动'],partsZG(t),195,'单位 J/(mol K)',4,i)}
function entropyZG(i){
 const data=[['Ne',146.32,146.6],['O₂',205.15,205.14],['HCl',186.88,186.3],['HI',206.80,206.59],['Cl₂',223.16,223.07]]
 return plate('标准摩尔熵比较',mark(120,47,'物质')+mark(273,47,'统计熵')+mark(457,47,'量热熵')+data.map(([n,a,b],j)=>{
  const y=93+j*46
  return line(68,y+12,555,y+12,i===j?2:1,'',i===j?signal:rule)+mark(120,y,n)+mark(273,y,fm(a))+mark(457,y,fm(b))
 }).join('')+mark(310,337,'298.15 K，单位 J/(mol K)'))
}
