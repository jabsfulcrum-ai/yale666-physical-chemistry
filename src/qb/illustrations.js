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
function measure(z){return [['箱宽比',fm(z.L,2)],['相对能量',fm(z.E,3)],['向上能隙',fm(z.gap,3)]]}
function boxTrace(n,L,amp=1){
 const x=t=>87+226*L*t,f=t=>amp*Math.sin(n*Math.PI*t),w=226*L
 return seq(2,j=>{const y=j?229:78
 return line(84,y,568,y,1,'3 5',rule)+mark(47,y,j?'ρ':'ψ')+
 curve(locus(t=>[x(t),y-(j?85*f(t)**2/L:53*f(t)/Math.sqrt(L))],180),3,j?signal:ink)})+
 line(87,16,87,232,3)+line(x(1),16,x(1),232,3)+mark(87,255,'0')+mark(x(1),255,'a')+
 seq(Math.ceil(n)-1,j=>{const a=x((j+1)/n);return line(a,78,a,228,1,'3 5')+dot(a,78,5,signal,0)+dot(a,229,5,ink,0)})
}
function rotors(u){const z=model.state(S.amount,u);return boxTrace(z.n,z.L)}
function trace(n,L=2,amp=1){return plate('波函数和概率密度','<g transform="translate(0 21)">'+boxTrace(n,L,amp)+'</g>'+mark(310,327,'上排 ψ　下排 ρ　半波数 '+n))}
function level(n,L){
 return plate('能级与间距',arrow(80,301,80,28)+mark(46,44,'E')+seq(4,j=>{let y=300-16*(j+1)**2/L**2
 return line(79,y,345,y,j+1===n?5:2,'',j+1===n?signal:ink)})+mark(468,92,'n = '+n)+mark(468,155,'E = '+fm(n*n/L**2,3),'accent')+mark(468,215,'ΔE = '+fm((2*n+1)/L**2,3))+mark(310,338,'以参考箱的基态能量为单位'))
}
function cube(v){
 const p=(x,y,z)=>[180+192*x+84*y,273-46*y-176*z]
 return plate('三个方向的驻波',seq(3,j=>seq(4,b=>{const a=[b%2,b>>1];a.splice(j,0,0);let c=a.slice();c[j]=1
 return line(...p(...a),...p(...c),1.6,'',rule)})+curve(locus(t=>{const a=[0,0,0];a[j]=t;const [x,y]=p(...a),s=25*Math.sin(Math.PI*v[j]*t);return j===2?[x-s,y]:[x,y-s]},100),3,j===v.indexOf(2)?signal:ink))+
 mark(402,283,'x')+mark(275,207,'y')+mark(156,85,'z')+mark(310,328,'量子数　( '+v.join(' , ')+' )'))
}
function octant(r){
 const p=(x,y)=>[110+230*x/r,279-230*y/r]
 return plate('正八分球的截面',arrow(110,279,410,279)+arrow(110,279,110,25)+mark(438,285,'n₁')+mark(78,32,'n₂')+
 curve(locus(t=>p(r*Math.cos(t*Math.PI/2),r*Math.sin(t*Math.PI/2))),3,signal)+seq(10,a=>seq(10,b=>(a+1)**2+(b+1)**2+1<=r*r?dot(...p(a+1,b+1),4,ink,0):''))+
 mark(478,119,'n₃ = 1')+mark(478,170,'r = '+r)+mark(310,333,'固定第三个量子数，只计正整数点'))
}
