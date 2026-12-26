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
function rotors(u){
 const z=model.state(S.amount,u)
 const bath=(x,metal,v)=>path('M'+x+' 85v122h201V85',3)+rect(x+2,118,197,87,'url(#hatch)',0)+rect(x+30,85,17-7*v,97,ink,1)+rect(x+151,85,14+7*v,97,signal,1)+mark(x+38,70,'+')+mark(x+158,70,'−')+mark(x+100,239,metal+'   '+fm(v,3)+' mol')+mark(x+99,152,metal==='Ag'?'Ag⁺':'Cu²⁺','accent')+arrow(x+69,166,x+138,166)
 return line(78,83,78,29,2)+line(78,29,300,29,2)+line(300,13,300,45,3)+line(316,20,316,38,3)+line(316,29,537,29,2)+line(537,29,537,83,2)+path('M198 85V45H418V85',2)+arrow(360,45,269,45)+mark(310,71,'e⁻')+bath(40,'Ag',z.ag)+bath(380,'Cu',z.cu)
}
function deposits(q,j){
 const g=graph('两槽串联','电量 / F','析出量 / mol',0,1,0,1)
 return g.draw(g.series(x=>x,j?ink:signal,j?2:3.8)+g.series(x=>x/2,j?signal:ink,j?3.8:2)+g.point(q,j?q/2:q)+mark(393,87,'Ag',j?'label':'accent')+mark(494,200,'Cu',j?'accent':'label'),'银 '+fm(q,3)+' mol　　铜 '+fm(q/2,3)+' mol')
}
function cellArt(i,n,mode=0){
 const el=!!i,left=el?'氧气':'氢气',right=el?'氢气':'氧气'
 const contact=(x,l)=>rect(x-14,119,28,147,l?signal:ink,1)+mark(x,105,(l?'阳极 ':'阴极 ')+(l===el?'＋':'−'),l?'accent':'label')
 return plate('酸性介质中的氢氧电极',path('M107 136V290H513V136',3)+rect(109,169,402,119,'url(#hatch)',0)+line(109,169,511,169)+path('M167 116V46H265M355 46H450V116',2)+rect(265,20,90,48,paper,2)+mark(310,50,el?'电源':'负载')+contact(167,true)+contact(450,false)+arrow(185,46,240,46)+arrow(370,46,429,46)+mark(220,34,'e⁻')+mark(401,34,'e⁻')+mark(231,199,left)+mark(389,199,right)+arrow(248,249,375,249)+mark(311,237,'H⁺','accent')+mark(310,327,[el?'输入电功':'输出电功','阳极氧化，阴极还原',el?'水分解':'生成水',el?'电解池':'原电池'][n]))
}
function conduction(i,n){
 const y=168
 return plate('电荷载体',mark(310,45,['金属导线','电解质溶液','阴极界面'][i],'accent')+rect(70,87,480,175,i===2?'url(#hatch)':paper,2)+
 (i===2?rect(408,88,141,173,ink,1)+mark(153,y,'Ag⁺')+arrow(177,y,374,y)+dot(388,y,14,signal)+mark(316,142,'Ag','accent')+mark(305,232,'离子得到电子'):seq(6,j=>{const x=111+76*j;return dot(x,y-35,19,i?signal:ink,0)+txt(x,y-29,i?'+':'−','en-id')+(i?dot(x,y+46,19,ink,0)+txt(x,y+52,'−','en-id'):'')})+(i?arrow(115,169,507,169)+arrow(507,246,115,246):arrow(110,207,504,207)))+mark(310,318,['电子的运动方向与电流相反','两种离子对电流的贡献方向相同','Ag⁺ + e⁻ → Ag'][i]))
}
function electrodePair(i,n){
 const half=(x,left)=>{
  const active=left?n%2===0:n%2===1
  return rect(x-108,69,216,220,paper,1)+mark(x,109,left?'阳极　氧化':'阴极　还原',active?'accent':'label')+
   rect(x-22,139,44,89,active?signal:ink,1)+mark(x,265,left?(i?'水失电子':'氢气失电子'):(i?'氢离子得电子':'氧气得电子'))+
   (n>=2?mark(x,47,(left===!!i)?'正极 ＋':'负极 −','accent'):'')
 }
 return plate('阳极和阴极',half(163,true)+half(457,false)+arrow(202,177,414,177)+mark(310,158,'电子经外电路')+mark(310,335,n>=2?'按电势比较高低':'按电极反应命名'))
}
function halfCell(i,n){
 const a=i?'H₂O → ½O₂ + 2H⁺ + 2e⁻':'H₂ → 2H⁺ + 2e⁻'
 const b=i?'2H⁺ + 2e⁻ → H₂':'½O₂ + 2H⁺ + 2e⁻ → H₂O'
 return plate('两个半反应相加',mark(310,39,'酸性介质','accent')+mark(90,104,'阳极')+mark(348,104,a,'math')+
 (n>0?mark(90,177,'阴极')+mark(348,177,b,'math')+mark(39,177,'+')+line(58,213,560,213,2):'')+
 (n>=2?mark(310,254,'两边各有 2H⁺ 和 2e⁻','accent'):'')+
 (n===3?mark(310,318,i?'H₂O → H₂ + ½ O₂':'H₂ + ½ O₂ → H₂O','math'):''))
}
