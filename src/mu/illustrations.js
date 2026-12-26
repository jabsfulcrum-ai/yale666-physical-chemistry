// Dimensioned drawings use a common 620 × 360 plate. Orange indicates the quantity being followed.
const ink='currentColor',signal='var(--signal)',paper='var(--paper)',rule='var(--line)',soft='var(--soft)'
const plate=(title,g,h=360)=>svg(620,h,g,`class="en-fig" role="img" aria-label="${title}"`)
const mark=(x,y,t,kind='',anchor='middle')=>txt(x,y,String(t).replace(/([)])[ᵥₜₛₚ]/g,m=>')<tspan dy="5" font-size="70%">'+({'ᵥ':'V','ₜ':'T','ₛ':'S','ₚ':'p'})[m[1]]+'</tspan>'),'en-'+(kind||'label'),anchor)
const focus=(x,y,t,c=signal)=>dot(x,y,16,c,0)+txt(x,y+6,t,'en-id')
const axis=(x,y,x2,y2,labX,labY)=>arrow(x,y,x2,y,1.7)+arrow(x,y,x,y2,1.7)+mark(x2,y+28,labX,'math')+mark(x-16,y2+7,labY,'math','end')
const locus=(fn,n=48)=>Array.from({length:n+1},(_,i)=>fn(i/n))
const string=pts=>pts.map(([x,y])=>x.toFixed(2)+' '+y.toFixed(2)).join('L')
const curve=(pts,w=2,c=ink,d='')=>path('M'+string(pts),w,c,'none',d)
function dial(x,v,label){
 const pt=(a,r)=>[x+Math.sin(a)*r,115-Math.cos(a)*r]
 return dot(x,115,98,paper)+dot(x,115,93,paper)+seq(41,i=>line(...pt((i-20)*Math.PI/30,i%5?79:69),...pt((i-20)*Math.PI/30,88),i%5?1:2))+seq(5,i=>{const [a,b]=pt((i-2)*Math.PI/3,54);return mark(a,b+5,i-2)})+line(x,115,...pt(v*Math.PI/3,81),4,'',signal)+dot(x,115,7,signal)+mark(x,241,label)
}
function rotors(u){
 const z=MU.state(S.amount,u)
 return dial(137,0,'α　/　晶体')+dial(483,z.v,'β　/　溶液')+line(254,115,366,115,2)+seq(21,i=>line(260+i*5,115,260+i*5,i%5?122:129))+dot(310+50*z.q,115,6,signal)+mark(310,92,'ξ / mol')
}
function ladder(items,n){
 return plate('推导路径',seq(4,i=>{
 const y=48+i*86
 return (i?arrow(89,y-58,89,y-24):'')+dot(89,y,21,i===n?signal:paper)+mark(89,y+6,'0'+(i+1))+line(129,y+27,558,y+27,i===n?3:1,'',i===n?signal:rule)+mark(140,y+7,items[i],i===n?'accent':'math','start')
 }))
}
function transfer(v,n,labels=['α','β']){
 const y=160-v*47
 return plate('两相化学势比较',mark(310,31,'相对化学势　 /　 kJ/mol')+arrow(66,288,66,54)+line(66,160,566,160,1,'6 6')+
 seq(5,i=>mark(41,166+(i-2)*47,2-i))+line(108,160,237,160,4)+line(386,y,515,y,4,'',signal)+
 (n>1?(v===0?mark(310,167,'=','math'):v<0?arrow(243,160,380,y,3):arrow(380,y,243,160,3)):'')+mark(172,305,labels[0])+mark(450,305,labels[1])+mark(310,345,'Δμ = '+v.toFixed(2),'accent'))
}
function well(i,u,n){
 const {a,q}=MU.state(i,u),X=t=>90+420*t,Y=t=>72+195*(1-(1-t)**2)
 return plate('吉布斯函数下降',axis(71,292,553,47,'进程','ΔG')+curve(locus(t=>[X(t),i===1?72:Y(t)]),3)+dot(X(u),i===1?72:Y(u),8,signal)+mark(326,43,i===1?'已平衡　 /　 无净转移':'沿自发方向　 /　 到达极小值')+mark(310,338,'ξ = '+q.toFixed(2)+' mol　 /　 Δμ = '+(a+2*q).toFixed(2)+' kJ/mol','accent'))
}
function slope(h,n){
 const X=x=>86+x*203,Y=x=>286-MU.G(x)*37
 return plate('局部斜率',axis(72,292,545,40,'nB','G')+curve(locus(t=>[X(2*t),Y(2*t)]),3)+
 (n?line(X(.5),Y(1)+.5*(3+h)*37,X(2),Y(1)-(3+h)*37,2,'',signal):'')+
 (n>1?line(X(.5),Y(1)+55.5,X(2),Y(1)-111,2,'6 5'):'')+dot(X(1),Y(1),6,signal)+dot(X(1+h),Y(1+h),5,signal)+mark(310,339,'示例　/　nB = 1 mol　　割线斜率 '+(3+h).toFixed(3)+' J/mol','accent'))
}
function phaseMap(b,n){
 return plate('两相的组成贡献',seq(2,i=>{
 const x=59+i*269
 return rect(x,40,233,228,paper,2,i===b?signal:ink)+mark(x+116,77,i?'β 相':'α 相',i===b?'accent':'math')+line(x,96,x+233,96)+seq(2,k=>seq(6,l=>dot(x+40+30*l,140+k*72,8,(l+i+k)%3===0?signal:paper))+mark(x+116,171+k*72,k?'组分 C':'组分 B'))+arrow(x+116,269,x+116,307)+mark(x+116,335,i?'Φ(β)':'Φ(α)',n===3||i===b?'accent':'math')
 })+mark(310,335,'+','math'))
}
function waterMap(b,n){
 return plate('纯水两相示意',rect(129,60,362,224,paper,2)+rect(130,284-(b?88:35+44*n),360,b?88:35+44*n,'url(#hatch)',1)+seq(24,i=>i<(b?16:24-8*n)?dot(159+i%8*43,92+Math.floor(i/8)*38,6,signal):'')+mark(310,36,b?'共存条件':'恒温恒压　/　凝结')+mark(310,331,'示意　/　不按体积比例'))
}
function stoich(b,n){
 const side=(x,label)=>dot(x,162,35,paper,2)+mark(x,169,label,'math')
 return plate('反应计量',mark(310,50,'按化学计量数加权')+side(b?80:149,'B')+(b?mark(143,168,'+')+side(203,'B'):'')+arrow(269,148,397,148)+arrow(397,178,269,178)+side(476,'C')+mark(147,257,b?'−2 dξ':'−dξ','accent')+mark(476,257,'+dξ','accent')+mark(310,325,n===3?(b?'μC = 2μB':'μC = μB'):'正向反应　/　dξ > 0'))
}
