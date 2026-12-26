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
 const z=SH.state(S.amount,u),x=45+z.v*2.05
 return line(45,42,439,42,2)+seq(20,i=>line(45+i*20.5,42,45+i*20.5,i%5?34:25))+
 dot(x,42,6,signal)+rect(45,65,394,126,'none',3)+rect(x,65,11,126,ink)+rect(x+11,119,474-x,18,'url(#hatch)',2)+
 rect(45,187-50*z.alpha,x-45,50*z.alpha,'url(#hatch)',1)+
 seq(12,j=>dot(57+(x-70)*(j%4)/3,86+27*Math.floor(j/4),5,[paper,signal,ink][j%3===2&&j<12*z.inert?2:j%2]))+
 mark(223,233,'V = '+fm(z.v,2)+' L','math')+
 mark(525,55,'p / kPa','math')+mark(525,96,fm(z.p,2),'accent')+mark(525,192,'α','math')+mark(525,229,fm(z.alpha,4),'accent')
}
function chart(name,xlab,ylab,x0,x1,y0,y1,f,marks=[],datum=null,xi=0,yi=1){
 const X=x=>87+451*(x-x0)/(x1-x0),Y=y=>285-221*(y-y0)/(y1-y0)
 return plate(name,mark(310,32,ylab,'math')+seq(6,i=>{
  const x=x0+(x1-x0)*i/5
  return line(X(x),54,X(x),285,1,'4 5',rule)+mark(X(x),309,fm(x,xi),'tick')
 })+seq(5,i=>{
  const y=y0+(y1-y0)*i/4
  return line(87,Y(y),538,Y(y),1,'4 5',rule)+mark(75,Y(y)+6,fm(y,yi),'tick','end')
 })+arrow(87,285,87,45)+arrow(87,285,563,285)+mark(310,350,xlab)+
 (datum==null?'':line(87,Y(datum),538,Y(datum),1.7,'6 6'))+
 curve(locus(t=>{const x=x0+(x1-x0)*t;return [X(x),Y(f(x))]}),3,signal)+
 marks.map(([x,y])=>dot(X(x),Y(y),6,ink)).join(''))
}
function methPlot(p){return chart('甲烷转化率随总压变化','p / kPa','α　　773.15 K',40,205,.2,.5,t=>SH.methane(t),[[p,SH.methane(p)]],null,0,2)}
function inertPlot(m){return chart('恒压加入惰性气体','惰性气体加入量 / mol','α　　101.325 kPa',0,2,.28,.48,t=>SH.methane(101.325,t),[[m,SH.methane(101.325,m)]],null,1,2)}
function nhPlot(i){
 const X=r=>71+81*r,Y=y=>243-830*y,pts=SH.ratios.map((r,j)=>[X(r),Y(SH.table[j])])
 return plate('教材表 5.5.1 与合成氨曲线',mark(310,28,'NH₃　/　平衡体积分数')+
 seq(5,j=>line(71,Y(j*.05),564,Y(j*.05),1,'3 5',rule)+mark(61,Y(j*.05)+6,fm(j*.05,2),'tick','end'))+
 arrow(71,243,71,36)+arrow(71,243,580,243)+mark(593,250,'r','math')+
 seq(7,j=>mark(X(j),268,j,'tick'))+curve(pts,2)+
 pts.map(([x,y],j)=>dot(x,y,j===i?8:4,j===i?signal:ink)).join('')+
 line(5,282,614,282,1)+mark(21,308,'r','math')+mark(21,345,'y','math')+
 seq(8,j=>mark(82+j*71,308,['⅓','½',1,2,3,4,5,6][j],j===i?'accent':'tick')+mark(82+j*71,345,fm(SH.table[j],3),j===i?'accent':'tick')))
}
function optPlot(r){return chart('合成氨理想气体计算','r = n₀(H₂) / n₀(N₂)','y(NH₃)　　理想模型',.2,6,0,.24,x=>SH.ammonia(x).y,[[r,SH.ammonia(r).y]],null,2,2)}
