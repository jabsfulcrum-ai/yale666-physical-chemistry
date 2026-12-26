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
 const {a,b,p}=RH.state(S.amount,u)
 return seq(3,i=>{
 const x=108+202*i,y=119,v=[a,b,p][i],m=[88,0,88][i],h=[1,5,6][i],q=((v-m)/h-2)*Math.PI/3
 return dot(x,y,95,paper,2)+dot(x,y,89,paper,1)+seq(41,j=>{
 const t=(j-20)*Math.PI/30,l=Math.sin(t),c=Math.cos(t),r=j%10?77:68
 return line(x+r*l,y-r*c,x+83*l,y-83*c,j%10?1:3)+(j%10?'':mark(x+53*l,y-53*c+6,m+j*h/10))
 })+line(x,y,x+69*Math.sin(q),y-69*Math.cos(q),4,'',signal)+dot(x,y,7)+mark(x,y+64,['A','B','总压'][i])+mark(x,246,v.toFixed(2)+' kPa','accent')
 })
}
function diagram(x,i){
 const X=t=>60+505*t,Y=p=>303-p*1.94,k=[60,90][i],h=k*Math.exp(.45),v=RH.curve(x)[i],f=t=>i?t:1-t
 return plate('两端切线与分压',axis(60,303,584,22,'xB','p')+seq(2,j=>curve(locus(t=>[X(t),Y(RH.curve(t)[j])]),j===i?4:2,j===i?signal:ink))+
 curve([[60,Y(f(0)*k)],[565,Y(f(1)*k)]],2,ink,'9 6')+curve([[60,Y(f(0)*h)],[565,Y(f(1)*h)]],2,ink,'2 6')+
 line(X(x),303,X(x),Y(v),2,'5 5',signal)+dot(X(x),Y(v),6,signal)+mark(68,333,'A')+mark(551,333,'B')+
 mark(278,30,'xB = '+x.toFixed(2)+'　 p'+(i?'B':'A')+' = '+v.toFixed(2),'accent')+mark(278,61,'长虚线　拉乌尔　 /　点线　亨利'))
}
function gasTable(i,s){
 return plate('25 ℃ 亨利系数',mark(107,28,'气体')+mark(294,28,'水 / GPa')+mark(477,28,'苯 / GPa')+seq(9,j=>{
 const y=65+34*j
 return line(41,y-24,575,y-24,j===i?2:1,'',j===i?signal:rule)+mark(107,y,RH.gases[j],j===i?'accent':'math')+seq(2,b=>mark(294+b*183,y,RH.table[b][j]??'—',i===j&&b===s?'accent':'math'))
 }))
}
function neighbours(solute,n,j){
 const pure=solute&&j===1
 return plate('近邻示意',mark(310,32,pure?'纯 B　/　假定存在液态':'液面与气相　/　橙色代表 B')+line(55,140,568,140,2,'7 6')+seq(44,t=>{
 const x=83+45.5*(t%11),y=167+43*Math.floor(t/11),b=pure||(solute?t===5:j&&t===8)
 return dot(x,y,16,b?signal:paper,1.8)+mark(x,y+6,b?'B':'A')
 })+arrow(310,145,310,124-16*n,2)+dot(310,108-16*n,10,solute?signal:paper)+arrow(401,59,401,130,2)+mark(310,341,'微观示意　/　粒子数不代表实际比例'))
}
function portions(a,b,n){
 const X=t=>65+t*4.4
 return plate('分压加和',seq(3,i=>{
 const v=[a,b,a+b][i],y=65+i*101
 return mark(62,y-11,['溶剂 A','溶质 B','总压'][i],'label','start')+mark(554,y-11,v.toFixed(3)+' kPa','math','end')+line(65,y+16,555,y+16,14,'',rule)+line(65,y+16,X(v),y+16,14,'',i===1?signal:ink)+(i===2?line(X(a),y+16,X(v),y+16,14,'',signal):'')
 })+seq(3,i=>line(X(91.3),65+i*101,X(91.3),99+i*101,2,'6 5',signal))+mark(310,342,'虚线　/　纯水 91.3 kPa'))
}
