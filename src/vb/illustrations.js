// Dimensioned drawings use a common 620 × 360 plate. Orange indicates the quantity being followed.
const ink='currentColor',signal='var(--signal)',paper='var(--paper)',rule='var(--line)',soft='var(--soft)'
const plate=(title,g,h=360)=>svg(620,h,g,`class="en-fig" role="img" aria-label="${title}"`)
const mark=(x,y,t,kind='',anchor='middle')=>txt(x,y,String(t).replace(/([)])[ᵥₜₛₚ]/g,m=>')<tspan dy="5" font-size="70%">'+({'ᵥ':'V','ₜ':'T','ₛ':'S','ₚ':'p'})[m[1]]+'</tspan>'),'en-'+(kind||'label'),anchor)
const focus=(x,y,t,c=signal)=>dot(x,y,16,c,0)+txt(x,y+6,t,'en-id')
const axis=(x,y,x2,y2,labX,labY)=>arrow(x,y,x2,y,1.7)+arrow(x,y,x,y2,1.7)+mark(588,y+25,labX,'math')+mark(73,34,labY,'math','end')
const locus=(fn,n=48)=>Array.from({length:n+1},(_,i)=>fn(i/n))
const string=pts=>pts.map(([x,y])=>x.toFixed(2)+' '+y.toFixed(2)).join('L')
const tint=(g,c=signal)=>'<g style="color:'+c+'">'+g+'</g>'
const flow=(x,y,X,Y,on=true)=>tint(arrow(x,y,X,Y,on?3.2:1.8),on?signal:ink)
const framed=(x,y,w,s,on=false)=>rect(x-w/2,y-20,w,40,paper,on?2.8:1.6,on?signal:ink)+mark(x,y+7,s,on?'accent':'label')
function rotors(u){
 const {x,y,z,beta}=model.state(S.amount,u)
 const X=t=>312+268*t,Y=t=>210-163*t
 const tracks=seq(5,i=>{
  const h=55+36*i
  return line(70,h,215,h,5,'',i===2?signal:ink)+seq(5,j=>dot(86+27*j,h,3,paper,0))+flow(98,h-7,98,h-31)+flow(177,h-30,177,h-6,false)
 })
 return rect(61,16,161,218,'url(#hatch)',2)+rect(69,17,145,216,paper,1)+tracks+
 flow(8,121,64,121,false)+mark(30,110,'z','math')+mark(138,254,'气升　液降')+
 arrow(312,210,601,210)+arrow(312,210,312,26)+mark(596,239,'x','math')+mark(286,42,'y','math')+
 seq(5,j=>line(X(j/4),211,X(j/4),218))+line(X(0),Y(0),X(1),Y(1),1.6,'7 5',soft)+
 curve(locus(t=>[X(t),Y(model.vapor(t))]),3)+line(X(x),Y(y),X(x),210,2,'4 4',signal)+line(312,Y(y),X(x),Y(y),2,'4 4',signal)+target(X(x),Y(y))+
 mark(458,23,'单级平衡　/　z = '+fm(z,2))+mark(449,254,'β = '+fm(beta,3),'accent')
}
function measure(z){return [['气相占比 β',fm(z.beta,3)],['液相 x',fm(z.x,3)],['气相 y',fm(z.y,3)]]}
function trajectory(side,n,first,again=.5,which=0){
 const {ll,gg}=model.stages(first.z,first.beta,again),ls=side==='L',initial=side==='M',group=ls?ll:gg
 const X=x=>74+406*x,Y=t=>297-(t-66)*6.76
 let g=mark(314,24,'定压　/　B 的摩尔分数','label')+arrow(74,297,506,297)+arrow(74,297,74,38)+mark(535,306,'x, y','math')+mark(37,30,'°C','math')
 g+=seq(4,j=>line(74,Y(70+10*j),480,Y(70+10*j),1,'3 4',rule)+mark(62,Y(70+10*j)+6,70+10*j,'tick','end'))
 g+=seq(5,j=>line(X(j/4),297,X(j/4),304,1.6)+mark(X(j/4),324,['A','0.25','0.50','0.75','B'][j],'tick'))
 g+=curve(locus(t=>[X(t),Y(model.bubble(t))],96),2.5)+curve(locus(t=>[X(t),Y(model.dew(t))],96),2.5,ink,'7 4')
 
 g+=line(128,346,168,346,2.4)+mark(181,352,'泡点线','label','start')+line(323,346,363,346,2.4,'7 4')+mark(376,352,'露点线','label','start')
 const degree=initial?1:Math.max(1,n)
 const start=X(first.z)
 if(initial)g+=dot(start,Y(67),5,signal,0)+mark(start+17,Y(67),'a','math')
 for(let j=0;j<degree;j++){
  const {x,y,t,z}=group[j],h=Y(t),prev=j?Y(group[j-1].t):Y(67),fresh=j===degree-1
  if(j||initial&&n>=1)g+=line(X(z),prev,X(z),h,2.1,'4 3',fresh?signal:ink)
  if(initial&&n===0)continue
  if(!initial||n>=2)g+=line(X(x),h,X(y),h,3,'',fresh?signal:ink)+dot(X(x),h,4.3,paper)+dot(X(y),h,4.3,paper)
  g+=dot(X(z),h,3.7,fresh?signal:ink,0)
  if(fresh&&(!initial||n>=2)){
   const q=initial?[z,x,y][which]:n===0?z:ls?x:y
   g+=line(X(q),h,X(q),297,1.6,'4 5',signal)+target(X(q),h)
  }
 }
 g+=rect(390,53,68,29,paper,0)+mark(424,75,'气相')+rect(87,225,65,29,paper,0)+mark(120,247,'液相')
 const a=group[degree-1]
 const subscript=['₁','₂','₃'][degree-1]+(side==='G'&&degree>1?'′':'')
 const labels=['M','L','G'].map(l=>l+subscript)
 const j=initial?(n<2?0:which):n===0?0:ls?1:2
 g+=seq(3,i=>mark(559,63+80*i,labels[i],i===j?'accent':'label')+mark(559,97+80*i,initial&&n<2&&i>0?'—':fm([a.z,a.x,a.y][i],3),i===j?'accent':'tick'))
 return plate('恒压温度组成图，实线为泡点线，虚线为露点线',g)
}
function relation(f,x,desc,az=false){
 const X=t=>83+327*t,Y=t=>287-239*t,y=f(x)
 let g=mark(303,25,desc)+arrow(83,287,438,287)+arrow(83,287,83,34)+mark(456,296,'x','math')+mark(53,21,'y','math')
 g+=seq(5,i=>line(X(i/4),287,X(i/4),294)+mark(X(i/4),315,fm(i/4,2),'tick')+line(77,Y(i/4),83,Y(i/4))+mark(68,Y(i/4)+5,fm(i/4,2),'tick','end'))
 g+=line(83,287,410,48,1.6,'6 6',soft)+curve(locus(t=>[X(t),Y(f(t))],96),3)
 if(az)g+=line(X(.6),287,X(.6),Y(.6),1.5,'5 6',ink)+dot(X(.6),Y(.6),6,paper,2)
 g+=line(X(x),Y(y),X(x),287,1.6,'3 5',signal)+line(83,Y(y),X(x),Y(y),1.6,'3 5',signal)+target(X(x),Y(y))
 g+=mark(520,98,'液相 x')+mark(520,132,fm(x,3),'number')+mark(520,192,'气相 y')+mark(520,226,fm(y,3),'accent')
 g+=mark(300,351,az?'恒沸组成　x = y = 0.60':'虚线　y = x','label')
 return plate('气相组成对液相组成',g)
}
function splitBar(title,A,B,fa,fb,tagA,tagB){
 const row=(y,label,a,b)=>{
  const w=389*a/(a+b)
  return mark(49,y+6,label,'label','start')+rect(170,y-18,389,36,'none',1.3)+rect(170,y-18,w,36,ink,0)+rect(170+w,y-18,389-w,36,signal,0)+mark(170,y+50,fm(a,3),'number','start')+mark(559,y+50,fm(b,3),'accent','end')
 }
 return plate(title,mark(314,35,title)+row(101,'总量',A,B)+row(225,'其中的 B',fa,fb)+rect(114,316,15,15,ink,0)+mark(146,330,tagA,'label','start')+rect(334,316,15,15,signal,0)+mark(366,330,tagB,'label','start'))
}
function fractions(f,r,n){
 const {gg}=model.stages(f.z,f.beta,r)
 let g=mark(310,29,'留下的蒸气　/　B 的纯度与回收率')+mark(140,71,'原料')+mark(270,71,'第 1 次')+mark(400,71,'第 2 次')+mark(530,71,'第 3 次')
 const vals=[f.z,...gg.map(s=>s.y)],rec=[1,...gg.map((s,i)=>f.beta*r**i*s.y/f.z)]
 g+=seq(5,j=>line(106,284-j*47,596,284-j*47,1,'3 4',rule)+mark(93,289-j*47,j*25+'%','tick','end'))
 g+=seq(n+1,j=>rect(116+j*130,284-188*vals[j],22,188*vals[j],signal,0)+rect(144+j*130,284-188*rec[j],22,188*rec[j],ink,0))
 return plate('末股蒸气纯度和回收率比较',g+rect(132,316,15,15,signal,0)+mark(161,330,'纯度','label','start')+rect(334,316,15,15,ink,0)+mark(366,330,'回收率','label','start'))
}
function tower(i,n){
 let g=rect(230,63,133,220,'url(#hatch)',2)+rect(238,64,117,218,paper,1)+seq(5,j=>line(238,106+36*j,355,106+36*j,3))
 g+=flow(76,175,230,175,n===0)+mark(129,158,'原料')
 g+=seq(5,j=>flow(270,100+36*j,270,76+36*j,i!==1)+flow(319,76+36*j,319,100+36*j,i!==0))
 g+=path('M268 63V31H410M529 31H560V88H363M268 283V326H410M510 326H560V269H363',2)
 g+=framed(468,31,121,'冷凝器',n===2)+framed(468,326,121,'再沸器',n===3)
 g+=flow(448,88,364,88,n===2)+flow(555,269,364,269,n===3)+flow(560,88,606,88,n===2)+flow(268,326,80,326,n===3)
 g+=mark(576,72,'塔顶')+mark(470,119,'回流液')+mark(481,228,'蒸气')+mark(120,309,'塔底')
 g+=mark(128,87,'上冷','accent')+mark(128,267,'下热','accent')
 return plate('带冷凝器、回流及再沸器的精馏塔示意图',g)
}
const curve=(pts,w=2,c=ink,d='')=>path('M'+string(pts),w,c,'none',d)
