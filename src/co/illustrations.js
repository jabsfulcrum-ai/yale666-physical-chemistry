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
function bars(top,bottom,a,b,unit=''){
 const base=130,w=430/Math.max(a,b,.000001)
 return plate('两项读数对比',seq(2,j=>{
 const v=j?b:a,y=102+148*j
 return mark(70,y+9,j?bottom:top,'math')+line(base,y,570,y,1,'',rule)+line(base,y,base+w*v,y,15,'',j?signal:ink)+mark(345,y-36,fm(v,5)+' '+unit,j?'accent':'math')
 })+mark(312,337,'共用零点　/　同尺度'))
}
function rotors(u){
 const {h,p,x,y}=CO.state(S.amount,u),a=224-166*x,b=224-166*y
 return seq(2,j=>{
  const X=j?310:90,Y=j?b:a
  return rect(X,Y,220,235-Y,j?'var(--en-tint)':rule,0)+path('M'+X+' 45V235h220V45',2.5)+line(X,Y,X+220,Y,2,'',j?signal:ink)+
  mark(X+110,28,j?'p + '+fm(p,2)+' kPa':'p')+mark(X+110,225,j?'溶液':'纯溶剂')+
  (j?seq(9,t=>dot(345+62*(t%3),Y+14+Math.floor(t/3)*(194-Y)/3.2,4,signal,0))+
  arrow(420,38,420,Y-4,2):'')
 })+rect(303,45,14,190,'url(#hatch)',1.8)+line(90,a,47,a,1,'3 4')+line(530,b,574,b,1,'3 4')+
 line(47,a,47,b,2,'',signal)+line(47,b,310,b,1,'4 5',soft)+(h?mark(29,(a+b)/2+5,'h','math'):'')+
 mark(310,259,'半透膜')+(u<.5?arrow(254,188,368,188,3):'')
}
function phaseChart(u,boil){
 const delta=137*u,C=331+(boil?1:-1)*delta
 const lineY=x=>boil?176-.46*(x-331):157+.43*(x-331),reference=x=>boil?176:157+.13*(x-331)
 const sol=x=>lineY(x)+delta*(boil?.46:.30)
 const trace=(f,c,d='')=>curve(locus(v=>{const x=boil?213+344*v:111+446*v;return [x,f(x)]}),2.8,c,d)
 const text=boil?'外压':'纯固体 A',sym=boil?'Tb':'Tf'
 return plate(boil?'沸点右移':'凝固点左移',axis(82,305,587,23,'T',boil?'p':'μ')+
 trace(reference,ink,'6 4')+trace(lineY,ink)+trace(sol,signal)+
 mark(boil?132:554,158,text,'label',boil?'start':'end')+mark(326,29,boil?'蒸气压　/　局部斜率':'化学势　/　局部斜率')+
 seq(2,j=>{
  const X=j?C:331,Y=reference(X)
  return line(X,Y,X,305,1.4,'4 4',j?signal:ink)+dot(X,Y,j?6:5,j?signal:ink)+
  mark(X+(j?1:-1)*(boil?1:-1)*22,335,sym+(j?'':'*'),j?'accent':'math')
 })+
 mark(boil?529:173,boil?50:42,'纯液 A')+mark(boil?560:126,boil?272:239,'溶液中 A','accent',boil?'end':'start')+line(boil?505:153,boil?246:215,boil?529:140,sol(boil?529:140),1.3,'3 4',signal)+
 (u>.08?arrow(331,287,C,287,2):''))
}
function osmotic(r,head=false){
 const equilibrium=r===1,L=86+(head?14*r:0),H=172-L
 return plate('瞬时溶剂流向',rect(308,H,244,274-H,'var(--en-tint)',0)+
 path('M64 48v226h488V48',3)+line(64,L,308,L,3)+line(308,H,552,H,3)+rect(301,48,14,226,'url(#hatch)',1.8)+
 mark(176,42,'纯溶剂　p')+mark(438,42,head?'溶液　p':'溶液　p + Δp')+
 (head?line(308,L,587,L,1,'4 3')+line(552,H,587,H,1,'4 3')+line(581,H,581,L,2,'',signal)+(r?mark(596,93,'h','math'):''):r?seq(3,j=>arrow(360+j*71,79-r*15,360+j*71,85,2)):'')+
 seq(8,j=>dot(350+j%4*54,118+Math.floor(j/4)*122,6,signal,0))+
 mark(308,306,'半透膜')+
 (equilibrium?mark(430,188,'溶剂无净迁移','accent'):arrow(r<1?145:469,181,r<1?469:145,181,3))+
 mark(308,343,(head?'ρ g h / Π = ':'Δp / Π = ')+fm(r),'math'))
}
function particles(i){
 const n=i===2?4:8
 return plate('粒子计数',seq(2,j=>{
 const X=50+j*276
 return path('M'+X+' 42v245h240V42',2)+rect(X,85,240,202,'var(--en-tint)',0)+line(X,85,X+240,85,2)+
 mark(X+120,34,j?['葡萄糖','蔗糖','缔合示意'][i]:'参照')+
 seq(j?n:8,k=>{
 const x=X+68+104*(k%2),y=108+48*Math.floor(k/2)*(j&&i===2?3:1)
 return j&&i===2?dot(x-11,y,11,signal)+dot(x+11,y,11,signal):dot(x,y,j&&i?15:11,j?signal:ink)
 })+mark(X+120,325,(j?n:8)+' 个粒子',j?'accent':'label')
 }))
}
function constants(list,i){
 const max=Math.max(...list.map(z=>z[1])),h=312/list.length
 return plate('溶剂常数比较',list.map(([name,v],j)=>{
 const y=28+h*j
 return mark(121,y+7,name,i===j?'accent':'label','end')+line(147,y,147+333*v/max,y,12,'',i===j?signal:ink)+mark(554,y+7,v,i===j?'accent':'number')
 }).join('')+mark(332,350,'K · kg / mol','math'))
}
