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
function graph(label,xTitle,yTitle,x0,x1,y0,y1,cols=4,rows=4){
 const X=x=>101+432*(x-x0)/(x1-x0),Y=y=>264-200*(y-y0)/(y1-y0)
 const num=x=>String(+x.toFixed(4)).replace('-','−')
 const frame=mark(96,30,yTitle,'label','start')+mark(574,30,label,'accent','end')+
 seq(rows+1,j=>{const y=y0+(y1-y0)*j/rows;return mark(73,Y(y)+4,num(y),'unit','end')+line(101,Y(y),533,Y(y),1,'3 5',rule)})+
 seq(cols+1,j=>{const x=x0+(x1-x0)*j/cols;return mark(X(x),290,num(x),'unit')+line(X(x),264,X(x),271,2)})+
 arrow(101,265,567,265)+arrow(101,265,101,47)+mark(316,319,xTitle)
 const series=(fn,col=ink,w=2.8,d='')=>curve(locus(u=>{const x=x0+(x1-x0)*u;return [X(x),Y(fn(x))]},90),w,col,d)
 const point=(x,y)=>line(X(x),Y(y),X(x),264,1.5,'5 4',signal)+line(101,Y(y),X(x),Y(y),1.5,'5 4',signal)+dot(X(x),Y(y),6,signal,0)
 return {frame,X,Y,series,point,draw:(pic,note)=>plate(label,frame+pic+mark(310,350,note,'unit'))}
}
function bars(label,names,values,scale,units,nd=1,selected=names.length-1){
 const W=362
 return plate(label,mark(310,38,label)+seq(5,j=>line(112+W*j/4,61,112+W*j/4,296,1,'3 4',rule))+
 seq(names.length,j=>{
 const y=62+(j+.5)*235/names.length
 return mark(95,y+6,names[j],'label','end')+rect(112,y-13,W*values[j]/scale,26,j===selected?signal:ink,0)+mark(489,y+6,fm(values[j],nd),'label','start')
 })+line(112,296,474,296,2)+mark(310,338,units))
}
function flow(title,steps,n){
 return plate(title,mark(310,29,title,'accent')+seq(4,i=>{
 const y=76+i*76
 return (i?arrow(86,y-54,86,y-25):'')+dot(86,y,20,n===i?signal:paper,2)+mark(86,y+6,pad(i+1))+
 mark(137,y+6,steps[i],n===i?'accent':'label','start')+line(137,y+23,575,y+23,n===i?2:1,'',n===i?signal:rule)
 }))
}
const specE=[['H₂',85.4,5983],['N₂',2.863,3352],['O₂',2.069,2239],['CO',2.766,3084],['NO',2.393,2699],['HCl',15.02,4151],['HBr',12.011,3681],['HI',9.125,3208],['Cl₂',.35,798],['Br₂',.118,465],['I₂',.0537,307]]
function measure(z){return [['T / K',fm(z.T,2)],['qᵥ',fm(z.q,5)],['qᵥ⁰',fm(z.q0,5)]]}
function vibrE(theta,T,short=false){
 const x=theta/T,a=Math.exp(-x),b=Math.sqrt(a)
 const art=mark(310,24,'振动特征温度 '+theta+' K　/　T = '+fm(T,1)+' K','accent')+
 seq(2,k=>{const x=64+285*k;return mark(x+110,63,k?'基态为零':'保留零点能')+
 seq(4,j=>{const p=a**j*(k?1:b),y=101+j*36;return mark(x,y+5,'v'+j,'unit')+rect(x+27,y-9,115,17,soft,1,rule)+rect(x+27,y-9,115*p,17,k?signal:ink,0)+mark(x+155,y+5,fm(p,4),'unit','start')})})+mark(310,253,'每栏表示单项权重，仪表包含无限项之和','unit')
 return short?art:plate('振动配分函数','<g transform="translate(0 39)">'+art+'</g>'+mark(310,336,'只改变能量零点，各项间的比值不变','unit'))
}
function rotors(u){const z=model.state(S.amount,u);return vibrE(z.theta,z.T,true)}
function factorE(i){
 const x=[.5,1,2][i],a=[1,Math.exp(-x)],b=[1,Math.exp(-.5),Math.exp(-1)]
 return plate('两种独立运动的配对',mark(310,36,'每格等于行权重乘列权重','accent')+
 b.map((w,j)=>mark(220+131*j,89,fm(w,3))).join('')+a.map((v,j)=>mark(90,151+83*j,fm(v,3))+b.map((w,t)=>rect(165+131*t,112+83*j,110,64,soft,1,rule)+mark(220+131*t,152+83*j,fm(v*w,4),'accent')).join('')).join('')+
 mark(310,327,'六格相加，等于两个方向各自求和后相乘','unit'))
}
function gaussianE(a){
 const g=graph('一维平动','量子数 n','单项权重',0,Math.ceil(3/a),0,1,3,4)
 return g.draw(g.series(x=>Math.exp(-((a*x)**2)),ink,1.7)+seq(Math.ceil(3/a),j=>dot(g.X(j+1),g.Y(Math.exp(-((a*(j+1))**2))),3,signal,0)),'橙点从一开始，积分用连续曲线近似')
}
function rotorE(r){
 const n=Math.max(5,Math.ceil(3*Math.sqrt(r))),a=Array.from({length:n+1},(_,j)=>(2*j+1)*Math.exp(-j*(j+1)/r)),g=graph('线形刚性转子','J','各项权重',0,n,0,Math.ceil(Math.max(...a)),4,4)
 return g.draw(a.map((w,j)=>line(g.X(j),264,g.X(j),g.Y(w),2,'',signal)+dot(g.X(j),g.Y(w),3,ink,0)).join(''),'示意前几项　/　未作对称数修正')
}
function symE(i){
 return plate('旋转半圈后的重合',mark(310,37,i?'氮分子':'一氧化碳','accent')+
 seq(2,j=>{
  const y=120+107*j
  return mark(95,y+6,j?'半圈后':'原来')+line(235,y,413,y,6)+seq(2,t=>dot(235+t*178,y,37,soft,2)+mark(235+t*178,y+6,i?'N':t===j?'C':'O','math'))
 })+mark(310,329,i?'旋转半圈与原来重合，σ = 2':'旋转整圈才与原来重合，σ = 1','unit'))
}
function tableE(i){
 const a=specE[i],g=graph('两类特征温度','lg (温度 / K)','',-2,4,0,3,6,3)
 return g.draw([a[1],a[2]].map((v,j)=>line(101,g.Y(2-j),g.X(Math.log10(v)),g.Y(2-j),4,'',j?signal:ink)+dot(g.X(Math.log10(v)),g.Y(2-j),6,j?signal:ink,0)+mark(277,g.Y(2-j)-15,(j?'振动 ':'转动 ')+v+' K','unit')).join(''),a[0]+'　/　表 9.5.1 中的第 '+(i+1)+' 项')
}
