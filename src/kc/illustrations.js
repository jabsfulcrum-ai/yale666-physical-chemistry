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
function measure(z){return [['总压 / kPa',fm(z.p)],['分压 / kPa',fm(z.pA)],['拟合 R²',fm(z.r2,5)]]}
const pkc=[84.25,75.55,71.51,67.01,61.53,56.47,51.55,46.45,42.29,36.61,31.13],tkc=[0,8.02,12.18,17.30,24.55,33,42.5,55.08,68.05,90.05,119]
function rotors(u){
 const z=model.state(S.amount,u)
 return seq(11,j=>{const x=62+49*j,y=206-1.95*pkc[j];return line(x,y,x,206,16,'',z.i===j?signal:ink)+mark(x,229,j,'unit')})+mark(310,23,'分压 / kPa　　　横轴为测点序号')
}
function regKC(x,y){
 const avg=a=>a.reduce((v,w)=>v+w)/a.length,dx=avg(x),dy=avg(y),s=avg(x.map((v,j)=>(v-dx)*(y[j]-dy)))/avg(x.map(v=>(v-dx)**2))
 return {s,f:t=>dy+s*(t-dx)}
}
function fitKC(i,n=11){
 const x=tkc.slice(0,n),y=pkc.slice(0,n).map(p=>[p,Math.sqrt(p),Math.log(p),100/p][i])
 const a=regKC(x,y),g=graph('二聚反应','时间 / min',['pA','√pA','ln pA','100/pA'][i],0,n===11?120:18,[15,4,3,1][i],[90,10,5,3.5][i],3,5)
 return g.draw(g.series(a.f)+seq(n,j=>dot(g.X(x[j]),g.Y(y[j]),4,signal,0)),'分压按 kPa 取数，斜率 '+fm(a.s,6))
}
const halfdataKC=[[84.25,80,76,72,68,65,62],[68.59,72.59,77,81.99,87.40,91.43,95.17]]
function halfKC(i){
 const [x,y]=halfdataKC.map(a=>a.map(Math.log)),a=regKC(x,y),g=graph('半衰期法','ln(pA₀/kPa)','ln(t₁/₂/min)',4.1,4.5,4.1,4.7,4,3)
 return g.draw(g.series(a.f)+seq(7,j=>dot(g.X(x[j]),g.Y(y[j]),i===j?6:4,i===j?signal:ink,0)),'原书七组读数　斜率 '+fm(a.s,4))
}
