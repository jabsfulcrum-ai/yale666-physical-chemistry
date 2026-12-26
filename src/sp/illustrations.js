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
// Coordinate plane is schematic. OC follows x=235+295s, y=244−90s−100s².
const boundary=(j,a)=>j===a?signal:ink
const isobar=[[469,159],[235+295*(Math.sqrt(42100)-90)/200,159],[311,159],[235-85*39/208,159],[139,159]]
function waterMap(a=-1,mode='',which=0){
 const meta=mode==='meta',trip=mode==='triple',walk=mode==='walk'
 let g=axis(65,311,567,27,'T','p')+
 path('M235 244L196 36',a===0?4:2.3,boundary(0,a))+
 path('M235 244Q382.5 199 530 54',a===1?4:2.3,boundary(1,a))+
 path('M235 244Q163 284 90 296',a===2?4:2.3,boundary(2,a))+
 mark(175,45,'A','math')+mark(96,279,'B','math')+mark(553,51,'C','math')+
 mark(133,111,'冰')+mark(302,100,'液水')+mark(460,249,'水蒸气')+
 dot(530,54,5,trip&&which===2?signal:ink)+dot(235,244,trip?9:5,trip&&which!==2?signal:ink)+mark(246,271,'O','math')+
 (trip?'':mark(311,345,'示意　/　不按比例','tick'))
 if(walk){
  g+=line(90,159,528,159,1.5,'6 4',soft)+arrow(521,159,487,159,2)+mark(468,188,'101.325 kPa','tick')
  isobar.forEach(([x,y],i)=>{g+=dot(x,y,i===which?8:4,i===which?signal:ink)+mark(x+(i===3?22:5),y-16,'abcde'[i],i===which?'accent':'math')})
 }else if(meta){
  g+=path('M235 244Q162 266 115 269',3,which===2?ink:signal,'none','8 6')+mark(117,252,'C′','math')
  // Both branches have nearly the same abscissa for a given curve parameter.
  const t=.66,x=235-146*t+26*t*t,r=(144-Math.sqrt(144**2+4*(235-x)))/-2
  const ys=244+80*r-28*r*r,yl=244+44*t-19*t*t
  g+=line(x,202,x,311,1.4,'5 4')+dot(x,ys,5,which===2?signal:ink)+dot(x,yl,5,which===2?ink:signal)
 }else if(trip){
  const [x,y]=which===2?[530,54]:[235,244]
  g+=line(x,311,x,y,1,'6 4')+line(65,y,x,y,1,'6 4')+mark(which===2?490:x,333,which===2?'373.95 ℃':'0.01 ℃','tick')+mark(which===2?308:134,y-9,which===2?'22.064 MPa':'611.15 Pa','tick')
 }else if(mode==='cross'){
  const pt=[[210,111],[382.5,174],[162.75,277]][a],x=pt[0],y=pt[1]
  const dir=which===2?-1:1,h=a===1&&which===0||a===0&&which===1
  g+=dot(x,y,6,signal)
  if(which!==0){
   if(h||a===1)g+=arrow(x,y,x,y-43*dir,2.5)
   else g+=arrow(x,y,x+46*dir,y,2.5)
  }
 }
 return plate('水的压力温度相图',g)
}
function sulfurMap(which,mode='junction'){
 const J=[[404,55],[190,258],[380,216],[252,237]],meta=mode==='meta'
 let g=axis(65,311,566,30,'T','p')+mark(150,123,'正交硫',mode==='regions'&&which===0?'accent':'label')+mark(471,135,'液态硫')+mark(390,277,'硫蒸气')+mark(333,194,'单斜硫',mode==='regions'&&which===0?'accent':'label')+mark(313,347,'图 6.2.3　/　相界示意','tick')
 const edges=[['M404 55L190 258',0,1],['M404 55L380 216',0,2],['M190 258L380 216',1,2],['M404 55L433 20',0],['M190 258Q130 281 87 289',1],['M380 216Q471 201 536 159',2]]
 for(const [d,...ids] of edges){
  const lit=mode==='junction'&&ids.includes(which)||mode==='regions'&&which===1
  g+=path(d,lit?3.6:2,lit?signal:ink)
 }
 J.slice(0,3).forEach(([x,y],i)=>{g+=dot(x,y,5,i===which&&mode==='junction'?signal:ink)+mark(x+(i===1?-24:25),y+(i===0?9:i===1?-6:23),['O₁','O₂','O₃'][i],'math')})
 if(meta||which===3){
  J.slice(0,3).forEach(([x,y],i)=>{g+=line(x,y,252,237,2.6,'7 5',which===i||which===3?signal:soft)})
  g+=dot(252,237,5,signal)+mark(277,226,'O′','accent')
 }
 return plate('硫的四个相区与三相点',g)
}
function cooling(z){
 const X=q=>66+506*q,Y=t=>280-1.73*(t+10)
 return plate('等压冷却的两个平台',axis(66,295,585,34,'u','t')+
 [120,100,0,-10].map(v=>mark(55,Y(v)+(v===-10?11:4),v,'tick','end')).join('')+
 mark(341,32,'101.325 kPa')+mark(519,31,'t / ℃')+
 curve([0,.125,.375,.625,.875,1].map(q=>[X(q),Y(SP.state(0,q).t)]),2.6)+
 mark(193,Y(100)-15,'凝结','label')+mark(437,Y(0)-21,'凝固','label')+
 line(X(z.q),Y(z.t),X(z.q),295,1.6,'5 4')+dot(X(z.q),Y(z.t),7,signal)+
 mark(312,341,'冷却进程　/　不代表时间','tick'))
}
function rotors(u){
 const z=SP.state(S.amount,u)
 return cooling(z).replace('<svg ','<svg width="435" height="255" ')+
 [['汽',z.gas],['水',z.water],['冰',z.ice]].map(([k,v],j)=>mark(448,46+78*j,k)+mark(590,46+78*j,fm(v*100,1)+'%','label','end')+rect(438,57+78*j,153,12,'none',1,rule)+rect(438,57+78*j,153*v,12,j===1?signal:ink,0)).join('')
}
function axesPlot(i){
 const x=[262,443,262][i],y=[215,215,84][i]
 return plate('以温度和压力为坐标',axis(80,292,563,32,'T / K','p / kPa')+
 [300,350].map((v,j)=>mark(262+181*j,322,v,'tick')+mark(58,221-131*j,[100,200][j],'tick')).join('')+
 line(80,y,x,y,1.5,'5 4')+line(x,y,x,292,1.5,'5 4')+dot(x,y,7,signal)+mark(x,y-21,'('+(i===1?350:300)+', '+(i===2?200:100)+')','accent'))
}
function logScale(i){
 const h=v=>294-246*v
 return plate('线性压力轴和对数压力轴',mark(178,24,'p / Pa')+mark(434,24,'lg(p / Pa)')+
 [170,430].map((x,j)=>line(x,39,x,294,2)+seq(9,k=>{
 const y=h(j?k/8:10**(k-8))
 return line(x-8,y,x+9,y,1.5)+(j||k>=7?mark(x-18,y+5,j?k:'10'+['⁷','⁸'][k-7],'tick','end'):'')
 })+dot(x,h(j?i/8:10**(i-8)),7,signal)).join('')+
 mark(310,343,'同一压力　/　10 的 '+i+' 次方 Pa','label'))
}
function compareMelt(i){
 if(i===1)return plate('二氧化碳的温度对数压力相图',axis(72,304,565,39,'T','lg p')+
  path('M96 287Q171 197 259 172',2.5)+path('M259 172Q352 139 454 121',2.5)+
  path('M259 172C269 60 306 64 528 31',4,signal)+dot(259,172,5)+dot(454,121,5)+
  mark(171,107,'固态')+mark(371,101,'液态')+mark(382,235,'气态')+mark(250,205,'三相点','tick')+mark(495,125,'临界点','tick')+
  mark(308,342,'CO₂　/　对数压力轴示意','tick'))
 return plate('熔化线方向的比较',seq(3,j=>{
 const x=51+199*j,c=j===i?signal:ink
 return arrow(x,270,x+153,270)+arrow(x,270,x,65)+mark(x+74,36,['普通冰','CO₂','致密冰'][j],i===j?'accent':'label')+mark(x+155,292,'T','math')+mark(x-14,61,'p','math')+
 line(x+74,236,x+(j?122:30),75,3.5,'',c)+mark(x+25,203,'固')+mark(x+117,203,'液')+mark(x+68,334,j?'ΔV > 0':'ΔV < 0','math')
 }))
}
