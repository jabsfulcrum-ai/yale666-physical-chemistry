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
function measure(z){return [['AB / cm',fm(z.u*100,3)],['U / V',fm(z.U,4)],['E − U / V',fm(z.delta,5)]]}
function wire(i,u){
 const z=model.state(i,u),x=58+504*u
 return path('M58 103V32H285M302 32H562V103')+line(285,22,285,42,4)+line(302,14,302,50,2)+mark(400,21,'工作电池')+
 line(58,103,562,103,4)+line(58,103,x,103,6,'',signal)+seq(21,j=>line(58+25.2*j,95,58+25.2*j,95-(j%5?6:14)))+
 mark(26,95,'A')+mark(584,109,'C')+mark(x,72,'B','accent')+dot(x,103,7,signal,0)+
 path('M58 103H38V208H158M175 208H310M390 208H420V143H'+x+'V103')+
 line(158,198,158,218,4)+line(175,190,175,226,2)+mark(166,252,modes[i])+
 dot(350,208,40,paper)+mark(350,162,'0')+mark(330,210,'−')+mark(370,210,'+')+
 line(350,232,350+28*z.delta,182,4,'',signal)+mark(350,257,'G')
}
function rotors(u){return wire(S.amount,u)}
function wirePlate(i,u){return plate('对消支路',wire(i,u)+mark(310,306,'AB = '+fm(u*100,3)+' cm　/　U = '+fm(1.7*u,4)+' V','accent'))}
function cell(i){
 return plate('锌铜电池',path('M90 123V260H530V123')+line(90,160,530,160)+line(310,123,310,260,2,'5 5')+
 path('M160 140V74H460V140')+rect(142,116,36,115,ink)+rect(442,116,36,115,signal)+
 (i?arrow(370,54,250,54):arrow(250,54,370,54))+mark(310,35,'e⁻')+mark(120,105,'Zn')+mark(505,105,'Cu')+
 mark(232,213,'Zn²⁺')+mark(380,213,'Cu²⁺')+mark(310,297,i?'外源驱动　/　锌析出':'放电　/　锌溶解','accent')+mark(310,337,'多孔隔板允许离子通过'))
}
function west(i){
 return plate('韦斯顿标准电池',path('M132 55V300H260V168H360V300H488V55M260 55V126H360V55')+line(132,83,260,83)+line(360,83,488,83)+
 rect(132,253,128,47,i?ink:signal)+rect(360,253,128,47,ink)+rect(360,210,128,43,i?signal:soft)+
 seq(12,j=>rect(139+19*(j%6),216+18*Math.floor(j/6),13,13))+mark(196,40,'−')+mark(424,40,'+')+
 mark(310,150,'CdSO₄ 饱和溶液')+mark(196,335,'镉汞齐')+mark(424,335,'糊状物与汞'))
}
