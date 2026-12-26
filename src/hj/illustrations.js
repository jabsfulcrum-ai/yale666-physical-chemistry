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
function columns(title,names,vals,places=2,activeIndex=-1){
 const h=205/vals.length,g=156/Math.max(...vals.map(Math.abs),.001)
 return plate(title,mark(310,43,title)+line(291,74,291,288,1.4)+mark(291,315,'0','math')+
 seq(vals.length,j=>{
  const y=79+h*(j+.5),v=vals[j]*g
  return mark(53,y+7,names[j],'label')+rect(125,y-13,332,26,'none',1,rule)+rect(291+Math.min(0,v),y-13,Math.abs(v),26,j===activeIndex||activeIndex<0&&j===vals.length-1?signal:ink,0)+mark(537,y+7,fm(vals[j],places),'math')
 }))
}
function graph(title,xmin,xmax,x,fn,label,dec=2,extra=null){
 const X=t=>113+(t-xmin)*434/(xmax-xmin),all=locus(v=>fn(xmin+(xmax-xmin)*v),100)
 if(extra)all.push(...locus(v=>extra(xmin+(xmax-xmin)*v),100))
 const max=Math.max(...all,0),min=Math.min(...all,0),Y=y=>261-(y-min)*172/(max-min||1)
 const trace=f=>locus(v=>[X(xmin+v*(xmax-xmin)),Y(f(xmin+v*(xmax-xmin)))],100)
 return plate(title,mark(310,35,title)+line(113,65,113,287,1.6)+line(113,Y(0),566,Y(0),1.4)+mark(99,Y(min)+7,fm(min,dec),'math','end')+(max===min?'':mark(99,Y(max)+7,fm(max,dec),'math','end'))+(extra?curve(trace(extra),2,ink,'6 5'):'')+curve(trace(fn),3)+line(X(x),Y(fn(x)),X(x),283,1.8,'4 3',signal)+dot(X(x),Y(fn(x)),7,signal,1)+mark(113,305,xmin,'math')+mark(547,305,xmax,'math')+mark(309,342,label+'　'+Number(x.toFixed(3))+'　→　'+fm(fn(x),dec),'accent'))
}
function cycle(top,left,right,via,down,across,n){
 return plate('焓变路径',rect(167,26,286,63,paper,2)+mark(310,64,top)+rect(12,255,242,63,paper,2)+rect(367,255,241,63,paper,2)+mark(133,294,left)+mark(487,294,right)+arrow(223,91,121,249,2)+arrow(397,91,501,249,2)+arrow(256,286,364,286,2)+mark(138,161,via,n===0?'accent':'math','end')+mark(485,161,down,n===1?'accent':'math','start')+mark(310,263,across,n>1?'accent':'math'))
}
function rotors(u){
 const {a,b,v,data}=LAB.state(S.amount,u)
 const h=LAB.piston?157*v:92+39*v
 return rect(44,26,179,199,'url(#hatch)',2)+rect(54,26,159,188,paper,2)+rect(55,214-h,157,h,'url(#hatch)',0)+
 (LAB.piston?rect(113,3,41,201-h,paper,2)+rect(54,201-h,159,13,ink,1):rect(52,22,163,13,ink,1)+rect(132,7,5,163,ink,1)+rect(133-56*Math.abs(Math.cos(18*u)),168,112*Math.abs(Math.cos(18*u)),7,signal,0))+
 seq(27,j=>dot(64+(j%9)*17,214-h*(.2+.25*Math.floor(j/9)+.1*Math.sin(j+u*18)),3,ink,0))+
 seq(21,j=>line(223,214-j*8,232+(j%5===0?10:0),214-j*8))+mark(134,252,MODES[S.amount])+
 [a,b].map((v,j)=>mark(339+j*164,48,LAB.scale[j])+rect(316+j*164,64,46,140,'none',1)+rect(316+j*164,204-140*v,46,140*v,j?signal:ink,0)+mark(339+j*164,239,fm(data[j?2:LAB.first],LAB.digits),'math')).join('')
}
function workPlot(type,x,compress=false){
 const X=v=>129+(v-1)*181,Y=p=>290-70*p
 const l=compress?x:1,r=compress?3:x
 const eq=curve(locus(t=>[X(1+2*t),Y(3/(1+2*t))]),2,ink,'6 4')
 const splits=type===1?[l,...(l<1.5&&1.5<r?[1.5]:[]),r]:[l,r]
 const trace=type===2?locus(t=>[X(l+t*(r-l)),Y(3/(l+t*(r-l)))],90):splits.slice(1).flatMap((right,j)=>{
  let left=splits[j],q=type===0?(compress?3:1):compress?(right<=1.5?3:2):(right<=1.5?2:1)
  return [[X(left),Y(q)],[X(right),Y(q)]]
 })
 const a=trace[compress?0:trace.length-1]
 return plate('外压与体积',mark(310,29,compress?'等温压缩　 /　 从右到左':'等温膨胀　 /　 从左到右')+axis(86,290,573,59,'V/V₀','p/p₀')+
 [1,2,3].map(t=>line(87,Y(t),530,Y(t),1,'2 4',rule)+mark(68,Y(t)+6,t)+mark(X(t),314,t)).join('')+
 path('M'+X(l)+' 290L'+string(trace)+'L'+X(r)+' 290Z',0,ink,'url(#hatch)')+eq+curve(trace,4,signal)+dot(...a,6,signal,0)+mark(310,347,'实线为外压　 /　 虚线为平衡等温线'))
}
