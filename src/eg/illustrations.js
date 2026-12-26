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
function measure(z){return [['T / K',fm(z.T)],['E / V',fm(z.E,6)],['可逆热 / (kJ/mol)',fm(z.Q,2)]]}
function rotors(u){
 const z=model.state(S.amount,u),X=320+238*u,y=v=>201-144*v
 return path('M40 50V215H250V50')+line(40,96,250,96)+rect(78,38,67,149)+line(111,38,111,16)+mark(145,248,'恒温浴　/　'+fm(z.T)+' K')+
 rect(188,19,16,160)+rect(192,159-125*u,8,18+125*u,signal,0)+
 arrow(320,210,581,210)+arrow(320,210,320,30)+mark(300,30,'E')+mark(585,240,'T')+
 seq(3,j=>line(320,y(model.state(j,0).b),558,y(model.state(j,1).b),j===S.amount?4:1,'',j===S.amount?signal:rule))+
 dot(X,y(z.b),7,ink,0)+mark(450,246,fm(z.E,6)+' V')
}
function slopePlot(i,t){
 const g=graph('定压　/　固定组成','t / ℃','E / V',15,35,1.13,1.142)
 return g.draw(seq(3,j=>g.series(x=>model.state(j,(x-15)/20).E,i===j?signal:ink,i===j?4:1))+g.point(t,model.state(i,(t-15)/20).E),'温度系数 '+fm(1000*model.state(i,0).slope,3)+' mV/K')
}
function nernst(q){
 const g=graph('298.15 K　/　z = 2','ln J','E / V',-4,4,1.04,1.16),f=x=>1.10-8.314*298.15*x/192970
 return g.draw(g.series(f)+g.point(q,f(q)),'J = 1 时 E = E°')
}
function energy(i){
 const z=model.state(i,.5),w=96.485*z.E
 return plate('电功与热量',rect(218,92,184,138)+mark(310,168,'电池')+arrow(402,162,550,162)+mark(492,130,'输出电功')+mark(493,196,fm(w,1)+' kJ')+
 (z.Q===0?line(60,162,218,162,1,'3 4'):z.Q>0?arrow(60,162,218,162):arrow(218,162,60,162))+
 mark(134,130,z.Q>0?'吸热':z.Q<0?'放热':'无热交换','accent')+mark(134,196,fm(Math.abs(z.Q),1)+' kJ')+mark(310,295,'每摩尔反应焓变 '+fm(z.Q-w,1)+' kJ/mol'))
}
