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
const table710=[['HCl',1,'H₂、Cl₂',1.31,1.37],['HNO₃',1,'H₂、O₂',1.69,1.23],['H₂SO₄',.5,'H₂、O₂',1.67,1.23],['NaOH',1,'H₂、O₂',1.69,1.23],['CdSO₄',.5,'Cd、O₂',2.03,1.26],['NiCl₂',.5,'Ni、Cl₂',1.85,1.64]]
function measure(z){return [['外加 / V',fm(z.V,3)],['槽电流 / mA',fm(z.I,2)],['电阻 / Ω',String(z.R)]]}
function vessel(I,water){
 return path('M120 84V226H497V84M190 189V35H292M326 35H430V189')+line(292,13,292,57,3)+line(326,23,326,47,5)+mark(258,24,'+')+mark(361,24,'−')+line(120,121,497,121)+
 seq(2,j=>rect(181+j*240,85,18,107,ink)+seq(Math.floor(I*(j&&water?2:1)/6),k=>dot(218+j*170+(k%3)*9,188-(k*17)%60,3,'none',1))+
 mark(188+240*j,254,j?'H₂':water?'O₂':'Cl₂'))+mark(310,161,water?'电解水':'盐酸')
}
function rotors(u){return vessel(model.state(S.amount,u).I,true)}
function backEMF(i){return plate('两种相反方向',vessel(i?0:42,false)+(i?arrow(215,300,405,300):arrow(405,300,215,300))+mark(310,341,i?'原电池正向电动势':'外加电压'))}
function circuit(i){
 return plate('接线',path('M100 220V54H268M344 54H520V220M100 126H267M344 126H406V220M100 220H263M347 220H439')+
 rect(268,32,76,44)+mark(306,61,'电源')+line(439,220,451,220)+dot(485,220,34,i?signal:paper)+mark(485,227,'G')+
 dot(306,126,38,i?paper:signal)+mark(306,133,'V')+rect(263,196,84,48)+mark(305,226,'槽')+mark(310,315,i?'电流计与槽串联':'电压表跨接在槽两端'))
}
function onset(i,x){
 const g=graph('扫描曲线','V / V','I / mA',0,2.5,0,60,5,3)
 return g.draw(seq(3,j=>g.series(t=>model.state(j,t/2.5).I,j===i?signal:rule,j===i?4:1.5))+g.point(x,model.state(i,x/2.5).I)+mark(g.X(1.67)-8,248,'D'),'外推截距 1.67 V　/　R = '+modes[i])
}
