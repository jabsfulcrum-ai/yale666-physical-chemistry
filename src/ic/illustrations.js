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
function graph(caption,unitX,unitY,l,r,min,max,f,i,ref=null,delta='',log=false){
 const round=(v)=>String(+v.toFixed(3)).replace('-','−'), X=v=>94+(log?Math.log(v/l)/Math.log(r/l):(v-l)/(r-l))*445,Y=v=>273-(v-min)/(max-min)*198
 const samples=f=>curve(locus(t=>{const u=log?l*(r/l)**t:l+(r-l)*t;return [X(u),Y(f(u))]},125),f===ref?2:3,f===ref?soft:ink,f===ref?'6 5':'')
 return plate(caption,mark(312,32,caption)+axis(80,286,552,54,unitX,unitY)+seq(5,j=>{
 const y=273-49.5*j,x=94+111.25*j
 return line(80,y,544,y,1,'4 5',rule)+line(x,286,x,291,1.6)+mark(x,314,round(log?l*(r/l)**(j/4):l+(r-l)*j/4),'label')+mark(69,y+5,round(min+(max-min)*j/4),'label','end')
 })+(ref?samples(ref):'')+samples(f)+line(X(i),Y(f(i)),X(i),286,1.5,'4 4',signal)+target(X(i),Y(f(i)))+mark(305,351,delta,'accent'))
}
function columns(title,names,values,idx,d=2){
 const max=Math.max(...values,1e-9),w=229/values.length
 return plate(title,mark(310,40,title)+values.map((v,j)=>{
 const y=w*(.5+j)+82
 return mark(80,y,names[j],'math')+rect(142,y-21,322,26,'none',1,rule)+rect(142,y-21,322*v/max,26,j===idx?signal:ink,0)+mark(538,y,fm(v,d),j===idx?'accent':'math')
 }).join(''))
}
function labPlate(u){return plate('等温压缩',rotors(u),263)}
function rotors(u){
 const z=model.state(S.amount,u),H=180*z.v,top=222-H,liquid=H*z.h,N=Math.round(40*(1-(z.l||0)))
 const X=x=>301+285*x,Y=y=>211-158*y
 return rect(32,31,178,201,'url(#hatch)',2)+rect(42,31,158,191,paper,2)+rect(99,2,44,top-15,paper,2)+rect(42,top-13,158,13,ink,1)+
 rect(42,222-liquid,158,liquid,signal,0)+seq(N,j=>dot(49+(j*43%145),top+(.5+(j*13%N))*(H-liquid)/N,Math.min(2.8,(H-liquid)/9),j<40*z.x&&z.l==null?signal:ink,0))+
 seq(19,j=>line(210,222-j*10,j%3?220:234,222-j*10))+mark(120,256,'V / V₀ = '+fm(z.v,3))+
 arrow(282,221,597,221)+arrow(282,221,282,34)+mark(590,249,'V')+mark(266,35,'p')+
 seq(5,j=>line(X(0),Y(j/4),X(1),Y(j/4),1,'3 4',rule))+
 curve(locus(t=>{const q=model.state(S.amount,t);return [X(q.v),Y(q.a)]},96),2.8)+target(X(z.v),Y(z.a))+
 mark(429,27,modes[S.amount]+'　/　等温线')
}

function measure(z){return [['p / MPa',fm(z.p/1000,3)],['V / V临',fm(z.V,3)],['液相 mol%',z.t>=304.2?'—':fm(100*z.l,1)]]}
function pv(j,u){
 const z=model.state(j,u)
 return graph('模型　/　'+modes[j],'Vᵣ','pᵣ',.58,3,0,j===0?1:3,v=>model.state(j,(3-v)/2.42).pr,z.V,null,'体积和压力均除以各自临界值')
}
function vapor(j,reverse){
 const count=[14,30,43][j],long=102,short=42
 return plate('蒸气与液体',rect(124,34,366,264,'none',3)+rect(125,210,364,87,'url(#hatch)',0)+line(124,210,490,210,2)+seq(count,k=>dot(142+((k*37)%324),49+(k*19)%140,4,ink,0))+
 arrow(239,237,239,237-(reverse?long:[long,long,short][j]),3)+arrow(367,237-(reverse?long:[short,long,long][j]),367,237,3)+mark(239,276,'蒸发')+mark(367,276,'凝结')+mark(310,337,'箭头长度示意单位时间穿过界面的分子数'))
}
function tableP(j){
 const names=['水','乙醇','苯'],T=[20,40,60],p=[[2.338,5.671,9.9712],[7.376,17.395,24.411],[19.916,46.008,51.993]]
 return columns(T[j]+' °C　/　饱和蒸气压　kPa',names,p[j],0,3)
}
