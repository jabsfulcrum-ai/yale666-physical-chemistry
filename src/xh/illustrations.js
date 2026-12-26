// Dimensioned drawings use a common 620 × 360 plate. Orange indicates the quantity being followed.
const ink='currentColor',signal='var(--signal)',paper='var(--paper)',rule='var(--line)',soft='var(--soft)'
const plate=(title,g,h=360)=>svg(620,h,g,`class="en-fig" role="img" aria-label="${title}"`)
const mark=(x,y,t,kind='',anchor='middle')=>txt(x,y,String(t).replace(/([)])[ᵥₜₛₚ]/g,m=>')<tspan dy="5" font-size="70%">'+({'ᵥ':'V','ₜ':'T','ₛ':'S','ₚ':'p'})[m[1]]+'</tspan>'),'en-'+(kind||'label'),anchor)
const focus=(x,y,t,c=signal)=>dot(x,y,16,c,0)+txt(x,y+6,t,'en-id')
const axis=(x,y,x2,y2,labX,labY)=>arrow(x,y,x2,y,1.7)+arrow(x,y,x,y2,1.7)+mark(588,y+25,labX,'math')+mark(73,34,labY,'math','end')
const locus=(fn,n=48)=>Array.from({length:n+1},(_,i)=>fn(i/n))
const string=pts=>pts.map(([x,y])=>x.toFixed(2)+' '+y.toFixed(2)).join('L')
const curve=(pts,w=2,c=ink,d='')=>path('M'+string(pts),w,c,'none',d)
function ladder(items,n){
 return plate('推导路径',seq(4,i=>{
 const y=48+i*86
 return (i?arrow(89,y-58,89,y-24):'')+dot(89,y,21,i===n?signal:paper)+mark(89,y+6,'0'+(i+1))+line(129,y+27,558,y+27,i===n?3:1,'',i===n?signal:rule)+mark(140,y+7,items[i],i===n?'accent':'math','start')
 }))
}
function columns(title,names,values,idx,d=2){
 const max=Math.max(...values,1e-9),w=229/values.length
 return plate(title,mark(310,40,title)+values.map((v,j)=>{
 const y=w*(.5+j)+82
 return mark(80,y,names[j],'math')+rect(142,y-21,322,26,'none',1,rule)+rect(142,y-21,322*v/max,26,j===idx?signal:ink,0)+mark(538,y,fm(v,d),j===idx?'accent':'math')
 }).join(''))
}
const pct=v=>fm(100*v,2)+'%'
function labPlate(u){return plate('磁序测量仪',rotors(u),263)}
function measure(z){return [['温度 / K',fm(z.t)],['转变温度 / K',z.tc],['相对磁化 M',fm(z.h,3)]]}
function rotors(u){
 const z=model.state(S.amount,u),M=t=>Math.sqrt(Math.max(0,(z.tc-t)/(z.tc-200))),X=t=>274+1.49*(t-200),Y=m=>211-160*m
 const m=Math.round(40*(1+z.h))
 return seq(80,j=>{
 const x=32+23*(j%8),y=39+20*Math.floor(j/8),up=(j*37)%80<m
 return dot(x,y,6,up?signal:ink,0)
 })+mark(112,252,'取向示意')+arrow(274,211,592,211)+arrow(274,211,274,23)+mark(243,42,'M','math')+mark(553,249,'T / K')+mark(274,244,'200','tick')+
 line(X(z.tc),Y(0),X(z.tc),Y(1),1.4,'5 4',soft)+mark(X(z.tc),242,z.tc,'accent')+
 curve(locus(t=>[X(200+t*(z.tc-200)),Y(M(200+t*(z.tc-200)))],80),3)+line(X(z.tc),211,X(400),211,3,'',signal)+target(X(z.t),Y(z.h))
}
function instances(i){
 const title=['铁镍合金　/　磁序','零外场金属　/　电阻','铜锌合金　/　有序度'][i]
 const y=x=>288-(i===1?x<.5?0:101+91*(x-.5):164*Math.sqrt(Math.max(0,1-2*x)))
 return plate(title,mark(310,31,title)+arrow(92,288,570,288)+arrow(92,288,92,62)+mark(552,320,'T','math')+
 line(310,66,310,288,2,'5 6',soft)+mark(310,322,'转变温度')+
 curve(locus(u=>[94+432*u,y(u)],120),3,signal)+mark(178,88,['铁磁','超导','有序'][i])+mark(444,88,['顺磁','正常','无序'][i])+mark(310,352,'趋势示意　/　非实测数据','tick'))
}
function slopes(kind,f,v=0){
 const isS=kind===1
 const X=q=>309+211*q,Y=(q,h)=>180+98*h*(isS?Math.max(0,q)**2:Math.max(0,q))
 const box=(k,x,label)=>{
  const y=191
  return mark(x,42,label)+line(x-115,y,x+115,y,1,'4 4',soft)+line(x,y-105,x,y+113,1,'4 4',soft)+
   curve(locus(q=>{let j=q*2-1;return [x+j*110,y+88*(k?Math.max(j,0)**2:Math.max(j,0))]}),3)+
   target(x+110*v,y+88*(k?Math.max(v,0)**2:Math.max(v,0)))+mark(x,335,'T →','math')
 }
 if(kind===2)return plate('化学势相对光滑背景',box(0,159,'一级　/　折角')+box(1,465,'二级　/　相切'))
 const pressure=kind===3
 return plate('化学势局部变化',mark(310,34,pressure?'扣除共同切线　/　压力方向':'扣除光滑背景　/　温度方向')+
 line(X(0),69,X(0),291,1.5,'5 4',soft)+arrow(74,180,565,180)+mark(573,207,pressure?'p':'T','math')+
 mark(309,330,'转变点')+mark(171,95,'β 侧','math')+mark(450,95,'γ 侧','math')+
 curve(locus(q=>[X(q*2-1),Y(q*2-1,f)]),3,signal)+target(X(v),Y(v,f)))
}
function slopePlot(kind,v){
 const T=kind!=='p',X=x=>307+x*212,Y=x=>176-75*x-(x>0?59*x*v:0)
 return plate('响应量与斜率',mark(309,29,kind==='S'?'熵连续　/　局部斜率改变':T?'定压　/　热膨胀':'定温　/　压缩')+
 arrow(82,280,570,280)+arrow(82,280,82,45)+mark(53,53,kind==='S'?'Sₘ':'Vₘ','math')+mark(560,316,T?'T':'p','math')+
 line(307,54,307,280,1.6,'4 5',rule)+mark(307,319,'转变点')+curve(locus(u=>[X(u-1),T?Y(u-1):352-Y(u-1)]),3)+
 curve(locus(u=>[X(u),T?Y(u):352-Y(u)]),3,signal)+dot(307,176,5,paper))
}
function phasePath(which,n){
 const x=188+74*n,y=241-43*n
 return plate('平衡线上的全微分',mark(310,32,which)+arrow(74,297,568,297)+arrow(74,297,74,52)+mark(48,66,'p','math')+mark(559,331,'T','math')+
 line(111,286,504,57,3)+dot(x,y,5,paper)+line(x,y,x+70,y,2,'5 4',signal)+line(x+70,y,x+70,y-41,2,'5 4',signal)+dot(x+70,y-41,5,signal)+
 mark(x+35,y+26,'dT','math')+mark(x+98,y-14,'dp','math')+mark(170,100,'β')+mark(449,267,'γ'))
}
function matchLines(d,e){
 const X=u=>295+115*u,Y=(u,s)=>184-29*u*s
 const a=(s,c,d)=>line(X(-1),Y(-1,s),X(1),Y(1,s),3,d,c)
 return plate('候选相界线',mark(310,33,'相界斜率　/　MPa·K⁻¹')+
 arrow(90,184,531,184)+arrow(295,315,295,53)+mark(561,194,'ΔT','math')+mark(265,68,'Δp','math')+
 a(d,ink,'')+a(e,signal,'7 5')+dot(295,184,5,paper)+mark(151,330,'由熵　'+fm(d))+
 mark(447,330,'由体积　'+fm(e),'accent'))
}
