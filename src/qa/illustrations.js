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
function measure(z){return [['P₁',fm(z.p1,4)],['P₂',fm(z.p2,4)],['⟨E⟩',fm(z.mean,4)]]}
function rotors(u){
 const z=model.state(S.amount,u),x=88+154*Math.cos(z.theta),y=210-154*Math.sin(z.theta)
 return path('M88 56A154 154 0 0 1 242 210',1.5,rule)+arrow(88,210,275,210)+arrow(88,210,88,23)+mark(62,25,'|c₂|')+mark(256,240,'|c₁|')+
 line(x,y,x,210,1,'4 4')+line(x,y,88,y,1,'4 4')+line(88,210,x,y,4,'',signal)+dot(x,y,6,ink,0)+
 seq(2,j=>mark(385,84+92*j,'E = '+(j?4:1))+rect(446,65+92*j,132,25)+rect(446,65+92*j,132*(j?z.p2:z.p1),25,j?signal:ink,0))+
 mark(456,235,'相对相位　'+['0','π/2','π'][S.amount])
}
function distribution(i,u){
 const z=model.state(i,u)
 return plate('可能结果与期望值',line(84,250,543,250,2)+seq(2,j=>{const x=145+335*j,p=j?z.p2:z.p1
 return line(x,250,x,250-176*p,14,'',ink)+mark(x,230-176*p,fm(p*100,1)+'%')+mark(x,282,j?'4':'1')})+
 dot(145+335*z.p2,250,8,signal,0)+mark(310,325,'橙点是期望值　'+fm(z.mean,3),'accent'))
}
function phaseDisk(i){
 const a=i*Math.PI/2,x=211+104*Math.cos(a),y=172-104*Math.sin(a)
 return plate('模为一的相位因子',dot(211,172,104,'none',1)+arrow(60,172,362,172)+arrow(211,315,211,25)+mark(380,179,'Re')+mark(180,33,'Im')+
 line(211,172,x,y,4,'',signal)+dot(x,y,6,ink,0)+mark(488,157,['1','i','−1'][i],'accent')+mark(488,203,'模长 = 1'))
}
function probability(u){
 const f=x=>2*Math.sin(Math.PI*x)**2,g=graph('概率密度','x','ρ',0,1,0,2)
 return g.draw(seq(80,j=>{let x=(j+.5)*u/80;return rect(g.X(x),g.Y(f(x)),432*u/80,g.Y(0)-g.Y(f(x)),soft,0)})+g.series(f)+g.point(u,f(u)),'阴影面积为区间概率')
}
function operatorTest(i){
 const g=graph('作用前与作用后','x','函数值',-1,1,-2,2)
 return g.draw(g.series(x=>x*x)+g.series([x=>x**3,x=>2*x,x=>2][i],signal),'橙线是输出，输入是 x²')
}
function eigenWave(i){const n=i+1,g=graph('零边界条件','x','函数值',0,1,-1.2,1.2)
 return g.draw(g.series(x=>Math.sin(n*Math.PI*x),signal),'作用负二阶导后，函数整体乘以 '+n*n+'π²')}
