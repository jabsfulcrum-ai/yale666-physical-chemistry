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
function measure(z){return [['位移 / cm',fm(z.x*100)],['势能 / mJ',fm(z.U*1000)],['动能 / mJ',fm(z.T*1000)]]}
function rotors(u){
 const z=model.state(S.amount,u),x=343+1530*z.x
 return seq(3,j=>line(190+j*153,23,190+j*153,167,1,'4 5',rule)+mark(190+j*153,186,['−A','0','+A'][j]))+
 line(38,131,585,131,3)+line(42,38,42,130,6)+curve(locus(t=>[42+(x-83)*t,94+16*Math.sin(22*Math.PI*t)],300),2)+
 rect(x-41,57,82,73,soft,2)+mark(x,101,z.m+' kg')+line(343,40,x,40,4,'',signal)+
 mark(60,230,'势能')+rect(100,212,z.U*22400,24,signal,0)+rect(100+z.U*22400,212,z.T*22400,24,ink,0)+mark(581,230,'动能')
}
function osc(u,m=1){
 const g=graph('一个周期','t / s','x / cm',0,Math.PI*Math.sqrt(m),-10,10),f=t=>10*Math.sin(2*t/Math.sqrt(m)),t=u*Math.PI*Math.sqrt(m)
 return g.draw(g.series(f)+g.point(t,f(t)),'振幅为 10 cm，周期为 '+fm(Math.PI*Math.sqrt(m),3)+' s')
}
function herm(v,x){
 let h=1,r=2*x
 for(let j=1;j<v;j++)[h,r]=[r,2*x*r-2*j*h]
 return v?r:1
}
function psiV(v,x){return herm(v,x)*Math.exp(-x*x/2)/Math.sqrt(Math.sqrt(Math.PI)*2**v*[1,1,2,6,24][v])}
function spectrum(v,mode=0){
 const a=Math.sqrt(2*v+1),E=v+.5,g=graph('谐振子','ξ',mode===1?'ψ':mode===2?'概率密度':'E / hν₀',-4,4,mode===1?-1:0,mode?1:5,8,mode?4:5)
 const pic=mode?g.series(x=>psiV(v,x)**mode,signal)+line(g.X(-4),g.Y(0),g.X(4),g.Y(0)):curve(locus(t=>{let x=(2*t-1)*Math.sqrt(10);return [g.X(x),g.Y(x*x/2)]}))+seq(5,j=>line(g.X(-4),g.Y(j+.5),g.X(4),g.Y(j+.5),v===j?3:1,'',v===j?signal:rule))
 return g.draw(pic+[-a,a].map(x=>line(g.X(x),g.Y(mode?1:E),g.X(x),264,1.5,'5 4',ink)).join(''),'v = '+v+'　虚线标出两侧的经典转折点')
}
