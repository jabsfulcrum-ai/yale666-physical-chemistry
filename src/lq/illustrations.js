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
 const z=LQ.state(S.amount,u),h=z.v*1.45
 return rect(42,31,172,193,'url(#hatch)',2)+rect(52,31,152,183,paper,2)+rect(106,2,44,199-h,paper,2)+rect(52,201-h,152,13,ink,1)+
 seq(48,j=>dot(66+24*(j%6),214-(.5+Math.floor(j/6))*h/8,5,(j*13%48)<48*z.x?signal:ink,1))+
 seq(21,j=>line(214,214-j*8,224+(j%5===0?10:0),214-j*8))+mark(130,252,fm(z.v,1)+' cm³')+
 [z.p/100,z.x,1-z.x].map((f,j)=>{
 const y=52+j*76
 return mark(268,y,['p / MPa','x(C)','x(B)'][j],'math','start')+rect(267,y+13,299,12,'none',1,rule)+rect(267,y+13,299*f,12,j===1?signal:ink,0)+mark(565,y,[fm(z.p,1),fm(z.x,4),fm(1-z.x,4)][j],'label','end')
 }).join('')
}
function cells(mode=0){
 return plate('组分的参照状态',seq(3,j=>{
 const x=109+201*j,c=mode===j?signal:ink
 return mark(x,40,['纯液体','混合物','稀溶液'][j],mode===j?'accent':'label')+
 rect(x-75,106,150,155,'url(#hatch)',0)+line(x-75,106,x+75,106,2,'',c)+
 path('M'+(x-75)+' 66v195h150V66',3,c)+
 seq(30,l=>dot(x-60+30*(l%5),121+30*Math.floor(l/5),7,j===1?l%2?ink:signal:j===2&&l===17?signal:ink,0))+
 mark(x,306,['x = 1','a = f x','a = γ b/b°'][j],'math')
 })+mark(310,348,'黑色为主体组分，橙色为另一组分','tick'))
}
function volumes(i){
 return plate('压力积分中的体积',mark(310,40,'标准态参照　/　摩尔体积')+
 ['混合物组分','溶剂 A','溶质 B'].map((s,j)=>{
 const y=106+86*j
 return line(22,y-43,598,y-43,1,'',rule)+mark(111,y,s,i===j?'accent':'label')+arrow(197,y-6,251,y-6)+mark(368,y,['纯液体 B','纯液体 A','无限稀释'][j])+mark(539,y,['V*ₘ,B','V*ₘ,A','Vᴮ∞'][j],'math')
 }).join('')+line(22,322,598,322,2))
}
function pressurePlot(p,chosen=0){
 const X=v=>74+(v-.1)*480/99.9,Y=v=>291-500*(v-.3)
 return plate('三种反应体积下 C 的平衡摩尔分数',mark(58,32,'x(C)')+mark(313,350,'p / MPa')+
 seq(5,j=>mark(60,Y(.3+j/10)+6,fm(.3+j/10,1),'tick','end')+line(74,Y(.3+j/10),554,Y(.3+j/10),1,'4 5',rule))+
 [.1,25,50,75,100].map(v=>mark(X(v),318,v,'tick')).join('')+
 arrow(74,291,74,45)+arrow(74,291,572,291)+line(X(p),48,X(p),291,1.6,'4 4')+
 [-20,0,20].map((dv,j)=>{
 const c=j===chosen?signal:ink
 return mark(202+j*155,32,'ΔV = '+fm(dv,0),j===chosen?'accent':'label')+
 curve(locus(t=>{const v=.1+99.9*t;return [X(v),Y(LQ.solve(v,dv).x)]}),j===chosen?4:2,c,j===1?'5 4':'')+dot(X(p),Y(LQ.solve(p,dv).x),6,c)
 }).join(''))
}
function bars(values,labels,active,title){
 const scale=360/Math.max(1,...values)
 return plate(title,mark(310,39,title)+values.map((v,j)=>{
 const y=109+89*j
 return mark(76,y,labels[j],'math')+rect(131,y-21,360,26,'none',1,rule)+rect(131,y-21,scale*v,26,j===active?signal:ink,0)+mark(550,y,fm(v,4),j===active?'accent':'label')
 }).join(''))
}
