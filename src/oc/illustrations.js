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
function diagram(u,ratio,total,title,cap,fn,xaxis){
 const X=x=>289+259*x,Y=y=>205-155*y
 return rect(30,29,178,188,'url(#hatch)',2)+rect(39,38,160,170,paper,1)+
 seq(total,j=>dot(50+138*((j*.618+.1)%1),48+151*((j*.47+.1)%1),3,((j*17)%80+.5)/80<ratio?signal:ink,0))+
 mark(119,249,cap)+arrow(276,214,580,214)+arrow(276,214,276,41)+
 mark(424,248,xaxis,'unit')+curve(locus(x=>[X(x),Y(fn(x))],100),3)+target(X(u),Y(fn(u)))+mark(423,25,title)
}
function rotors(u){
 const z=model.state(S.amount,u)
 return diagram(u,0,Math.round(80*z.h),'摩尔体积 / (L/mol)','示意气体量',x=>model.state(S.amount,x).b,'压力　80 → 120 kPa')
}
function measure(z){return [['压力 / '+z.unit,fm(z.n,z.dp)],['摩尔体积 / (L/mol)',fm(z.vol,3)],['温度 / K','298.15']]}
function rulers(index){
 return plate('同一压力的等价表示',mark(310,30,'同一物理量　/　三个标尺')+seq(3,j=>{
 const y=96+94*j,c=index===j?signal:ink
 return mark(34,y+6,model.unit[j],index===j?'accent':'label','start')+
 line(117,y,562,y,2,'',c)+seq(41,l=>line(117+445*l/40,y,117+445*l/40,y-(l%10?7:17),1.4,'',c))+
 target(117+445*21.325/40,y)+mark(117,y+30,80*model.factor[j],'unit')+mark(562,y+30,120*model.factor[j],'unit')+
 mark(336,y-23,['101.325','101325','1.01325'][j],index===j?'accent':'label')
 }))
}
function slope(i){
 const m=i?-5:-5000,x0=i?2:.002,x1=i?4:.004
 const g=graph('饱和蒸气压',i?'1000 K / T':'K / T','ln(p / kPa)',x0,x1,-3,9,4,4)
 const y=x=>m*x+18
 return g.draw(g.series(y)+g.point(x0,y(x0))+g.point(x1,y(x1))+line(g.X(x0),g.Y(y(x0)),g.X(x1),g.Y(y(x0)),2,'5 4',signal)+line(g.X(x1),g.Y(y(x0)),g.X(x1),g.Y(y(x1)),2,'5 4',signal),'自拟直线　/　Δy = −10')
}
function logcurve(i){
 const g=graph('自然对数','压力 p / kPa',i?'ln(p / Pa)':'ln(p / kPa)',60,140,0,12,4,3)
 const f=x=>Math.log(x),h=x=>Math.log(x*1000)
 return g.draw(g.series(i?h:f,signal)+g.point(101.325,i?h(101.325):f(101.325)),'橙点取教材压力 101.325 kPa')
}
function notation(i){
 const pairs=[['p','Pa','压力','帕斯卡'],['t','s','时间','秒'],['G','S','电导','西门子']][i]
 return plate('量与单位',seq(2,j=>{
 const x=172+j*276
 return rect(x-120,61,240,218,'none',2)+mark(x,42,j?'单位符号':'量符号')+
 '<text x="'+x+'" y="206" style="font:'+(j?'normal':'italic')+' 122px var(--math);fill:'+(j?ink:signal)+'" text-anchor="middle">'+pairs[j]+'</text>'+mark(x,319,pairs[j+2])
 }))
}
function pressureAxis(i){
 const k=model.factor[i],g=graph('恒温定容','n / n₀','p / '+model.unit[i],.8,1.2,80*k,120*k)
 return g.draw(g.series(x=>100*k*x)+g.point(1,100*k),'n₀ 为压力 100 kPa 时的物质的量')
}
function temperature(c){
 const g=graph('双刻度','摄氏温度 t / ℃','热力学温度 T / K',0,80,270,360,4,3)
 return g.draw(g.series(x=>273.15+x)+g.point(c,273.15+c),'两种刻度间隔相同，零点不同')
}
function mVolume(c){
 const g=graph('100 kPa','热力学温度 T / K','摩尔体积 / (L/mol)',270,360,20,32,3,3)
 const f=x=>model.R*x/100
 return g.draw(g.series(f)+g.point(273.15+c,f(273.15+c)),'理想气体　/　定压过程')
}
