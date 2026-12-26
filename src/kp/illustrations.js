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
function measure(z){return [['θ₀ / °',z.center],['角度 / °',fm(z.angle,1)],['相对强度',fm(z.intensity,5)]]}
function intP(x,c){return Math.exp(-.5*((x-c)/20)**2)}
function rotors(u){
 const z=model.state(S.amount,u),x=90+440*u,y=220-156*z.intensity
 return mark(310,28,'散射峰 '+z.center+'°　/　探测角 '+fm(z.angle,1)+'°')+line(90,220,530,220)+curve(locus(t=>[90+440*t,220-156*intP(180*t,z.center)],90),3)+line(x,220,x,y,2,'',signal)+dot(x,y,6,signal)+seq(5,j=>mark(90+110*j,250,45*j+'°','unit'))
}
function angleP(c,x){
 const g=graph('峰位 '+c+'°','散射角 / °','相对强度',0,180,0,1)
 return g.draw(g.series(t=>intP(t,c))+g.point(x,intP(x,c)),'演示高斯分布，σ = 20°')
}
function pairP(i,t){
 const q=.5,w=i%2?(t>.5?1-t:t)*(i<2?.74:.43):t
 const s=Math.max(0,1-w/q),r=Math.max(0,(w-q)/(1-q))
 return [1+2.6*s+.11*r*Math.sin(31*Math.PI*t),1+2.6*r+.11*s*Math.cos(28*Math.PI*t)]
}
function mapP(i,t){
 const g=graph('轨迹 '+(i+1),'r<tspan dy="4" font-size="70%">AB</tspan>','r<tspan dy="4" font-size="70%">BC</tspan>',0,4,0,4),point=s=>{let [x,y]=pairP(i,s);return [g.X(x),g.Y(y)]}
 return g.draw(seq(4,j=>{const a=.46+.18*j;return curve(locus(t=>[g.X(a+(3.7-a)*t**4),g.Y(a+(3.7-a)*(1-t)**4)]),1,rule)})+dot(g.X(i<2?1:2.05),g.Y(i<2?1.9:1),15,'none',1,'3 4')+curve(locus(point,200),1.4,ink,'4 3')+curve(locus(s=>point(s*t),200),2.5,signal)+dot(...point(t),6,signal,0),'核间距为相对值，橙色为已走过的部分')
}
function clockP(i,t){
 const g=graph('反应轨迹','相对时间','核间距',0,1,0,4),a=pairP(i,t)
 return g.draw(g.series(x=>pairP(i,x)[0],signal)+g.series(x=>pairP(i,x)[1])+line(g.X(t),g.Y(0),g.X(t),g.Y(4),1,'3 4')+dot(g.X(t),g.Y(a[0]),5,signal)+dot(g.X(t),g.Y(a[1]),5,ink),'橙色 AB，深色 BC，两条曲线共用时间轴')
}
