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

function measure(z){return [['p / kPa',fm(z.p)],['p(O₂) / kPa',fm(z.x*z.p)],['p(N₂) / kPa',fm((1-z.x)*z.p)]]}
function splitGas(y,part=0){
 return plate('氮氧混合物',mark(310,38,part===1?'固定 T、V　/　取走氮气':part===2?'固定 T、p　/　分别占据':'固定 T、V　/　均匀混合')+
 rect(64,71,492,184,'none',2.5)+seq(100,i=>{
 let oxygen=(i*37%100)<Math.round(100*y),j=part===2?(oxygen?i*37%100:i*37%100-Math.round(100*y)):i
 return part===1&&!oxygen?'':dot(part===2?64+(oxygen?0:492*y)+492*(oxygen?y:1-y)*((j+.5)/(oxygen?Math.round(100*y):100-Math.round(100*y))):77+24.5*(j%20),91+(part===2?(j*7%5):Math.floor(j/20))*35,5,oxygen?signal:ink,0)
 })+(part===2?line(64+492*y,71,64+492*y,255,3):'')+mark(310,301,'橙　O₂ '+fm(100*y,0)+' 份　 /　黑　N₂ '+(part===1?0:fm(100*(1-y),0))+' 份')+mark(310,344,'每点表示相同的物质的量'))
}
