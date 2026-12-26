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
function measure(z){return [['t / s',fm(z.t,2)],['D / μm²·s⁻¹',fm(z.D,3)],['单轴 / μm',fm(z.rms,3)]]}
function rotors(u){const z=model.state(S.amount,u),j=Math.round(79*u);return rect(111,8,398,222,'none',1)+seq(j+1,l=>dot(317+7*z.path[l][0],142-7*z.path[l][1],l===j?6:2.6,l===j?signal:ink,0))+mark(310,256,'离散采样　'+(j+1)+' / 80')}
function trackUC(m,u){const z=model.state(m,u),j=Math.round(79*u),p=z.path.slice(0,j+1).map(([x,y])=>[301+8*x,186-8*y]);return plate('采样位置',curve(p)+dot(...p[0],5,ink,0)+dot(...p.at(-1),6,signal,0)+mark(310,329,'半径 '+z.r+' nm，橙点为末次采样'))}
function rmsUC(t,m){const g=graph('单轴均方根位移','t / s','μm',0,10,0,15,5,3),f=x=>Math.sqrt(2*model.state(m,1).D*x);return g.draw(g.series(f)+g.point(t,f(t)),'相同粒径下，位移尺度随时间的平方根增大')}
function goldUC(i){const g=graph('金溶胶','时间 / s','位移 / μm',0,9,0,9,3,3),x=[1.48,2.96,4.44,5.92,7.4,8.8],a=i?[1.4,2.3,2.9,3.6,4,4.5]:[3.1,4.5,5.3,6.4,7,7.8],b=i?[1.7,2.4,2.9,3.4,3.8,4.2]:[3.2,4.4,5.4,6.2,6.9,7.6];return g.draw(curve(x.map((t,j)=>[g.X(t),g.Y(b[j])]))+seq(6,j=>dot(g.X(x[j]),g.Y(a[j]),4,signal,0)),'橙点为实验值，折线连接理论值')}
function massUC(i){return bars('粒子质量比',['25 nm','50 nm','100 nm'],[1,8,64],64,'以首档为 1',0,i)}
function profileUC(m,x){const g=graph('等温沉降分布','无量纲高度','C / C₀',0,2,0,m<0?8:1),f=t=>Math.exp(-m*t);return g.draw(g.series(f)+g.point(x,f(x)),'橙点为指定高度处的浓度比')}
function constUC(x){const g=graph('等温氧气柱','高度差 / km','分压比',0,10,0,1,5),f=t=>Math.exp(-32*9.81*t/(8.314*298.15));return g.draw(g.series(f)+g.point(x/1000,f(x/1000)),'25 ℃，无对流的平衡模型')}
