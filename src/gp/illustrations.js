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
 const z=GP.state(S.amount,u)
 function dial(x,p,label){
 const pt=(a,r)=>[x+Math.sin(a)*r,115-Math.cos(a)*r]
 return dot(x,115,98,paper)+dot(x,115,93,paper)+seq(41,i=>line(...pt((i-20)*Math.PI/30,i%5?79:69),...pt((i-20)*Math.PI/30,88),i%5?1:2))+seq(5,i=>{const [a,b]=pt((i-2)*Math.PI/3,56);return mark(a,b+5,100*i)})+line(x,115,...pt((p/100-2)*Math.PI/3,81),4,'',signal)+dot(x,115,7,signal)+mark(x,241,label)
 }
 const h=172*z.h
 return dial(137,z.p,'总压　/　kPa')+dial(483,z.b,'分压　/　kPa')+rect(269,27,82,180,paper,2)+rect(269,207-h,82,h,'url(#hatch)')+line(310,12,310,207-h,7)+rect(270,199-h,80,8,signal)+mark(310,241,Math.round(100*z.h)+'%')
}
function detour(m,n){
 const cell=(x,y,a,b,j)=>rect(x-112,y-44,224,88,paper,2,n===j?signal:ink)+mark(x,y-6,a,n===j?'accent':'math')+mark(x,y+23,b)
 return plate('三段等温路径',cell(151,65,'标准态','理想纯 B　/　p°',0)+cell(469,65,m?'真实混合物':'真实纯气体','总压 p',3)+cell(151,279,m?'理想混合物':'理想纯气体',m?'pB = yB p':'总压 p',1)+cell(469,279,'低压极限','ε → 0⁺',2)+arrow(264,65,354,65,1.5,'6 5')+mark(310,48,'Δμ')+arrow(151,111,151,230)+mark(115,176,'01')+arrow(266,279,354,279)+mark(310,264,'02')+arrow(469,232,469,113)+mark(505,176,'03')+mark(310,176,m?'固定 T、yB':'固定 T','accent'))
}
function pressurePlot(p,n,integrate){
 const X=q=>71+q*1.16,Y=q=>280-5200/q
 const pts=locus(t=>[X(100+(p-100)*t),Y(100+(p-100)*t)])
 return plate('等温摩尔体积',axis(71,280,558,39,'p','Vₘ')+(integrate?path('M'+X(100)+' 280L'+string(pts)+'L'+X(p)+' 280Z',0,ink,'url(#hatch)'):'')+curve(locus(t=>[X(25+375*t),Y(25+375*t)],120),2.5)+line(X(100),280,X(100),Y(100),1,'5 4')+mark(X(100),306,'p°')+line(X(p),280,X(p),Y(p),2,'',signal)+dot(X(p),Y(p),6,signal)+mark(376,58,'p = '+p+' kPa','accent')+mark(376,93,'Vₘ = '+(GP.rt/p).toFixed(2)+' L/mol')+mark(310,344,integrate?'有向面积　/　'+GP.mu(p).toFixed(1)+' J/mol':'等温线　/　pVₘ = RT','math'))
}
function mixture(p,y,n,compare=false){
 const bars=(h,a,b,label)=>mark(57,h+7,label,'math')+rect(105,h-20,a,40,'url(#hatch)',1.5)+rect(105,h-20,b,40,signal,1)+mark(114+a,h+6,String(a),'','start')+mark(105+b,h+48,b.toFixed(1),'accent')
 return plate('总压与分压',mark(310,33,'橙色　/　B 的分压　　　外框　/　总压　kPa')+bars(101,compare?100:p,compare?100:p,'Ⅰ')+bars(213,p,p*y,'Ⅱ')+line(105+(compare?100:p),158,105+(compare?100:p),189,1,'4 3')+mark(310,327,'yB = '+y.toFixed(2)+'　　 pB = '+(p*y).toFixed(1)+' kPa','math'))
}
function areaFig(d,eps,n){
 const Y=173-850*d
 return plate('偏差积分',arrow(88,173,554,173)+arrow(88,296,88,36)+mark(52,44,'ΔV','math')+mark(553,201,'p','math')+rect(88+eps*150,Math.min(173,Y),416-eps*150,Math.abs(Y-173),'url(#hatch)',0)+line(88,Y,504,Y,3,'',signal)+line(504,Y,504,173,1,'5 4')+mark(504,310,'400 kPa')+mark(312,44,'体积差　/　'+d.toFixed(2)+' L/mol','accent')+mark(312,345,eps?'下限 ε = '+eps.toFixed(2)+' kPa　 /　 横轴近零段放大':'有向面积　/　'+GP.area(400,d).toFixed(1)+' J/mol')+(eps?line(88+eps*150,173,88+eps*150,Y,2)+mark(88+eps*150,202,'ε'):''))
}
