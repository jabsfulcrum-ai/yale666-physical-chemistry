// Dimensioned drawings use a common 620 × 360 plate. Orange indicates the quantity being followed.
const ink='currentColor',signal='var(--signal)',paper='var(--paper)',rule='var(--line)',soft='var(--soft)'
const plate=(title,g,h=360)=>svg(620,h,g,`class="en-fig" role="img" aria-label="${title}"`)
const mark=(x,y,t,kind='',anchor='middle')=>txt(x,y,String(t).replace(/([)])[ᵥₜₛₚ]/g,m=>')<tspan dy="5" font-size="70%">'+({'ᵥ':'V','ₜ':'T','ₛ':'S','ₚ':'p'})[m[1]]+'</tspan>'),'en-'+(kind||'label'),anchor)
const focus=(x,y,t,c=signal)=>dot(x,y,16,c,0)+txt(x,y+6,t,'en-id')
const axis=(x,y,x2,y2,labX,labY)=>arrow(x,y,x2,y,1.7)+arrow(x,y,x,y2,1.7)+mark(x2,y+28,labX,'math')+mark(x-16,y2+7,labY,'math','end')
const locus=(fn,n=48)=>Array.from({length:n+1},(_,i)=>fn(i/n))
const string=pts=>pts.map(([x,y])=>x.toFixed(2)+' '+y.toFixed(2)).join('L')
const curve=(pts,w=2,c=ink,d='')=>path('M'+string(pts),w,c,'none',d)
function ladder(items,n){
 return plate('推导路径',seq(4,i=>{
 const y=48+i*86
 return (i?arrow(89,y-58,89,y-24):'')+dot(89,y,21,i===n?signal:paper)+mark(89,y+6,'0'+(i+1))+line(129,y+27,558,y+27,i===n?3:1,'',i===n?signal:rule)+mark(140,y+7,items[i],i===n?'accent':'math','start')
 }))
}
// Scale marks are defined in instrument coordinates. The lower track is logarithmic.
function rotors(u){
 const z=EQ.state(S.amount,u),X=t=>76+t*468
 const dial=(x,reading,max,label,mid=false)=>{
  const ticks=seq(41,i=>'<g transform="rotate('+((i-20)*6)+' '+x+' 93)">'+line(x,23,x,i%5?29:36,i%5?1:2)+'</g>')
  const angle=(reading/max-(mid?0:.5))*(mid?120:240)
  return dot(x,93,80,'none',2)+ticks+'<g transform="rotate('+angle+' '+x+' 93)">'+line(x,101,x,28,3,'',signal)+'</g>'+dot(x,93,5)+mark(x,119,fm(reading,mid?3:1),'number')+mark(x,146,label)
 }
 return dial(106,z.pA,100,'A / kPa')+dial(310,z.ln,Math.log(8),'ΔᵣGₘ / RT',true)+dial(514,z.pB,100,'B / kPa')+
 line(76,213,544,213,2)+seq(41,i=>line(X(i/40),213,X(i/40),i%10?220:226))+
 seq(5,i=>mark(X(i/4),249,[.25,.5,1,2,4][i],'tick'))+
 mark(38,220,'Jₚ','math')+mark(X(z.eq),198,'K°')+line(X(z.eq),201,X(z.eq),225,3)+target(X(u),213)
}
function directionPlot(amount,u){
 const z=EQ.state(amount,u),X=t=>69+488*t,Y=v=>178-v*58
 return plate('压力商和标准平衡常数的比较',mark(313,25,'ΔᵣGₘ / RT　＝　ln (Jₚ / K°)')+
 seq(5,i=>line(X(i/4),48,X(i/4),303,1,'4 5',rule)+mark(X(i/4),327,[.25,.5,1,2,4][i],'tick')+
 line(69,Y(i-2),558,Y(i-2),1,'4 5',rule)+mark(41,Y(i-2)+6,i-2,'tick'))+
 arrow(69,303,69,42)+arrow(69,178,580,178)+
 line(69,Y(EQ.state(amount,0).ln),557,Y(EQ.state(amount,1).ln),3)+
 line(X(z.eq),163,X(z.eq),194,2,'',signal)+mark(X(z.eq)-10,161,'K°','accent','end')+
 line(X(u),Y(z.ln),X(u),303,2,'3 5',signal)+target(X(u),Y(z.ln))+
 mark(309,355,'Jₚ　/　对数刻度'))
}
function pairPlot(a,b){
 return plate('两种气体的分压',mark(310,41,'A ⇌ B　　总压 100 kPa')+
 [a,b].map((p,i)=>{
 const y=126+134*i
 return mark(46,y+6,i?'B':'A','math')+line(84,y,554,y,14,'',rule)+line(84,y,84+p*4.7,y,14,'',i?signal:ink)+
 seq(11,j=>line(84+j*47,y+14,84+j*47,y+(j%5?21:28),1))+
 mark(312,y-33,fm(p,1)+' kPa',i?'accent':'math')
 }).join('')+mark(310,335,'Jₚ = '+fm(b/a,3),'accent'))
}
function gasBars(values,labels,cap){
 const dx=475/values.length
 return plate('气体组成',line(71,277,549,277,2)+values.map((v,j)=>{
  const x=73+(j+.5)*dx,h=183*v/Math.max(...values)
  return rect(x-29,277-h,58,h,j%2?signal:ink,0)+mark(x,256-h,fm(v,2),'number')+mark(x,307,labels[j])
 }).join('')+mark(310,349,cap))
}
function decomposition(i){
 const X=v=>100+Math.log10(v*100)*100
 return plate('两种碳酸盐的分解压',mark(310,40,'600 K　/　分解压　Pa')+
 [0.0453,28.4].map((v,j)=>{
  const y=120+110*j
  return mark(100,y-25,(j?'MgCO₃':'CaCO₃')+'　'+v+' Pa',j===i?'accent':'label','start')+
  line(100,y,500,y,2,'',rule)+line(100,y,X(v),y,7,'',j===i?signal:ink)+
  dot(X(v),y,6,j===i?signal:ink)+line(X(v),y,X(v),275,1,'4 4')
 }).join('')+arrow(100,275,536,275)+seq(5,j=>mark(100+j*100,307,[.01,.1,1,10,100][j],'tick'))+
 mark(310,348,'对数刻度'))
}
