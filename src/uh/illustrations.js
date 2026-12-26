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
function measure(z){return [['t / s',fm(z.t,1)],['速度 / mm·s⁻¹',fm(z.speed,4)],['h / mm',fm(z.h)]]}
function rotors(u){const z=model.state(S.amount,u),y=33+1.91*z.h;return rect(148,27,278,201,'none',2)+seq(8,j=>dot(169+33*j,y,2+z.d/6,signal,0))+seq(6,j=>line(429,33+38.2*j,456,33+38.2*j)+mark(498,38+38.2*j,j*20))+mark(305,254,'沉降距离 / mm')}
function forceUH(i){return plate('三力平衡',dot(310,159,51,soft,1)+arrow(310,159,310,299)+arrow(280,159,280,101)+(i?arrow(339,159,339,159-41*i):'')+mark(310,333,'重力')+mark(201,89,'浮力')+mark(436,70,i?'阻力':'阻力为零'))}
function dropUH(i,t){const g=graph('沉降距离','t / s','h / mm',0,300,0,100,3),f=m=>x=>model.state(m,x/300).h;return g.draw(seq(3,m=>g.series(f(m),m===i?signal:ink))+g.point(t,f(i)(t)),'橙线为直径 '+model.state(i,1).d+' μm 的球粒')}
function inverseUH(t){const g=graph('反求半径','t / s','r / μm',350,2000,0,10,3,5),f=x=>Math.sqrt(.0009/(2*x*1320*9.807))*1e6;return g.draw(g.series(f)+g.point(t,f(t)),'固定沉距 100 mm')}
function partsUH(t){return [20,30,50].map((m,j)=>m*Math.min(1,t/[1,4,9][j]))}
function totalUH(t){return partsUH(t).reduce((a,b)=>a+b,0)}
function slopeUH(t){return (t<1?20:0)+(t<4?7.5:0)+(t<9?50/9:0)}
function contribUH(t){return bars('沉到盘上的质量',['粗','中','细'],partsUH(t),50,'累计质量 / mg',2,1)}
function singleUH(t){const g=graph('一档颗粒','t / min','沉降比例',0,10,0,1,5),f=x=>Math.min(x/4,1);return g.draw(g.series(f)+g.point(t,f(t)),'四分钟后本级沉完')}
function massUH(t){const g=graph('切线法','t / min','P / mg',0,10,0,100,5),v=totalUH(t),b=v-t*slopeUH(t);return g.draw(curve([0,1,4,9,10].map(x=>[g.X(x),g.Y(totalUH(x))]))+line(g.X(0),g.Y(b),g.X(t),g.Y(v),3,'',signal)+dot(g.X(0),g.Y(b),5,signal,0)+g.point(t,v),'橙线延至纵轴，截距为 '+fm(b,1)+' mg')}
