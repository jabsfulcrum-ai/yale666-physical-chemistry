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
// Distances and tangents use identical scales in physical data coordinates.
function traceG(x,i=0,pair=null){
 const a=RE.at(i,x),q=a.q,X=t=>62+t*488,Y=g=>287-91*g,Z=t=>Y(RE.at(i,t).g)
 const tangent=(v,c)=>{
  const z=RE.at(i,v),s=z.slope,dx=Math.min(.17,.43/Math.max(.001,Math.abs(s)))
  const l=Math.max(.008,v-dx),r=Math.min(.99,v+dx)
  return line(X(l),Y(z.g+(l-v)*s),X(r),Y(z.g+(r-v)*s),3,'',c)+line(X(v),Z(v),X(v),288,1.6,'4 4',c)+dot(X(v),Z(v),6,c,1)
 }
 return axis(62,287,584,40,'ξ','G')+mark(312,24,'G − Gmin　/　kJ')+
 seq(3,k=>line(63,Y(k),555,Y(k),1,'3 5',rule)+mark(43,Y(k)+6,k,'math'))+
 curve(locus(u=>{let v=.05+.9*u;return [X(v),Z(v)]},110),3)+
 seq(3,k=>mark(X(.1+.4*k),321,fm(.1+.4*k,1),'math'))+
 line(X(q),277,X(q),300,2,'',signal)+
 tangent(x,signal)+(pair!=null?tangent(pair,signal):'')+
 mark(313,353,'反应进度　/　mol')
}
const gChart=(x,i=0,v=null)=>plate('反应进度与吉布斯函数曲线',traceG(x,i,v))
const rotors=u=>'<g transform="translate(86 0) scale(.72)">'+traceG(RE.state(S.amount,u).x,S.amount)+'</g>'
function localSlope(h){
 const X=x=>75+(x-.19)*5900,Y=g=>248-(g-.278)*900
 const x=.2,z=RE.at(0,x),g=t=>RE.at(0,t).g,g2=g(x+h)
 return plate('局部放大的切线和割线',axis(75,295,581,43,'ξ','G')+
 mark(316,24,'左端 ξ = 0.20 mol')+curve(locus(t=>[X(.19+t*.08),Y(g(.19+t*.08))]),2.5)+
 line(X(x),Y(z.g),X(.268),Y(z.g+.068*z.slope),3,'',signal)+
 line(X(x),Y(z.g),X(.268),Y(z.g+.068*(g2-z.g)/h),2,'5 4')+
 dot(X(x+h),Y(g2),6,ink,0)+dot(X(x),Y(z.g),6,signal,0)+
 line(X(x+h),Y(g2),X(x+h),295,1,'3 4')+
 mark(480,73,'虚线　割线')+mark(480,111,'橙线　切线','accent')+mark(310,337,'Δξ = '+fm(h*1000,0)+' mmol'))
}
function amountPlot(a,b,label){
 return plate('反应物减少与产物增加',seq(2,j=>{
  const y=97+j*142,val=j?b:a
  return mark(55,y+6,j?'B':'A','math')+line(96,y,550,y,13,'',rule)+
   (val?line(96,y,96+454*val,y,13,'',j?signal:ink):'')+
   mark(310,y-36,fm(val,3)+' mol',j?'accent':'math')
 })+mark(310,335,label))
}
function straight(s){
 return plate('常斜率假设',axis(71,292,565,44,'ξ','G')+line(92,167+s*101,533,167-s*101,3,'',signal)+
 mark(311,34,'假设　μ 不随组成变')+mark(312,341,s?'斜率恒为 '+fm(s,0)+' kJ/mol':'斜率处处为零'))
}
function potentials(x){
 const X=u=>63+487*u,Y=v=>120-23*v,z=RE.at(0,x)
 return plate('两种化学势随进度的变化',axis(63,304,576,33,'ξ','μ')+
 line(63,120,550,120,1.2,'5 5',soft)+line(X(x),38,X(x),303,1.6,'4 4',soft)+
 ['muA','muB'].map((key,j)=>curve(locus(t=>{let z=RE.state(0,t);return [X(z.x),Y(z[key])]},100),2.7,j?signal:ink)+dot(X(x),Y(z[key]),6,j?signal:ink)).join('')+
 mark(155,46,'反应物 A')+mark(465,46,'产物 B','accent')+mark(308,342,'ξ = '+fm(x)+' mol'))
}
