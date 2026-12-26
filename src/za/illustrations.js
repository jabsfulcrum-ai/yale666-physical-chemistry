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
function measure(z){return [['序号',z.n],['相对能量',fm(z.E,1)],['简并度',z.g]]}
function levelsZA(type,n,short=false){
 const modelName=['立方势箱','刚性转子','一维谐振子'][type],y=e=>type===0?218-19*(e-3):218-175*e/[12,20,4.5][type]
 const art=mark(310,22,modelName+'　/　各档使用各自的能量单位','unit')+
 seq(5,j=>{
  const z=model.state(type,j/4),v=y(z.E)
  return mark(66,v+6,z.E,'unit','end')+line(85,v,473,v,1,'4 4',rule)+
  seq(z.g,k=>line(263+(k-(z.g-1)/2)*41,v,294+(k-(z.g-1)/2)*41,v,j===n?5:2,'',j===n?signal:ink))+
  mark(515,v+6,'g = '+z.g,j===n?'accent':'unit')
 })+arrow(81,228,81,29)+mark(310,253,'从低到高编号　'+n+'　/　一段短线代表一个量子态','unit')
 return short?art:plate(modelName,'<g transform="translate(0 40)">'+art+'</g>'+mark(310,337,['单位 h²/(8ma²)','单位 h²/(8π²I)','单位 hν'][type]))
}
function rotors(u){return levelsZA(S.amount,model.state(S.amount,u).n,true)}
function sites(i){
 const bound=i===0,force=i===2
 return plate('两种分类标准',mark(310,36,['定域振子近似','理想气体','实际液体'][i],'accent')+
 rect(76,66,468,213)+seq(12,j=>{
  const x=137+(j%4)*113,y=104+Math.floor(j/4)*67,xx=x+(bound?6:23)*Math.sin(j*17),yy=y+(bound?6:18)*Math.cos(j*31)
  return (bound?dot(x,y,21,'none',1,'4 4'):force&&j%4!==3?line(xx,yy,x+113+23*Math.sin((j+1)*17),y+18*Math.cos((j+1)*31),1.5,'4 4',signal):'')+dot(xx,yy,10,ink,0)
 })+mark(310,326,bound?'虚圈表示各自的固定位置':force?'虚线仅示意若干相互作用':'粒子可以遍及整个容器','unit'))
}
function dof(i){
 const n=i===2?4:i?3:2,r=i===1?3:2
 return plate('自由度分配',mark(310,35,['双原子','弯曲三原子','直线四原子'][i],'accent')+
 seq(n,j=>{
  const x=310+83*(j-(n-1)/2),y=i===1&&j===1?69:120
  return (j?line(x-83,i===1&&j===2?69:120,x,y,4):'')+dot(x,y,16,paper)
 })+seq(n*3,j=>{const x=310+39*(j-(3*n-1)/2);return rect(x-16,190,32,43,j<3?ink:j<3+r?paper:signal,1.4)})+
 mark(310,273,'平动 3　＋　转动 '+r+'　＋　振动 '+(3*n-3-r))+
 mark(310,336,'实心、空心、橙色格分别代表三类自由度','unit'))
}
const boxQ=[[[1,1,1]],[[1,1,2],[1,2,1],[2,1,1]],[[1,2,2],[2,1,2],[2,2,1]],[[1,1,3],[1,3,1],[3,1,1]],[[2,2,2]]]
function boxWays(j){
 return plate('立方势箱中同能的态',mark(310,34,'量子数三元组　/　各方向的驻波','accent')+
 seq(3,k=>mark(215+139*k,76,'xyz'[k]+' 方向'))+
 boxQ[j].map((a,r)=>{
  const y=189+(r-(boxQ[j].length-1)/2)*78
  return mark(80,y+6,'('+a.join(',')+')','unit')+a.map((n,k)=>line(156+139*k,y,274+139*k,y,1,'',rule)+curve(locus(t=>[156+139*k+118*t,y-24*Math.sin(n*Math.PI*t)]),2.6,signal)).join('')
 }).join('')+mark(310,340,'不同的轴向分配对应不同的态','unit'))
}
