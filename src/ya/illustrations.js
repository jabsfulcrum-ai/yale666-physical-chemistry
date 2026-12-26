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
function measure(z){return [['拉力 / mN',fm(z.F,2)],['增面 / cm²',fm(z.A,2)],['功 / μJ',fm(z.W,2)]]}
function rotors(u){
 const z=model.state(S.amount,u),x=220+206*u
 return rect(88,59,x-88,141,soft,0)+rect(220,59,x-220,141,signal,0)+path('M452 59H88V200H452',5)+line(x,43,x,216,7)+
 line(220,38,220,226,1.5,'5 5')+arrow(x,130,x+30*z.F,130,3)+mark(x+15*z.F,110,'F')+
 seq(4,j=>arrow(x-5,79+34*j,x-44,79+34*j))+mark(57,134,'l')+mark(322,244,'x = '+fm(z.x,2)+' mm　/　两面同时增大','unit')+mark(310,24,'γ = '+z.gamma+' mN/m','accent')
}
function filmA(i){return plate('液膜受力','<g transform="translate(0 48)">'+rotors(i)+'</g>')}
function fluidA(i){
 const y=i?134:222
 return plate('平面液层内的分子',rect(48,118,524,207,soft,0)+line(48,118,572,118,2)+
 seq(45,j=>dot(67+(j%9)*61,135+Math.floor(j/9)*43,9,paper,1))+seq(7,j=>dot(64+j*81,62+24*Math.sin(j*11),5,paper,1))+
 seq(8,j=>{const a=j*Math.PI/4,L=i&&Math.sin(a)<-.1?21:69;return arrow(311,y,311+L*Math.cos(a),y+L*Math.sin(a),2.5)})+
 dot(311,y,11,signal,0)+mark(310,28,i?'界面附近':'液体内部','accent')+mark(311,353,'箭头比较邻近分子吸引作用，长度为示意','unit'))
}
const liquidsA=[['正己烷',20,18.6],['正辛烷',20,21.82],['乙醚',20,17],['乙醇',20,22.3],['水',20,72.75],['NaCl',803,113.8],['LiCl',614,137.8],['FeO',1427,582],['Al₂O₃',2080,700],['汞',25,485.48],['银',1100,878.5],['铜',1084.6,1300],['铂',1773.5,1800]]
const solidsA=[['铜',1050,1670],['银',750,1140],['镉',215,685],['苯',5.5,52],['冰',0,120],['氧化铁',25,1000],['氧化铝',1850,905],['云母',20,4500],['石英',-196,1030]]
const tempA=[['水',75.64,72.75,69.6,66.24,62.67,58.91],['乙醚',24.4,23.6,21,19.2,17.3,15.5],['甲醇',24.5,22.6,20.9,19.3,17.5,15.7],['四氯化碳',29.5,26.9,24.5,22.1,19.7,17.3],['丙酮',26.2,23.7,21.2,18.6,16.2],['甲苯',30.92,28.53,26.15,23.94,21.8,19.6],['苯',31.9,29,26.3,23.6,21.2,18.2]]
function tabA(a,i){
 const g=graph('表中实测值','表中序号','γ / (mN/m)',1,a.length,0,a.length>10?2000:5000,4,5)
 return g.draw(a.map((z,j)=>line(g.X(j+1),264,g.X(j+1),g.Y(z[2]),2)+dot(g.X(j+1),g.Y(z[2]),i===j?7:4,i===j?signal:ink,0)).join(''),a[i][0]+'　/　'+a[i][1]+' °C　/　'+a[i][2]+' mN/m')
}
