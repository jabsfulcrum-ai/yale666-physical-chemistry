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
 const z=PR.state(S.amount,u),h=141+12.69*z.x,top=215-h,bottom=top+154*z.x+(z.blocks-1)*5
 return rect(42,31,172,194,'url(#hatch)',2)+rect(52,31,152,184,paper,2)+rect(106,2,44,top-15,paper,2)+rect(52,top-13,152,13,ink,1)+
 seq(z.blocks,j=>rect(56,top+j*(154*z.x/z.blocks+5),144,154*z.x/z.blocks,'url(#hatch)',2,signal))+
 seq(36,j=>dot(63+26*(j%6),bottom+(.5+Math.floor(j/6))*(215-bottom)/6,Math.min(3,(215-bottom)/14),ink,0))+
 seq(21,j=>line(214,214-j*8,224+(j%5===0?10:0),214-j*8))+mark(130,252,z.blocks+' 块冰')+
 [z.x,1-z.x].map((v,j)=>mark(340+j*155,48,j?'液态水':'冰')+rect(317+j*155,64,46,140,'none',1)+rect(317+j*155,204-140*v,46,140*v,j?ink:signal,0)+mark(340+j*155,239,fm(100*v,1)+' g','math')).join('')
}
function saltCell(f){
 return plate('硫酸铜三相平衡',rect(90,30,245,282,'none',2)+rect(92,142,241,168,'url(#hatch)',0)+line(92,141,333,141,2)+
 seq(15,i=>dot(112+(i%5)*49+7*Math.sin(i),52+31*Math.floor(i/5),3,ink,0))+
 seq(10,j=>rect(107+21*j,309-f*(.35+.5*Math.abs(Math.sin(j))),19,f*(.35+.5*Math.abs(Math.sin(j))),signal,1))+
 ['水蒸气','饱和溶液','硫酸铜晶体'].map((v,j)=>line(255,77+101*j,392,77+101*j,1,'4 4')+mark(407,83+101*j,v,'math','start')).join('')+mark(213,348,'剩余固体 '+f+'%'))
}
function balancePlot(y){
 const q=PR.iodide(y)
 return plate('气体的物质的量',mark(310,39,'x = 1 mol　 /　 y = '+fm(y)+' mol')+q.map((v,j)=>{
 const a=103+65*j
 return mark(75,a,['NH₃','HI','H₂','I₂'][j],'math')+rect(125,a-21,342,26,'none',1,rule)+rect(125,a-21,342*v,26,j===1?signal:ink,0)+mark(533,a,fm(v),j===1?'accent':'math')
 }).join(''))
}
function phaseFig(i){
 return plate('清点相数',rect(64,50,492,260,'none',3)+(!i?rect(65,52,490,256,'url(#hatch)',0)+seq(4,j=>rect(93+115*j,93+45*(j%2),80,68,paper,2,signal))+mark(310,252,'液态水','math'):
 seq(48,j=>dot(87+40*(j%12)+6*Math.sin(j),86+(i===2?33:59)*Math.floor(j/12)+10*Math.cos(j),6,j%2?ink:signal,0))+
 (i===2?rect(65,221,243,88,paper,2)+rect(308,221,247,88,'url(#hatch)',2)+mark(186,275,'Fe','math')+mark(432,275,'FeO','math'):''))+mark(310,344,i?'橙点 CO　 /　 黑点 CO₂':'冰块分散在水中'))
}
function phaseSpace(i){
 return plate('相平衡示意',axis(90,290,550,56,'T','p')+curve(locus(v=>[119+385*v,271-192*v*v]),3)+
 mark(208,90,'液相')+mark(431,253,'气相')+dot(i===0?230:i===1?311.5:427,i===0?129:i===1?223:148.12,9,signal,0)+
 mark(310,34,'纯水　 /　 汽液共存线示意')+(i===0?arrow(230,129,302,129)+arrow(230,129,230,184):line(i===1?311.5:427,291,i===1?311.5:427,i===1?223:148,1,'4 4',signal)))
}
function gridFig(s){
 return plate('摩尔分数表',mark(310,42,'每行之和 = 1')+seq(3,j=>mark(76,118+j*80,['α','β','γ'][j],'math')+seq(s,t=>{
 const w=425/s,x=128+w*t
 return rect(x,78+80*j,w-5,63,t===s-1?'url(#hatch)':paper,1.5)+mark(x+w/2,118+80*j,t===s-1?'补足':'x'+['₁','₂','₃'][t],t===s-1?'accent':'math')
 }))+mark(310,344,'示意　/　斜线格由同行其余格决定'))
}
function linksFig(p){
 const pts=[[310,81],[118,240],[310,278],[502,240]]
 return plate('跨相化学势',mark(310,31,'同一物种 B')+seq(p-1,j=>line(...pts[0],...pts[j+1],3,'',signal))+seq(p,j=>dot(...pts[j],34,paper,2)+mark(pts[j][0],pts[j][1]+7,['α','β','γ','δ'][j],'math'))+mark(310,346,'橙线表示独立的等式'))
}
function limeFig(x){
 return plate('碳酸钙分解',rect(91,63,438,226,'none',2)+rect(92,195,436*(1-x),93,'url(#hatch)',1)+rect(528-436*x,195,436*x,93,signal,1)+seq(Math.round(x*40),j=>dot(108+43*(j%10),83+30*Math.floor(j/10),4,ink,0))+mark(310,39,'气相　CO₂　 /　 '+fm(x)+' mol')+mark(310,335,'CaCO₃　'+fm(1-x)+' mol　　 CaO　'+fm(x)+' mol'))
}
function bars(values,labels,active,title){
 const scale=360/Math.max(1,...values)
 return plate(title,mark(310,39,title)+values.map((v,j)=>{
 const y=109+89*j
 return mark(76,y,labels[j],'math')+rect(131,y-21,360,26,'none',1,rule)+rect(131,y-21,scale*v,26,j===active?signal:ink,0)+mark(550,y,fm(v,Number.isInteger(v)?0:2),j===active?'accent':'label')
 }).join(''))
}
