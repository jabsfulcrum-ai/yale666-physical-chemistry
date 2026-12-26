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
function measure(z){return [['电量 / C',fm(z.Q,1)],['银 / mol',fm(z.ag,3)],['铜 / mol',fm(z.cu,3)]]}
function measure(z){return [['阴极区 / mol',fm(z.cat)],['中间区 / mol','6.00'],['阳极区 / mol',fm(z.an)]]}
function rotors(u){
 const z=model.state(S.amount,u)
 return path('M47 55v164h526V55',3)+rect(53,89,514,126,'url(#hatch)',0)+rect(48,56,15,146,ink,1)+rect(557,56,15,146,ink,1)+
 mark(68,34,'阴极 −')+mark(540,34,'阳极 +')+mark(310,34,fm(z.q)+' F','accent')+seq(2,j=>line(225+170*j,67,225+170*j,219,2,'4 4'))+
 seq(3,j=>{const x=140+170*j
 return mark(x,245,fm([z.cat,6,z.an][j],2))+
 arrow(x+56,121,x+56-134*z.t,121)+arrow(x-56,175,x-56+134*(1-z.t),175)+
 dot(x+56-134*z.t*u,121,13,signal)+txt(x+56-134*z.t*u,127,'+','en-id')+
 dot(x-56+134*(1-z.t)*u,175,13,ink)+txt(x-56+134*(1-z.t)*u,181,'−','en-id')})
}
function zones(sel,u){
 const z=model.state(0,u)
 return bars('通入 '+fm(z.q,1)+' F',['阴极区','中间区','阳极区'],[z.cat,6,z.an],6,'各区电解质余量 / mol',2,sel)
}
function boundary(v){
 const y=82+20*v
 return plate('界面移动',rect(220,43,145,270,paper,2)+rect(222,46,141,y-46,'url(#hatch)',0)+
 seq(11,j=>line(365,82+j*20,j%5?375:389,82+j*20,1.5))+line(157,82,384,82,2,'5 3')+
 line(205,y,418,y,4,'',signal)+mark(125,87,'起点')+mark(498,y+7,fm(v,1)+' mL','accent')+
 mark(290,71,'指示液')+mark(290,305,'待测液')+mark(310,346,'一价离子　/　同一阴离子'))
}
function tube(j){
 return plate('希托夫装置',mark(300,39,'串联库仑计','accent')+rect(205,11,190,43,'none',2)+path('M205 30H100V186M395 30H520V186',3)+
 seq(3,i=>{const x=100+i*210
 return rect(x-52,107,104,165,'none',2)+rect(x-49,194,98,74,'url(#hatch)',0)+
 (i!==1?rect(x-9,129,18,112,ink,1):'')+mark(x,312,['阴极区','中间管','阳极区'][i],i===j?'accent':'label')})+
 seq(2,i=>{const x=152+210*i;return line(x,219,x+106,219,5)+dot(x+53,219,10,signal)}))
}
