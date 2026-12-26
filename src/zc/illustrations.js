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
function measure(z){return [['A / B',z.M+' / '+(z.N-z.M)],['单项概率',z.P<.00001?z.P.toExponential(3):fm(z.P,7)],['与峰值比',z.P/z.B<.0001?(z.P/z.B).toExponential(2):fm(z.P/z.B,5)]]}
function binC(N,M){
 let b=1
 for(let k=1;k<=Math.min(M,N-M);k++)b=b*(N-k+1)/k
 return Math.round(b)
}
function lawC(N,M){return binC(N,M)/2**N}
function windowC(N,d){
 let w=0
 for(let m=0;m<=N;m++)if(Math.abs(m/N-.5)<=d+1e-9)w+=lawC(N,m)
 return w
}
function histC(N,M,short=false,band=-1){
 const B=lawC(N,N/2),w=468/(N+1)
 const art=mark(310,27,'N = '+N+'　/　'+(band<0?'橙色标出所选项':'橙色合计 '+fm(100*windowC(N,band),4)+'%'),'accent')+
 seq(N+1,j=>{const h=151*lawC(N,j)/B;return rect(77+j*w,206-h,w*.88,h,(band<0?M===j:Math.abs(j/N-.5)<=band+1e-9)?signal:ink,0)})+
 arrow(73,206,565,206)+arrow(71,206,71,39)+mark(54,51,'P','math')+mark(77+w*.45,233,'0')+mark(310,233,'M = '+N/2)+mark(541-w*.45,233,N)
 return short?art:plate('二项分布','<g transform="translate(0 39)">'+art+'</g>'+mark(310,327,'各栏高度按该组的最大概率缩放','unit'))
}
function rotors(u){const z=model.state(S.amount,u);return histC(z.N,z.M,true)}
function columnsC(j){
 const list=['111','003','030','300','012','021','102','120','201','210']
 return plate('三振子十种微态',mark(310,42,'每种微态的概率都是十分之一','accent')+
 list.map((a,k)=>{
  const x=79+52*k,sel=(k===0?0:k<4?1:2)===j
  return rect(x-20,91,40,154,sel?signal:paper,1)+seq(3,t=>mark(x,t*48+126,a[t]))
 }).join('')+seq(3,t=>mark(30,t*48+126,'ABC'[t]))+seq(3,t=>{const x=[79,183,417][t],w=[43,150,306][t];return line(x-w/2,259,x+w/2,259,2)+mark(x,289,['Ⅰ','Ⅱ','Ⅲ'][t])})+mark(310,337,'同一组内的各列属于同一个分布','unit'))
}
function relativeC(j){
 const g=graph('按峰高归一','M / N','P / P<tspan dy="4" font-size="70%">B</tspan>',0,1,0,1)
 return g.draw([10,20,100].map((N,k)=>{
  const pts=Array.from({length:N+1},(_,a)=>[g.X(a/N),g.Y(lawC(N,a)/lawC(N,N/2))])
  return curve(pts,k===j?3:1.3,k===j?signal:ink,k===j?'':'4 4')+(j===k&&k<2?pts.map(([x,y])=>dot(x,y,3,signal,0)).join(''):'')
 }).join(''),'橙线 N = '+[10,20,100][j]+'　/　连线只帮助比较离散点')
}
