// Dimensioned drawings use a common 620 × 360 plate. Orange indicates the quantity being followed.
const ink='currentColor',signal='var(--signal)',paper='var(--paper)',rule='var(--line)',soft='var(--soft)'
const plate=(title,g,h=360)=>svg(620,h,g,`class="en-fig" role="img" aria-label="${title}"`)
const mark=(x,y,t,kind='',anchor='middle')=>txt(x,y,t,'en-'+(kind||'label'),anchor)
const focus=(x,y,t,c=signal)=>dot(x,y,16,c,0)+txt(x,y+6,t,'en-id')
const axis=(x,y,x2,y2,labX,labY)=>arrow(x,y,x2,y,1.7)+arrow(x,y,x,y2,1.7)+mark(x2,y+28,labX,'math')+mark(x-16,y2+7,labY,'math','end')
const locus=(fn,n=48)=>Array.from({length:n+1},(_,i)=>fn(i/n))
const string=pts=>pts.map(([x,y])=>x.toFixed(2)+' '+y.toFixed(2)).join('L')
const curve=(pts,w=2,c=ink,d='')=>path('M'+string(pts),w,c,'none',d)
const fillArea=(pts,fill='url(#hatch)')=>path('M'+string(pts)+'Z',0,ink,fill)
function tip(a,b,col=signal,r=7){
 const h=Math.atan2(b[1]-a[1],b[0]-a[0])
 return `<path d="M -${r} -${r*.64} L ${r} 0 -${r} ${r*.64} Z" transform="translate(${b.join(' ')}) rotate(${180*h/Math.PI})" fill="${col}"/>`
}

function rotors(u){
 return seq(12,j=>{
  const x=106+j%4*136,y=47+Math.floor(j/4)*84
  return dot(x,y,40,'none',1,'3 4')+`<g transform="rotate(${-180*TD.spin(j,S.flip,u)} ${x} ${y})">${line(x-25,y,x+25,y,5)+dot(x-21,y,16,ink)+dot(x+21,y,16,signal,0)+txt(x-21,y+6,'N','en-id')+txt(x+21,y+6,'O','en-id')}</g>`
 })
}
function stairs(n){
 const pts=[[74,302],[215,247],[215,192],[382,149],[382,69],[542,39]]
 return plate('规定熵曲线',axis(74,302,570,27,'T','S')+seq(5,j=>{
 const [x,y]=pts[j],[X,Y]=pts[j+1],c=j<=n?signal:ink
 return (x===X?line(x,y,X,Y,4,'',c):curve(locus(u=>[x+(X-x)*u,y+(Y-y)*(j?Math.log1p(u)/Math.LN2:u*u*(3-2*u))]),3,c))+
 mark(x===X?x-40:(x+X)/2,x===X?(y+Y)/2+5:(y+Y)/2-24,['固','熔化','液','汽化','气'][j])})+
 [215,382].map((x,j)=>line(x,j?149:247,x,302,1,'4 5')+mark(x,335,j?'Tᵦ':'Tf','math')).join('')+target(...pts[Math.min(n+1,5)]))
}
function cycle(n,T){
 const edge=(a,k)=>'<g style="color:'+(n===k?signal:ink)+'">'+arrow(...a,2.4,k?'6 4':'')+'</g>'
 return plate('反应变温路径',edge([204,92,407,92],0)+edge([123,129,123,230],1)+edge([204,269,407,269],2)+edge([489,230,489,129],3)+
 mark(306,56,'ΔᵣS°ₘ(T)','math')+mark(310,311,'ΔᵣS°ₘ(298.15 K)','math')+
 seq(4,j=>{let x=j%2?492:123,y=j<2?92:269;return rect(x-76,y-33,152,66)+mark(x,y-5,j%2?'产物':'反应物')+mark(x,y+22,(j<2?T:298.15).toFixed(2)+' K','accent')})+mark(188,184,'ΔS₁','math')+mark(422,184,'ΔS₂','math'))
}
function chart(title,xlab,ylab,ratio,f,caption,other=null){
 const plot=(fn,c)=>curve(locus(u=>[85+445*u,291-218*fn(u)]),3,c)
 return plate(title,axis(85,291,570,41,xlab,ylab)+seq(6,j=>line(85+j*89,291,85+j*89,49,1,'3 5',rule))+
 (other?plot(other,ink):'')+plot(f,signal)+line(85+445*ratio,291,85+445*ratio,291-218*f(ratio),1.8,'5 5',signal)+target(85+445*ratio,291-218*f(ratio))+mark(309,32,title)+mark(306,338,caption,'accent'))
}
function specimens(glass,n){
 return plate('低温参照',seq(63,j=>{
 let x=102+(j%9)*51,y=66+Math.floor(j/9)*36
 if(glass){x+=Math.sin(j*116)*14;y+=Math.cos(j*131)*12}
 return dot(x,y,10,j===31?signal:paper,2)})+mark(308,338,glass?'玻璃　 /　 失去长程有序':'规则晶格　 /　 示意','accent'))
}
function optionsFig(m){
 return plate('可选朝向',seq(12,j=>{
 const x=110+j%4*132,y=64+Math.floor(j/4)*91,c=j<m?signal:ink
 return rect(x-52,y-32,104,64,'none',1.6,c)+mark(x,y+(j<m?-4:6),'N — O',j<m?'accent':'label')+(j<m?mark(x,y+21,'O — N'):'')
 })+mark(310,333,'Ω = '+(2**m),'accent'))
}
function sumFig(n){
 let h=0
 return plate('七项加和',seq(7,j=>{
 const y=35+j*43,v=TD.terms[j],x=155+1.34*h;h+=v
 return mark(134,y+6,TD.labels[j],'label','end')+line(155,y,462,y,1,'3 4',rule)+rect(x,y-10,Math.max(1,1.34*v),20,j<n?signal:'url(#hatch)',1)+mark(550,y+6,v.toFixed(j?2:3),j===n-1?'accent':'number','end')})+mark(310,349,'Σ   '+TD.partial(n).toFixed(3)+'  J/(mol·K)','accent'))
}
function equationFig(m,mode=0){
 const a=mode===1?[197.56,205.03,213.6]:mode===2?[29.29,32.22,49.96]:['S₁','S₂','S₃']
 return plate('气态一氧化碳氧化',mark(310,40,(m===.5?'CO(g) + ½ O₂(g) → CO₂(g)':m===1?'2 CO(g) + O₂(g) → 2 CO₂(g)':'4 CO(g) + 2 O₂(g) → 4 CO₂(g)'),'math')+
 seq(3,j=>{
 const x=106+204*j
 return rect(x-83,96,166,143,'none',1.6)+mark(x,127,['CO','O₂','CO₂'][j])+
 seq(j===2?3:2,i=>dot(x+34*(i-(j===2?1:.5)),169,16,j===1||i!==(j===2?1:0)?signal:ink,0))+
 mark(x,216,a[j],'number')+mark(x,280,'ν = '+fmt([-2,-1,2][j]*m,m===.5?1:0),'accent')})+
 mark(310,332,mode===1?'S°ₘ   /   J mol⁻¹ K⁻¹':mode===2?'Cₚ,ₘ   /   J mol⁻¹ K⁻¹':'各自处于标准态'))
}
function mixed(x){
 return plate('混合物分压',rect(70,61,480,218,'none',3)+seq(100,i=>dot(93+i%10*48+Math.sin(i*75)*8,78+Math.floor(i/10)*20+Math.cos(i*7)*5,6,(i*43)%100<x?signal:ink,0))+mark(310,34,'总压 100 kPa')+mark(310,330,'pᴀ = '+x+' kPa　　 pʙ = '+(100-x)+' kPa','accent'))
}
