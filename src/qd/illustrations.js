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
function measure(z){return [['第一臂 / d',fm(z.r1,3)],['第二臂 / d',fm(z.r2,3)],['相对惯量',fm(z.I,3)]]}
function balance(i,u){
 const z=model.state(i,u),c=Math.cos(z.phi),s=Math.sin(z.phi),P=x=>[173+122*c*x,131-122*s*x],a=P(-z.r1),b=P(z.r2)
 return dot(173,131,111,'none',1)+seq(36,j=>{let t=j*Math.PI/18,r=j%3?106:101;return line(173+r*Math.cos(t),131+r*Math.sin(t),173+111*Math.cos(t),131+111*Math.sin(t),1)})+
 line(...a,...b,5)+dot(...a,10,ink,1)+dot(...b,10*Math.cbrt(z.m2),signal,1)+dot(173,131,5,paper,2)+
 mark(452,48,'质量比　1 ∶ '+z.m2)+line(331,123,571,123,4)+dot(331,123,10,ink)+dot(571,123,10*Math.cbrt(z.m2),signal)+
 path('M'+(331+240*z.r1)+' 123l-12 23h24Z',2,ink,paper)+mark(451,184,'左臂　'+fm(z.r1,3)+' d')+mark(451,222,'右臂　'+fm(z.r2,3)+' d')
}
function rotors(u){return balance(S.amount,u)}
function rotorPlate(i){return plate('相对位置与质心','<g transform="translate(0 40)">'+balance(i,.08)+'</g>'+mark(310,337,'圆心是质心，右边是同一根连杆的展开图'))}
function orient(th,phi){
 const p=th*Math.PI/180,f=phi*Math.PI/180,r=144*Math.sin(p),x=293+r*Math.cos(f),y=180+44*Math.sin(p)*Math.sin(f),h=y-144*Math.cos(p)
 return plate('球坐标',arrow(293,275,293,19)+mark(266,27,'z')+arrow(75,180,544,180)+mark(557,171,'x')+arrow(293,180,293,311)+mark(271,308,'y')+
 curve(locus(t=>[293+r*Math.cos(2*Math.PI*t),180+44*Math.sin(p)*Math.sin(2*Math.PI*t)]),1.4,rule,'5 5')+
 line(293,180,x,y,2,'3 3')+line(x,y,x,h,2,'3 3')+line(293,180,x,h,4,'',signal)+dot(x,h,7,ink,0)+mark(310,347,'θ = '+th+'°　　φ = '+phi+'°'))
}
function levels(j,inertia=1){
 const e=k=>k*(k+1)/inertia,y=k=>288-e(k)*11
 return plate('转子能级',arrow(81,289,81,26)+mark(51,38,'E')+seq(5,k=>line(87,y(k),363,y(k),k===j?4:1.6,'',k===j?signal:ink)+mark(387,y(k)+5,k))+
 mark(397,28,'J')+mark(504,108,'J = '+j)+mark(504,157,'E = '+fm(e(j),2),'accent')+mark(504,202,'g = '+(2*j+1))+mark(310,337,'能量单位为 ℏ² 除以两倍参考惯量'))
}
function harmonic(j,m){
 const g=graph('单位立体角上的密度','极角 θ / °','4π × 密度',0,180,0,5,6,5)
 const F=t=>{const v=Math.cos(t*Math.PI/180)**2
 return [1,[3*v,1.5*(1-v)][m],[1.25*(3*v-1)**2,7.5*v*(1-v),1.875*(1-v)**2][m]][j]}
 return g.draw(g.series(F,signal),'J = '+j+'　磁量子数绝对值为 '+m+'　密度与方位角无关')
}
