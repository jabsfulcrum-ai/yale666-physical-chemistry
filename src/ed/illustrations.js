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
function measure(z){return [['AC / AB',fm(z.x,4)],['归一化差压',fm(z.delta,4)],['平衡电阻 / Ω',Math.abs(z.delta)<.0001?fm(z.R,1):'—']]}
function circuit(x,x0){
 const X=70+480*x
 return path('M70 164L308 36L550 164H70M70 164V225H283M337 225H550V164',2)+
 dot(310,225,22,paper,2)+mark(310,231,'∿')+mark(70,192,'A')+mark(550,192,'B')+mark(310,25,'D')+
 mark(163,76,'R₁')+mark(453,76,'Rₓ')+line(308,36,X,164,2,'',signal)+dot((X+308)/2,100,17,paper,2)+mark((X+308)/2,106,'T')+dot(X,164,6,signal)+mark(X,190,'C','accent')+mark(161,249,'AC')+mark(452,249,'CB')+line(70,154,70+480*x0,154,1,'4 3',rule)
}
function rotors(u){const z=model.state(S.amount,u);return circuit(z.x,z.x0)}
function bridge(x,x0){return plate('滑线电桥',circuit(x,x0)+mark(310,303,'AC / AB = '+fm(x,4)+'　　R₁ = 100 Ω','accent')+mark(310,339,'检流计 T 示零时读数'))}
function extrapolate(m,j){
 const g=graph('稀溶液示意','√c　/　相对单位','Λ　/　相对单位',0,1,0,1)
 const f=x=>m?2/(1+Math.sqrt(1+80*x*x)):1-.23*x
 return g.draw(g.series(f)+g.point(j/10,f(j/10)),m?'曲线在稀释时明显上弯':'稀区直线的纵截距给出极限值')
}
function geometry(j){
 const l=j===2?260:130,h=j===1?232:116
 return plate('均匀导体',rect(310-l/2,166-h/2,l,h,'url(#hatch)',2)+seq(2,i=>rect(302-l/2+l*i,166-h/2-5,16,h+10,i?signal:ink,1))+
 arrow(310-l/2,305,310+l/2,305)+mark(310,335,'间距 '+(j===2?'2l':'l'))+mark(512,169,j===1?'2A':'A'))
}
function relay(j,n){
 const g=seq(4,k=>dot(102+k*136,165,23,paper,2)+mark(102+k*136,172,'O')+(k===3?'':line(127+k*136,165,210+k*136,165,1.5,'4 6'))+dot(90+k*136,120,10,ink)+line(90+k*136,130,97+k*136,144))
 return plate('水中的质子接力',mark(310,43,j?'HCl　/　电荷可借质子转移传递':'KCl　/　两种离子贡献接近','accent')+(j?g+dot(147+136*n,165,13,signal)+mark(147+136*n,197,'+')+arrow(107,245,514,245)+mark(310,317,'接力示意，未画全部氢原子'):barsInline()))
}
function barsInline(){return mark(120,143,'K⁺')+rect(162,120,294,29,signal,0)+mark(120,220,'Cl⁻')+rect(162,197,305,29,ink,0)+mark(312,304,'73.48　∶　76.31')}
