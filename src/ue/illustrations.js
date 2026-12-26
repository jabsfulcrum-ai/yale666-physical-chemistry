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
function measure(z){return [['c / mol·m⁻³',fm(z.c,3)],['c / c*',fm(z.ratio)],['相对能力',fm(z.power,1)]]}
function rotors(u){const z=model.state(S.amount,u);return seq(12,j=>dot(z.threshold?220+155*(j%2)+25*(j%3):93+85*(j%6),z.threshold?114+20*Math.floor(j/3):65+95*Math.floor(j/6),9,signal,0))+line(65,200,550,200,2)+mark(310,242,z.threshold?'达到聚沉判据':'浓度低于聚沉值')}
function overUE(i,w=0){const d=139-41*i;return plate('两层靠近',seq(2,j=>dot(310+(j?d:-d),166,w?65:106,'none',2)+dot(310+(j?d:-d),166,44,soft,2)+mark(310+(j?d:-d),172,'＋','accent'))+mark(310,323,w?'水化层减薄':'外圈为相互作用范围示意'))}
function potentialUE(i,m=0){const g=graph('相互作用','相对间距','相对能量',.3,5.1,-100,60,4,4),f=x=>[48,26,9][m]*Math.exp(-[1.5,2,3][m]*(x-.4)),a=x=>-8/x**2,b=x=>f(x)+a(x)+(.39/x)**15;return g.draw(g.series([f,a,b][i],signal)+line(g.X(.3),g.Y(0),g.X(5.1),g.Y(0),1,'5 4'),'定性示意，合计曲线近接端加短程排斥')}
function dlvoUE(i){return potentialUE(2,i)}
function saltUE(i){return bars('达到聚沉值所需浓度',['KCl','MgCl₂','AlCl₃'],[49.5,.7,.093],50,'浓度 / (mol/m³)',3,i)}
function chainUE(i){return plate('聚合物的吸附',seq(2,j=>dot(182+256*j,179,57,soft,2)+(i?seq(12,l=>{const a=l*Math.PI/6;return line(182+256*j+57*Math.cos(a),179+57*Math.sin(a),182+256*j+107*Math.cos(a+.18),179+107*Math.sin(a+.18),3,'',signal)}):''))+(i?'':curve(locus(t=>[220+180*t,170+15*Math.sin(13*t)]),3,signal))+mark(310,327,i?'高覆盖度保护层':'一条长链吸附两颗粒子'))}
