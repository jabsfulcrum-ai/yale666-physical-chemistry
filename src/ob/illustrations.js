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
 return diagram(u,z.h,80,'温升 ΔT / K','橙色示意温升',x=>model.state(S.amount,x).h,'输入电能　0 → 600 J')
}
function measure(z){return [['输入 / J',fm(z.E,1)],['温升 / K',fm(z.dT,3)],['初温 / K','298.15']]}
function calib(E,m){
 const g=graph('标定曲线','输入电能 E / J','温升 ΔT / K',0,600,0,6,4,3)
 const f=(x,j)=>model.state(j,x/600).dT
 return g.draw(seq(3,j=>g.series(x=>f(x,j),j===m?signal:soft,j===m?3.5:1.5,j===m?'':'6 4'))+g.point(E,f(E,m)),'从陡到缓　空杯、甲、乙　/　橙线为'+modes[m])
}
function allocation(E,m,loss=0){
 const T=(1-loss)*model.state(m,E/600).dT
 return bars('能量分配',['空杯','样品','流失','输入'],[100*T,m*100*T,E*loss,E],Math.max(1,E),'能量 / J',2)
}
function boundary(i,n){
 const outer=i?signal:ink,inner=i?ink:signal
 return plate('边界与能量',rect(166,72,300,222,'url(#hatch)',3,outer)+rect(180,84,272,196,paper,2,outer)+
 rect(196,142,240,120,rule,3,inner)+path('M 48 107 H 223 L 234 93 L 256 121 L 278 93 L 300 121 L 322 93 L 333 107 H 564',3)+
 mark(102,84,'电源')+mark(302,60,'电热丝')+seq(3,j=>arrow(264+j*52,129,264+j*52,185,2))+mark(316,231,'样品')+
 mark(310,331,i?'橙线圈住装置和样品':'橙线只圈住样品','accent'))
}
function questions(i,n){
 let g=mark(310,30,['加热水','冷热接触','反应方向'][i])
 if(i<2){
  for(let j=0;j<(i?2:1);j++){
   const x=i?66+j*280:211,temp=i?(j===0?1-.12*n:.2+.12*n):.25+n*.21
   g+=path('M '+x+' 70 v 195 h 200 v -195',4)+rect(x+5,138,190,120,rule,0)+
    rect(x+89,76,22,151,paper,2)+dot(x+100,233,18,signal,1)+line(x+100,228,x+100,223-133*temp,9,'',signal)+
    seq(12,k=>line(x+116,85+k*11,x+(k%3?126:136),85+k*11,1))+
    mark(x+100,302,i?j?'较冷':'较热':'温度上升','accent')
  }
  if(i===1)g+=arrow(272,182,341,182,3)
  else g+=arrow(75,202,208,202,3)+mark(131,174,'电能')
 }else{
  g+=arrow(95,270,561,270)+arrow(95,270,95,74)+mark(310,313,'反应进度　/　示意')+mark(83,61,'G','math')+
   curve(locus(v=>[102+434*v,212-298*(v-.65)**2]),3)+target(102+434*.65,212)+mark(382,161,'定温定压下的最低点')
 }
 return plate('判断主线',g)
}
function assumptions(i,n){
 const g=graph('假设检验','时间　/　示意','温升　/　示意',0,1,0,1)
 const f=t=>i===0? .85*t*t:i===1?Math.log(1+1.5*t)*.77:.85*(1-Math.exp(-1.5*t))/1.5
 return g.draw(g.series(t=>.85*t,ink,2,'6 5')+(n>=2?g.series(f,signal):''),n>=2?['橙线表示局部温度计的响应滞后','橙线表示热容随温度上升而增加','橙线表示热损失随温差增加'][i]:'虚线表示恒功率下的理想模型')
}
