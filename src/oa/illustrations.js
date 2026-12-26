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
function diagram(u,ratio,total,title,cap,fn,xaxis){
 const X=x=>289+259*x,Y=y=>205-155*y
 return rect(30,29,178,188,'url(#hatch)',2)+rect(39,38,160,170,paper,1)+
 seq(total,j=>dot(50+138*((j*.618+.1)%1),48+151*((j*.47+.1)%1),3,((j*17)%80+.5)/80<ratio?signal:ink,0))+
 mark(119,249,cap)+arrow(276,214,580,214)+arrow(276,214,276,41)+
 mark(424,248,xaxis,'unit')+curve(locus(x=>[X(x),Y(fn(x))],100),3)+target(X(u),Y(fn(u)))+mark(423,25,title)
}
function rotors(u){
 const z=model.state(S.amount,u)
 return diagram(u,z.x,80,'B 的摩尔分数','橙点为 B',x=>model.state(S.amount,x).x,'时间　0 → 100 s')
}
function measure(z){return [['时间 / s',fm(z.t,1)],['B 的占比',fm(100*z.x,2)+'%'],['A 的占比',fm(100*(1-z.x),2)+'%']]}
function conversion(t,n){
 const g=graph('A ⇌ B','时间 t / s','B 的摩尔分数',0,100,0,1)
 let a=line(g.X(0),g.Y(.75),g.X(100),g.Y(.75),2,'6 4',soft)
 for(const m of [0,2,1]){
  const f=s=>model.state(m,s/100).x
  a+=g.series(f,m===1?signal:ink,m===2?2:3,m===2?'4 6':'')+g.point(t,f(t))
 }
 return g.draw(a,'橙实线为加倍，黑白实线为原速，点线为减半')
}
function rates(t){
 const g=graph('正逆反应','时间 t / s','归一化速率 / s⁻¹',0,100,0,.032,4,4)
 const f=s=>.03*(1-model.state(0,s/100).x),r=s=>.01*model.state(0,s/100).x
 return g.draw(g.series(f,signal)+g.series(r,ink,2,'6 4')+g.point(t,f(t))+g.point(t,r(t)),'实线为正向，虚线为逆向')
}
function levels(i,n){
 const y=214-54*i
 return plate('两个能级',mark(310,32,'允许跃迁　/　能级差示意')+arrow(61,300,61,60)+mark(40,56,'E','math')+
 line(110,y,535,y,3,'',signal)+line(110,291,535,291,3)+mark(128,y-16,'高能级','label','start')+mark(128,322,'低能级','label','start')+
 arrow(356,283,356,y+8,3)+mark(398,(291+y)/2+6,'ΔE','math')+
 curve(locus(x=>[87+235*x,246-12*Math.sin(2*Math.PI*x*4*(i+1))],150),2,n?signal:soft)+mark(445,326,'光子能量 hν','accent'))
}
function populations(x){
 const F=q=>q<.75?'趋向 B':q>.75?'趋向 A':'已平衡'
 return plate('反应方向',mark(310,37,'理想混合物　/　A ⇌ B')+
 seq(80,j=>dot(91+(j%16)*29,74+Math.floor(j/16)*30,8,((j*17)%80+.5)/80<x?signal:ink,0))+
 line(68,255,550,255,3)+mark(68,285,'纯 A')+mark(550,285,'纯 B')+line(429.5,222,429.5,278,2,'5 3')+
 target(68+482*x,255)+mark(310,332,'平衡位置 0.75　/　'+F(x),'accent'))
}
function industry(i,n){
 const vessel=path('M 176 79 V 269 Q 176 296 203 296 H 417 Q 444 296 444 269 V 79',5)
 let art=''
 if(i===0)art=path('M 218 64 H 402 L 446 186 L 400 292 H 220 L 174 186 Z',4,ink,'url(#hatch)')+
 path('M 236 82 H 384 L 424 186 L 384 274 H 236 L 196 186 Z',1,ink,paper)+
 seq(6,j=>seq(6,k=>dot(245+k*26+(j%2)*5,108+24*j,9,j<n+1?signal:ink,0)))+
 line(220,250,400,250,9,'',signal)+arrow(416,251,520,251)+arrow(309,25,309,96)+mark(528,224,'金属')
 if(i===1)art=vessel+rect(182,163,256,111,rule,0)+rect(223,94,32,156,ink,0)+rect(365,94,32,156,signal,0)+
 path('M 239 94 V 53 H 281 M 339 53 H 381 V 94',3)+dot(310,53,28,paper)+mark(310,60,'V','math')+
 line(310,131,310,293,2,'4 4')+seq(5,j=>arrow(267,174+j*22,351,174+j*22,1.3))+mark(123,194,'负极')+mark(492,194,'正极')
 if(i===2)art=vessel+rect(180,125,260,143,rule,0)+seq(60,j=>{
 const moving=j<12*n
 return dot(moving?195+(j*43)%233:219+(j%12)*16,moving?137+(j*67)%103:280-Math.floor(j/12)*12,4.5,moving?signal:ink,0)})+
 path('M 336 219 V 57 H 478',3)+arrow(478,57,525,57)+mark(509,100,'取样')
 return plate('工业过程示意',art+mark(310,335,['矿石冶炼','电池开路电压','晶体溶解示意'][i],'accent'))
}
function historyArt(i,n){
 const g=seq(3,j=>{const x=127+j*183;return (j===0?'':line(x-139,172,x-44,172,2,'4 4'))+
 dot(x,172,41,j===i?signal:paper,2)+mark(x,178,['热功','微观','交流'][j])+
 mark(x,251,['蒸汽机','分子运动论','学术期刊'][j],i===j?'accent':'label')})
 return plate('学科形成的条件',mark(310,46,'十九世纪后半叶')+g+mark(310,327,n===3?'1887　/　《物理化学杂志》创刊':'生产实践　×　理论发展　×　学术交流','accent'))
}
function quadrants(i,n){
 const a=['平衡组成','反应速率','能级跃迁','分布与平均']
 return plate('四种观测方式',seq(4,j=>{
 const x=45+(j%2)*276,y=18+Math.floor(j/2)*169,c=i===j?signal:ink
 const body=[
 seq(24,k=>dot(x+48+(k%8)*23,y+30+Math.floor(k/8)*23,5,k%4?c:soft,0)),
 curve(locus(v=>[x+26+198*v,y+94-73*(1-Math.exp(-v*5))]),3,c),
 line(x+45,y+29,x+200,y+29,3,'',c)+line(x+45,y+90,x+200,y+90,3,'',c)+arrow(x+122,y+82,x+122,y+34),
 seq(13,k=>{const h=73*Math.exp(-((k-6)**2)/11);return rect(x+30+k*15,y+99-h,11,h,c,0)})][j]
 return rect(x,y,252,148,'none',j===i?3:1,c)+body+mark(x+126,y+132,a[j],i===j?'accent':'label')
 }))
}
