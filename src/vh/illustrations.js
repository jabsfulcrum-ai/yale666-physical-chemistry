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
function rotors(u){
 const z=VH.state(S.amount,u),Y=p=>217-42*(Math.log10(p)+1)
 return rect(30,52,338,154,'none',3)+rect(48,73,302,112,'none',1)+
 seq(14,i=>rect(55+21*i,80,11,98,signal,0).replace('<rect','<rect opacity="'+(.1+.8*u)+'"'))+
 rect(70,114,258,45,paper,3)+mark(199,142,'CaCO₃　⇌　CaO + CO₂','math')+
 line(47,38,349,38,2)+seq(31,i=>line(47+i*10,38,47+i*10,i%5?32:25))+
 dot(47+300*u,38,6,signal)+mark(199,243,fm(z.T,1)+' K','number')+
 mark(510,22,'p　/　kPa','math')+line(520,39,520,217,2)+seq(5,i=>line(511,Y(10**(i-1)),530,Y(10**(i-1)))+mark(539,Y(10**(i-1))+5,10**(i-1),'tick','start'))+
 line(393,Y(z.ext),517,Y(z.ext),2,'4 4')+line(393,Y(z.p),517,Y(z.p),4,'',signal)+dot(513,Y(z.p),5,signal)+mark(418,245,'外压')+mark(529,245,'平衡压','accent')
}
function chart(name,xlab,ylab,x0,x1,y0,y1,f,marks=[],datum=null,xi=0,yi=1){
 const X=x=>87+451*(x-x0)/(x1-x0),Y=y=>285-221*(y-y0)/(y1-y0)
 return plate(name,mark(310,32,ylab,'math')+seq(6,i=>{
  const x=x0+(x1-x0)*i/5
  return line(X(x),54,X(x),285,1,'4 5',rule)+mark(X(x),309,fm(x,xi),'tick')
 })+seq(5,i=>{
  const y=y0+(y1-y0)*i/4
  return line(87,Y(y),538,Y(y),1,'4 5',rule)+mark(75,Y(y)+6,fm(y,yi),'tick','end')
 })+arrow(87,285,87,45)+arrow(87,285,563,285)+mark(310,350,xlab)+
 (datum==null?'':line(87,Y(datum),538,Y(datum),1.7,'6 6'))+
 curve(locus(t=>{const x=x0+(x1-x0)*t;return [X(x),Y(f(x))]}),3,signal)+
 marks.map(([x,y])=>dot(X(x),Y(y),6,ink)).join(''))
}
function limePlot(p){return chart('平衡分压与外压的交点','T / K　　交点 '+fm(VH.cross(p),1)+' K','lg (p / kPa)　　虚线为外压',900,1200,-.2,3,t=>Math.log10(100*VH.lime(t)),[[VH.cross(p),Math.log10(p)]],Math.log10(p))}
function compare(h,T=350){
 const f=t=>Math.log(VH.ratio(300,t,h))
 return chart('温度对平衡常数的影响','T / K','ln [K°(T) / K°(300 K)]',300,600,-4.2,4.2,f,[[T,f(T)]],0)
}
function zincPlot(i,T){
 const keys=['h','s','g'],f=t=>VH.zinc(t)[keys[i]]/(i===1?1:1000)
 return chart('热容修正','T / K',['ΔᵣH° / (kJ/mol)','ΔᵣS° / [J/(mol·K)]','ΔᵣG° / (kJ/mol)'][i],295,1000,[155,45,100][i],[165,61,150][i],f,[[T,f(T)]])
}
