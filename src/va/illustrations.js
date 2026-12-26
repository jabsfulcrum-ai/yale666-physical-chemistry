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
// Parametric bubble/dew loci. Both endpoints share a computed equilibrium,
// so a guide on one side of the azeotrope never connects to the wrong branch.
const vals=(k,n=180)=>locus(x=>model.at(x,k),n)
function chart(label,xlabel,a,b,ticks=4){
 const X=x=>89+450*x,Y=y=>278-208*(y-a)/(b-a)
 const frame=mark(311,30,label)+arrow(78,286,568,286)+arrow(78,286,78,48)+
 seq(ticks+1,j=>{const v=a+j*(b-a)/ticks,y=Y(v);return line(79,y,541,y,1,'4 5',rule)+mark(67,y+6,String(+v.toFixed(2)),'label','end')})+
 seq(5,j=>line(X(j/4),286,X(j/4),292,1.7)+mark(X(j/4),312,j===0?'A':j===4?'B':j/4))+
 mark(599,310,xlabel,'math','end')
 return {X,Y,frame}
}
function phasePlot(k,x,thermal=false,style='tie',second=null){
 const xy=style==='xy',extreme=Math.abs(k)>1
 const [a,b]=xy?[0,1]:thermal?(extreme?k>0?[320,336]:[326,342]:[326,336]):(extreme?k>0?[56,96]:[44,84]:[58,78])
 const label=xy?'330 K　/　气相组成 y':thermal?'70 kPa　/　温度 T（K）':'330 K　/　总压 p（kPa）'
 const {X,Y,frame}=chart(label,xy?'x':'x, y',a,b),z=model.at(x,k),data=vals(k)
 const v=q=>xy?q.y:thermal?q.T:q.p
 const bubble=curve(data.map(q=>[X(q.x),Y(v(q))]),3.2),dew=curve(data.map(q=>[X(q.y),Y(v(q))]),2.2,ink,'8 5')
 const at=q=>{
  const h=Y(v(q)),u=X(q.x),w=X(q.y)
  return line(u,h,u,286,1.4,'4 4',signal)+(xy?line(u,h,78,h,1.5,'4 4',signal):
   line(u,h,w,h,3,'',signal)+line(w,h,w,286,1.3,'3 4',soft)+dot(w,h,8,paper,2))+
   dot(u,h,5,signal,0)
 }
 let art=frame+(xy?line(X(0),Y(0),X(1),Y(1),2,'7 5',soft):dew)+bubble
 if(xy)art+=line(X(x),Y(x),X(x),Y(z.y),3,'',signal)+dot(X(x),Y(x),4,paper)
 if(style==='slope'){
  const d=Math.min(.12,5/Math.max(.01,Math.abs(z.slope))),l=Math.max(x-d,0),r=Math.min(x+d,1)
  art+=line(X(l),Y(z.p+(l-x)*z.slope),X(r),Y(z.p+(r-x)*z.slope),3.7,'',signal)
 }
 if(second!=null){
  const w=model.at(second,k)
  art+=line(X(w.x),Y(v(w)),X(w.y),Y(v(w)),2,'5 5',soft)+dot(X(w.x),Y(v(w)),4,soft,0)+dot(X(w.y),Y(v(w)),6,paper)
 }
 return plate(label,art+at(z)+mark(310,346,xy?'虚线 y = x　/　橙点为当前平衡对':second!=null?'灰线为升温前　/　橙线为升温后':'实线为液相线　/　虚线为气相线'))
}
function partialPlot(k,x,kind){
 const general=kind==='general',total=kind==='peak',ideal=kind==='ideal',one=kind==='B'
 const label='330 K　/　'+(one?'B 的分压':ideal?'分压与总压':'总压')+'（kPa）'
 const {X,Y,frame}=chart(label,'x',general?58:total?44:0,general?78:total?96:80)
 const z=model.at(x,k),data=vals(k),draw=(fn,c=ink,w=3,d='')=>curve(data.map(q=>[X(q.x),Y(fn(q))]),w,c,d)
 let art=frame
 if(ideal)art+=draw(q=>q.pA,soft,2)+draw(q=>q.pB,signal,2)
 else art+=draw(q=>one?q.x*model.B0:q.ideal,soft,2,'6 5')
 const v=q=>one?q.pB:q.p
 art+=draw(v)
 if(one)art+=line(X(x),Y(z.pB),X(x),Y(x*model.B0),3,'',signal)+dot(X(x),Y(x*model.B0),4,paper)
 if(total)art+=line(X(0),Y(model.P0),X(1),Y(model.P0),1.7,'4 5',signal)+line(X(0),Y(model.B0),X(1),Y(model.B0),1.7,'4 5',signal)
 return plate(label,art+line(X(x),Y(v(z)),X(x),286,1,'3 5',soft)+target(X(x),Y(v(z)))+mark(310,346,ideal?'灰线 A　/　橙线 B　/　粗线为总压':total?'橙虚线标出两个纯组分的饱和蒸气压':'虚线为理想值　/　实线为偏差模型'))
}
function bonds(i,n){
 const d=i?90:147,y=170
 const gap=310-d
 const site=(x,word)=>dot(x,y,48,paper,2)+mark(x,y+7,word,'math')
 return plate('分子间作用示意',mark(310,39,i===2?'氯仿与丙酮　/　氢键示意':'异种分子间作用　/　示意')+
 (i===2?mark(125,y+6,'Cl₃C','math','end')+line(133,y,195,y,2)+mark(219,y+7,'H','math')+line(238,y,358,y,3,'6 7',signal)+mark(380,y+7,'O','math')+line(402,y-4,438,y-4,2)+line(402,y+4,438,y+4,2)+mark(447,y+7,'C(CH₃)₂','math','start')+mark(300,y-28,'氢键','accent'):
 site(gap,'A')+site(310+d,'B')+line(gap+48,y,262+d,y,i?5:2,i?'11 4':'4 9',signal))+
 (n?mark(310,274,i?'较难逸出':'较易逸出','accent'):'')+mark(310,340,'只比较作用强弱，图中距离不按比例'))
}
function families(k,n){
 const data=vals(k)
 return plate('五类平衡图比较',seq(3,j=>{
  const L=28+j*201,X=x=>L+163*x,Y=q=>289-209*(j===0?(q.p-45)/50:j===1?(q.T-320)/22:q.y)
  return mark(L+80,36,['定温　p','定压　T','定温　y'][j])+
   arrow(L-2,290,L+171,290)+arrow(L,291,L,65)+mark(L+82,323,j===2?'x':'x, y','math')+
   (j===2?line(L,289,L+163,80,1.8,'6 4',soft):curve(data.map(q=>[X(q.y),Y(q)]),2,ink,'6 4'))+
   curve(data.map(q=>[X(q.x),Y(q)]),2.7,n===j+1?signal:ink)
 }))
}
function ethanol(i){
 const X=p=>96+2.21*p,Y=w=>275-38*w
 return plate('水的恒沸质量分数',mark(310,32,'水的质量百分数　/　%')+arrow(85,275,567,275)+arrow(85,275,85,51)+
 seq(6,j=>mark(64,Y(j)+6,j)+line(85,Y(j),540,Y(j),1,'3 5',rule))+
 seq(5,j=>mark(X(50*j),304,50*j))+mark(310,346,'压力 p　/　kPa')+
 water.map(([p,w],j)=>j===i?line(X(p),Y(w),X(p),275,2,'4 4',signal)+target(X(p),Y(w)):dot(X(p),Y(w),5)).join(''))
}
function rotors(u){
 const z=model.state(S.amount,u),X=x=>287+277*x,Y=y=>216-162*y
 const particles=(count,left,top,f,w,h)=>seq(count,j=>dot(left+w*((j*.618+.1)%1),top+h*((j*.47+.1)%1),3,((j*17)%count+.5)/count<f?signal:ink,0))
 return rect(30,32,176,187,'url(#hatch)',2)+rect(39,40,158,170,paper,1)+rect(39,121,158,89,rule,0)+line(39,121,197,121,2)+
 particles(40,48,132,z.x,137,67)+particles(40,48,49,z.y,137,60)+mark(119,250,'橙点为 B')+
 arrow(277,225,584,225)+arrow(277,225,277,41)+mark(588,250,'x','math')+mark(254,39,'y','math')+
 line(X(0),Y(0),X(1),Y(1),1.7,'6 5',soft)+curve(locus(x=>[X(x),Y(model.state(S.amount,x).y)],100),3)+target(X(z.x),Y(z.y))+
 mark(423,29,'气相与液相　/　330 K')
}
function measure(z){return [['液相 x',fm(z.x,3)],['气相 y',fm(z.y,3)],['总压 / kPa',fm(z.p)]]}
