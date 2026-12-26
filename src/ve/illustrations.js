// Dimensioned drawings use a common 620 × 360 plate. Orange indicates the quantity being followed.
const ink='currentColor',signal='var(--signal)',paper='var(--paper)',rule='var(--line)',soft='var(--soft)'
const plate=(title,g,h=360)=>svg(620,h,g,`class="en-fig" role="img" aria-label="${title}"`)
const mark=(x,y,t,kind='',anchor='middle')=>txt(x,y,String(t).replace(/([)])[ᵥₜₛₚ]/g,m=>')<tspan dy="5" font-size="70%">'+({'ᵥ':'V','ₜ':'T','ₛ':'S','ₚ':'p'})[m[1]]+'</tspan>'),'en-'+(kind||'label'),anchor)
const focus=(x,y,t,c=signal)=>dot(x,y,16,c,0)+txt(x,y+6,t,'en-id')
const axis=(x,y,x2,y2,labX,labY)=>arrow(x,y,x2,y,1.7)+arrow(x,y,x,y2,1.7)+mark(x2,y+28,labX,'math')+mark(x-16,y2+7,labY,'math','end')
const locus=(fn,n=48)=>Array.from({length:n+1},(_,i)=>fn(i/n))
const string=pts=>pts.map(([x,y])=>x.toFixed(2)+' '+y.toFixed(2)).join('L')
const curve=(pts,w=2,c=ink,d='')=>path('M'+string(pts),w,c,'none',d)
function ladder(items,n){
 return plate('推导路径',seq(4,i=>{
 const y=48+i*86
 return (i?arrow(89,y-58,89,y-24):'')+dot(89,y,21,i===n?signal:paper)+mark(89,y+6,'0'+(i+1))+line(129,y+27,558,y+27,i===n?3:1,'',i===n?signal:rule)+mark(140,y+7,items[i],i===n?'accent':'math','start')
 }))
}
function rotors(u){
 const m=VE.state(S.amount,u),surface=224-m.liq*85,piston=surface-m.vap*85
 return rect(40,24,198,210,'url(#hatch)',2)+rect(52,24,174,200,paper,2)+rect(122,5,34,piston-20,paper,2)+rect(52,piston-12,174,12,ink,1)+
 rect(53,surface,172,224-surface,'url(#hatch)',0)+(m.q>0&&m.q<1?line(53,surface,225,surface,4,'',signal):'')+
 seq(2,g=>{
  const y=g?piston:surface,H=g?surface-piston:224-surface,f=g?m.y:m.x
  return H<15?'':seq(24,j=>dot(64+(j%8)*21,y+H*((Math.floor(j/8)+.5)/3),Math.min(4.5,H/8),((j*13)%24+.5)/24<f?signal:ink,0))
 })+mark(139,253,'示意　/　气相压缩显示','tick')+
 mark(286,43,m.region,'accent','start')+mark(286,83,'甲苯 A　 /　 苯 B','label','start')+
 seq(3,i=>{const h=122+45*i,r=[m.z,m.x,m.y][i];return mark(286,h,['总 z','液 x','气 y'][i],'label','start')+rect(356,h-12,138,10,rule,0)+(r==null?'':rect(356,h-12,138*r,10,signal,0))+mark(592,h,r==null?'—':fm(r,3),'number','end')})
}
const tempPairs=locus(f=>{const t=80.09+30.54*f;return {t,...VE.pair(VE.P,...VE.sat(t))}},90)
function phasePlot(m,T=false,mode='both',n=3){
 const X=z=>74+492*z,Y=v=>T?305-7*(v-75):305-1.85*(v-60)
 const tick=T?[80,90,100,110]:[80,100,120,140,160,180]
 const L=T?tempPairs.map(b=>[X(b.x),Y(b.t)]):locus(x=>[X(x),Y(VE.bubble(x))])
 const G=T?tempPairs.map(b=>[X(b.y),Y(b.t)]):locus(x=>[X(x),Y(VE.dew(x))])
 let g=mark(16,22,T?'t / ℃':'p / kPa','tick','start')+mark(566,22,T?'101.325 kPa　·　拟合示意':'100 ℃　·　理想模型','tick','end')
 g+=tick.map(v=>line(74,Y(v),566,Y(v),1,'4 5',rule)+mark(59,Y(v)+6,v,'tick','end')).join('')+
 seq(6,j=>line(X(j/5),41,X(j/5),305,1,'4 5',rule)+mark(X(j/5),330,j===0?'0 · A':j===5?'B · 1':fm(j/5,1),'tick'))+line(74,305,566,305,1.6)+line(74,305,74,41,1.6)+mark(320,355,'苯的摩尔分数　/　x，z，y','tick')
 const y=Y(T?m.t:m.p),mid=X(m.z)
 if(mode!=='build'||n>1)g+=path('M'+string(L)+'L'+string([...G].reverse())+'Z',0,ink,'url(#hatch)')+curve(L,2.7)
 if(mode!=='build'||n>2)g+=curve(G,2.6,ink,'7 4')
 g+=mark(T?455:152,78,T?'气相':'液相')+mark(T?159:471,282,T?'液相':'气相')
 if(mode==='build'&&n>=1)g+=tempPairs.filter((_,i)=>i%9===0).map(b=>dot(X(b.x),Y(b.t),3,ink)+dot(X(b.y),Y(b.t),3,paper)).join('')
 g+=line(mid,40,mid,304,1.4,'4 6',soft)
 if(m.x!=null&&m.y!=null){
  const x=X(m.x),v=X(m.y)
  g+=line(x,y,v,y,3,'',signal)+line(x,y,x,304,1.2,'4 4',signal)+line(v,y,v,304,1.2,'4 4',signal)
  g+=dot(x,y,6,paper,2)+dot(v,y,6,paper,2)+mark(x-10,y+(T?28:-14),'L','math','end')+mark(v+10,y+(T?-14:28),'G','math','start')
 }
 g+=dot(mid,y,5,signal,1)+mark(mid,43,'M','accent')
 return plate('实线为泡点线，虚线为露点线，橙色为系统点及结线',g)
}
function partialPlot(x,n,p){
 const X=v=>78+486*v,Y=v=>298-1.34*v
 let g=mark(28,23,'p / kPa','tick','start')+mark(560,23,'甲苯 A　/　苯 B　　100 ℃','tick','end')+
 seq(5,j=>mark(61,Y(j*45)+6,j*45,'tick','end')+line(78,Y(j*45),564,Y(j*45),1,'4 5',rule))+
 seq(6,j=>mark(X(j/5),321,fm(j/5,1),'tick'))+mark(320,353,'液相组成　x','tick')+line(78,298,564,298,1.8)+line(78,298,78,43,1.8)+line(X(x),45,X(x),298,1,'5 3')
 const a=VE.A*(1-x),b=VE.B*x
 ;[[VE.A,0,a,'A'],[0,VE.B,b,'B'],[VE.A,VE.B,a+b,'总压']].forEach(([l,r,v,t],i)=>{
  if(i>n&&p===6)return
  const color=i===Math.min(n,2)&&p===6||i===2&&p===7?signal:ink
  g+=line(78,Y(l),564,Y(r),2.8,i===1?'7 4':'',color)+dot(X(x),Y(v),5,color,1)
 })
 return plate('甲苯、苯分压与总压',g+mark(120,242,'甲苯')+(p===7||n>=1?mark(464,134,'苯'):'')+(p===7||n>=2?mark(237,121,'总压','accent'):''))
}
function lever(z,q,x,y,mass=false){
 const a=90,b=530,h=133,r=a+(b-a)*q
 return plate('杠杆与相量',mark(310,28,mass?'质量基准　/　kg':'物质的量基准　/　mol','tick')+
 line(a,h,b,h,5)+path('M'+r+' 137l-15 26h30Z',1,ink,ink)+line(r,46,r,128,1,'3 5',signal)+mark(r,64,'M','accent')+
 mark(a,106,'L','math')+mark(b,106,'G','math')+line(a,h,r,h,5,'',signal)+
 seq(2,i=>{const c=i?b:a,w=i?q:1-q;return line(c,h,c,194,2)+rect(c-43,194,86,90*w,i?signal:ink,0)+mark(c,315,(i?'G  ':'L  ')+fm(w,3),'label')})+
 mark(310,213,'L   '+fm(x,3)+'　  M   '+fm(z,3)+'　  G   '+fm(y,3),'tick')+
 mark(310,260,'LM / LG  =  '+fm(q,3),'math'))
}
function spacePlot(i){
 const Q=(f,x)=>[68+358*x+119*f,302-74*f-VE.bubble(x,...VE.sat(80.09+30.54*f))*.74+8]
 const G=(f,x)=>[Q(f,x)[0],Q(f,x)[1]+.74*(VE.bubble(x,...VE.sat(80.09+30.54*f))-VE.dew(x,...VE.sat(80.09+30.54*f)))]
 let g=arrow(68,302,478,302)+arrow(68,302,68,36)+arrow(68,302,187,228)+mark(495,307,'x','math')+mark(45,45,'p','math')+mark(204,239,'T','math')
 for(let j=10;j>=0;j--){
  const f=j/10
  g+=curve(locus(x=>Q(f,x)),1.6,ink)+curve(locus(x=>G(f,x)),1,soft,'4 3')
 }
 g+=seq(11,j=>curve(locus(f=>Q(f,j/10)),1,soft))
 if(i===1)g+=curve(locus(x=>Q((100-80.09)/30.54,x)),4,signal)+curve(locus(x=>G((100-80.09)/30.54,x)),3,signal,'5 3')
 if(i===2)g+=['x','y'].map(k=>curve(tempPairs.map(m=>[Q((m.t-80.09)/30.54,m[k])[0],310-74*(m.t-80.09)/30.54-.74*VE.P]),3,signal,k==='x'?'':'5 3')).join('')
 return plate('温度、压力、组成空间与截线',g+mark(310,346,['泡点面和露点面　/　示意','等温切面　/　100 ℃','等压切面　/　101.325 kPa'][i],'tick'))
}
