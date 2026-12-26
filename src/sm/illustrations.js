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
 const z=SM.state(S.amount,u)
 const vals=[z.nh3,z.hi,z.h2,z.i2]
 return rect(34,44,178,160,'none',3)+rect(28,28,190,16,'url(#hatch)',2)+
 rect(36,180,174,22,'url(#hatch)',1)+mark(123,239,'NH₄I (s)')+
 seq(4,j=>seq(Math.round(vals[j]*.34),k=>dot(48+30*(k%6),56+30*j+5*Math.floor(k/6),3,[signal,paper,ink,soft][j],1)))+
 mark(278,27,'p / kPa','tick')+seq(4,j=>{
 const y=57+51*j
 return mark(278,y+7,['NH₃','HI','H₂','I₂'][j],'math')+rect(325,y-9,176,18,'none',1,rule)+rect(325,y-9,vals[j]*3,18,j===1?signal:ink,0)+mark(595,y+7,fm(vals[j],3),'label','end')
 })
}
function pressureBars(z){
 const v=[z.nh3,z.hi,z.h2,z.i2]
 return plate('四种气体的分压',mark(310,37,'分压　/　kPa')+seq(4,j=>{
  const y=99+j*57
  return mark(68,y+8,['NH₃','HI','H₂','I₂'][j],'math')+rect(111,y-14,375,28,'none',1,rule)+rect(111,y-14,6.25*v[j],28,j===1?signal:ink,0)+mark(541,y+8,fm(v[j],3),j===1?'accent':'label')
 })+seq(7,i=>mark(111+62.5*i,327,i*10,'tick')))
}
function checksPlot(y){
 const {x}=SM.solve(),X=v=>86+19*v,Y=v=>288-80*v
 const ratio=(v,i)=>{const z=SM.trial(x,v);return i?z.q2/.13694:z.q1/.22086}
 return plate('同一试算值下两个反应商与平衡常数之比',mark(204,31,'J₁ / K₁°','math')+mark(410,31,'J₂ / K₂°','accent')+
 seq(6,i=>mark(X(i*5),317,i*5,'tick')+line(X(i*5),48,X(i*5),288,1,'4 5',rule))+
 seq(4,j=>mark(61,Y(j)+6,j,'tick')+line(86,Y(j),561,Y(j),j===1?2:1,'4 5',j===1?soft:rule))+
 arrow(86,288,86,37)+arrow(86,288,585,288)+mark(310,349,'y / kPa')+
 line(X(y),44,X(y),288,1.6,'3 4')+
 seq(2,i=>curve(locus(t=>[X(25*t),Y(ratio(25*t,i))]),3,i?signal:ink)+dot(X(y),Y(ratio(y,i)),i?5:7,i?signal:ink)))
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
function constantPlot(k){return chart('调整第二常数的对照试算','K₂°','总压　/　kPa',0,.5,90,136,t=>SM.solve(.22086,t).p,[[k,SM.solve(.22086,k).p]],SM.solve(.22086,0).p,1,1)}
function ledger(t,n){
 const rows=[['CH₄',1,-.4,0],['H₂O',2,-.4,-t],['CO',0,.4,-t],['CO₂',0,0,t],['H₂',0,1.2,t]]
 const values=rows.map(([,v,a,b])=>v+a+b)
 const [m,w,c,d,h]=values
 return plate('按反应进度合并物料，核对元素守恒',
 ['气体','初始','①变化','②变化','合计'].map((l,j)=>mark(62+121*j,36,l)).join('')+
 rows.map(([name,v,a,b],j)=>line(15,55+j*46,605,55+j*46,1,'',rule)+
 [name,fm(v),a?fmt(a,2):'0',b?fmt(b,2):'0',fm(values[j])].map((l,k)=>mark(62+121*k,86+j*46,l,k===4&&(j===0||j===1?1:j===2?2:3)===n?'accent':'label')).join('')).join('')+
 line(15,285,605,285,2)+mark(310,329,'元素总量 / mol　C '+fm(m+c+d)+'　H '+fm(4*m+2*w+2*h)+'　O '+fm(w+c+2*d)))
}
