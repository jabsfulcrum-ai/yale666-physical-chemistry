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
function measure(z){return [['T / K',fm(z.T,1)],['ΔG‡ / kJ每mol',z.G],['k / s⁻¹',z.k.toExponential(2)]]}
function rotors(u){
 const z=model.state(S.amount,u),x=86+450*u,y=l=>207-15*(3+l)
 return seq(3,j=>curve(locus(t=>[86+450*t,y(model.state(j,t).lg)]),j===S.amount?3:1.5,j===S.amount?signal:ink)+mark(566,y(model.state(j,1).lg)+5,60+j*10,'unit'))+line(86,208,536,208)+line(x,208,x,y(z.lg),1,'3 3')+dot(x,y(z.lg),6,signal)+mark(310,31,'lg k = '+fm(z.lg,3)+'　/　ΔG‡ 单位 kJ/mol')+mark(310,247,'280 K　　　　　　　　　400 K')
}
function rateI(t,b){const g=graph('单分子艾林式','T / K','lg (k / s⁻¹)',280,400,-3,7),f=x=>model.state((b-60)/10,(x-280)/120).lg;return g.draw(g.series(f)+g.point(t,f(t)),'ΔG‡ = '+b+' kJ/mol')}
function atomsI(x,y,w=228,t=0){
 return line(x,y,310,165,2,t===1||t===3?'5 6':'')+line(310,165,310+w,165,2,t===2||t===3?'':'5 6')+
 [[x,y],[310,165],[310+w,165]].map(([a,b],j)=>dot(a,b,20,j===1?signal:paper)+mark(a,b+6,'ABC'[j])).join('')
}
function geomI(i){return plate('三原子构型',atomsI(133,i?165:66,135,2)+mark(270,126,i?'180°':'θ','accent')+mark(310,295,'由两段距离和夹角确定相对位置'))}
function pathI(i){return plate('路径',mark(310,40,['反应物','相互靠近','过渡构型','旧键断开','产物'][i])+atomsI([71,145,202,220,225][i],165,[85,90,108,165,239][i],i<2?3:i===2?1:0)+mark(310,292,'沿途 A、B 靠近，B、C 分离','unit'))}
function stretchI(i){return plate('两种运动',atomsI(186,165,124,1)+arrow(182,110,135,110,2)+arrow(436,110,i?389:483,110,2)+mark(310,277,i?'一边缩短，另一边伸长':'两边同时伸长'))}
