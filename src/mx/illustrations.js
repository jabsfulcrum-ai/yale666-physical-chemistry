// Dimensioned drawings use a common 620 × 360 plate. Orange indicates the quantity being followed.
const ink='currentColor',signal='var(--signal)',paper='var(--paper)',rule='var(--line)',soft='var(--soft)'
const plate=(title,g,h=360)=>svg(620,h,g,`class="en-fig" role="img" aria-label="${title}"`)
const mark=(x,y,t,kind='',anchor='middle')=>txt(x,y,String(t).replace(/([)])[ᵥₜₛₚ]/g,m=>')<tspan dy="5" font-size="70%">'+({'ᵥ':'V','ₜ':'T','ₛ':'S','ₚ':'p'})[m[1]]+'</tspan>'),'en-'+(kind||'label'),anchor)
const focus=(x,y,t,c=signal)=>dot(x,y,16,c,0)+txt(x,y+6,t,'en-id')
const axis=(x,y,x2,y2,labX,labY)=>arrow(x,y,x2,y,1.7)+arrow(x,y,x,y2,1.7)+mark(x2,y+28,labX,'math')+mark(x-16,y2+7,labY,'math','end')
const locus=(fn,n=48)=>Array.from({length:n+1},(_,i)=>fn(i/n))
const string=pts=>pts.map(([x,y])=>x.toFixed(2)+' '+y.toFixed(2)).join('L')
const curve=(pts,w=2,c=ink,d='')=>path('M'+string(pts),w,c,'none',d)
const fillArea=(pts,fill='url(#hatch)')=>path('M'+string(pts)+'Z',0,ink,fill)
function tip(a,b,col=signal,r=7){
 const h=Math.atan2(b[1]-a[1],b[0]-a[0])
 return `<path d="M -${r} -${r*.64} L ${r} 0 -${r} ${r*.64} Z" transform="translate(${b.join(' ')}) rotate(${180*h/Math.PI})" fill="${col}"/>`
}
function chart(title,xlab,ylab,ratio,f,caption,other=null){
 const plot=(fn,c)=>curve(locus(u=>[85+445*u,291-218*fn(u)]),3,c)
 return plate(title,axis(85,291,570,41,xlab,ylab)+seq(6,j=>line(85+j*89,291,85+j*89,49,1,'3 5',rule))+
 (other?plot(other,ink):'')+plot(f,signal)+line(85+445*ratio,291,85+445*ratio,291-218*f(ratio),1.8,'5 5',signal)+target(85+445*ratio,291-218*f(ratio))+mark(309,32,title)+mark(306,338,caption,'accent'))
}

function bars(label,data,unit,n){
 const max=Math.max(...data.map(x=>Math.abs(x[1])),.001)
 return plate(label,mark(310,33,label)+line(310,54,310,287,1.8)+seq(11,i=>line(310+44*(i-5),54,310+44*(i-5),287,1,'3 5',rule))+data.map(([name,val],i)=>{
 const y=76+i*79,w=220*val/max
 return mark(70,y,name,'','start')+(n>=i?rect(310+Math.min(0,w),y+10,Math.abs(w),23,i===2?signal:'url(#hatch)',1)+mark(550,y,fmt(val,2),'math','end'):'')
 }).join('')+mark(310,333,'−　　/　　'+unit+'　　/　　＋','accent'))
}

function rotors(u){
 const {p,a,t}=MX.cell(S.amount,u),y=214-161*u
 return rect(39,235,542,13,'url(#hatch)')+rect(41,16,540,8)+line(60,24,60,235,4)+line(560,24,560,235,4)+dot(188,130,95,'none',3)+seq(51,i=>{
 const b=Math.PI*(1.23-1.46*i/50),r=i%5?80:72
 return line(188+r*Math.cos(b),130-r*Math.sin(b),188+87*Math.cos(b),130-87*Math.sin(b),i%5?1:3)
 })+line(188,130,188+78*Math.cos(a),130-78*Math.sin(a),4,'',signal)+dot(188,130)+mark(188,187,p.toFixed(2)+' kPa','math')+
 path('M283 130 H305 V44 H395 V74',4)+rect(350,75,90,157,'url(#hatch)',2)+rect(343,61,104,14,paper,2)+seq(9,i=>line(345,90+i*15,445,90+i*15,3))+rect(340,128,110,40,paper,2)+mark(395,157,'10 L','math')+
 line(505,53,505,214,4)+seq(21,i=>line(509,214-i*8.05,i%5?521:535,214-i*8.05))+line(477,y,538,y,5,'',signal)+mark(503,46,t.toFixed(0)+' K','accent')
}
const pots=[
 ['U','S','V','T','−p','(∂T/∂V)ₛ','−(∂p/∂S)ᵥ'],
 ['H','S','p','T','V','(∂T/∂p)ₛ','(∂V/∂S)ₚ'],
 ['A','T','V','−S','−p','(∂S/∂V)ₜ','(∂p/∂T)ᵥ'],
 ['G','T','p','−S','V','(∂S/∂p)ₜ','−(∂V/∂T)ₚ']]
const diffs=['dU = T dS − p dV','dH = T dS + V dp','dA = −S dT − p dV','dG = −S dT + V dp']
const field=(x,y,w,t,hot=false)=>rect(x-w/2,y-28,w,56,hot?'url(#hatch)':paper,hot?3:1.5,hot?signal:ink)+mark(x,y+8,t,'math')
function cross(i,n){
 const [f,x,y,a,b,l,r]=pots[i]
 return plate('混合偏导',field(310,40,218,f+' ( '+x+' , '+y+' )')+
 [151,469].map((v,j)=>arrow(310,68,v,139)+mark(v,102,'∂ / ∂'+(j?y:x),'accent')+field(v,170,160,n>0?(j?b:a):'?',n===1)+arrow(v,200,v,263)+mark(v+(j?62:-62),238,'∂ / ∂'+(j?x:y),'accent')+field(v,295,268,n>=2?((n===2&&i>=2?(j===0||i===2?'−':''):'')+(n===2&&i>=2&&j?r.replace('−',''):[l,r][j])):'?',n>=2)).join('')+
 mark(310,303,n===3?'=':'','math')+mark(310,352,i>=2&&n===3?'两边同时变号后比较':'交换求导次序','accent'))
}
function square(i,n){
 const pts=[[154,86],[466,86],[154,274],[466,274]]
 return plate('自然变量变换',arrow(224,86,394,86)+arrow(224,274,394,274)+arrow(154,121,154,238)+arrow(466,121,466,238)+
 mark(310,66,'+ pV','math')+mark(310,254,'+ pV','math')+mark(99,187,'− TS','math')+mark(521,187,'− TS','math')+
 pts.map(([x,y],j)=>field(x,y,138,pots[j][0]+'('+pots[j][1]+','+pots[j][2]+')',i===j)).join('')+mark(310,345,n===3?diffs[i]:'从定义到全微分','accent'))
}
function routeFig(n){
 return plate('低压参考路径',field(151,83,234,'真实气体　p',n===0)+field(469,83,234,'理想气体　p',n===3)+field(151,271,234,'真实气体　ε',n===1)+field(469,271,234,'理想气体　ε',n===2)+
 arrow(273,83,346,83,2,'4 5')+mark(310,56,'ΔS','math')+arrow(151,114,151,240)+arrow(274,271,345,271)+arrow(469,239,469,114)+mark(93,184,'ΔS₁','math')+mark(310,246,'ΔS₂','math')+mark(526,184,'ΔS₃','math')+mark(310,340,'NH₃　 /　 298.15 K　 /　 ε → 0⁺','accent'))
}
function heatgraph(b,n){
 const h=b-1
 return chart('恒压　 /　 体积曲率示意','T','Vₘ',.55,u=>.1+.7*u+h*.42*(u-.5)**2,n===3?['曲率为负','线性','曲率为正'][b]:'在相同压力下比较斜率',u=>.1+.7*u)
}
function pathDiagram(n){
 const a=[89,264],b=[536,76],s=curve(locus(u=>[89+447*u,264-188*u+57*Math.sin(Math.PI*u)]),3,signal)
 return plate('可逆替代路径',axis(66,300,573,31,'V','p')+curve([a,[89,76],b],2,ink,'6 7')+(n>0?s:'')+target(...a)+target(...b)+mark(124,268,'1','math')+mark(537,51,'2','math')+mark(310,54,'实际过程只标端态','accent')+mark(310,342,n?'橙线　/　假想可逆路径':'虚线不代表实际中间态','accent'))
}
function comp(p,fluid){
 const fn=u=>fluid?.43:50/(50+450*u),ratio=(p-50)/450
 const pts=locus(u=>{const a=1/9+u*(ratio-1/9);return [85+445*a,291-218*fn(a)]})
 return plate('等温变压',axis(85,291,570,41,'p','V')+fillArea([[pts[0][0],291],...pts,[pts.at(-1)[0],291]])+curve(locus(u=>[85+445*u,291-218*fn(u)]),3,signal)+target(...pts.at(-1))+mark(310,31,fluid?'近似不可压缩　 /　 纵轴另标度':'理想气体　 /　 等温线')+mark(310,336,'100 → '+p+' kPa　 /　 有向面积','accent'))
}
function cycleFig(n){
 const pts=[[310,66],[110,263],[510,263]]
 return plate('循环关系',arrow(247,88,116,225)+arrow(182,263,437,263)+arrow(504,225,373,88)+pts.map(([x,y],i)=>field(x,y,130,['z','x','y'][i],i===n)).join('')+mark(310,193,n===3?'−1':'dz = 0','math')+mark(310,339,'每次固定剩余的变量','accent'))
}
