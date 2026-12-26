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
 const z=BC.state(S.amount,u),y=234-2.9*z.v
 const ticks=seq(41,i=>'<g transform="rotate('+((i-20)*6)+' 465 125)">'+line(465,35,465,i%5?41:48,i%5?1:2)+'</g>')
 return rect(75,24,213,210,'none',2)+rect(80,y,203,234-y,'var(--signal)',0).replace('<rect','<rect opacity="'+(.35*z.pNO2/32)+'"')+
 seq(14,i=>line(288,234-14.5*i,288+(i%2?9:16),234-14.5*i)+(!(i%2)?mark(325,240-14.5*i,5*i,'tick'):''))+
 rect(175,4,12,y-4,ink)+rect(78,y-6,207,6,ink)+line(75,y,287,y,2,'',signal)+mark(180,y+(234-y)/2+6,fm(z.v,2)+' L','number')+
 dot(465,125,96,'none',2)+ticks+'<g transform="rotate('+((z.p/120-.5)*240)+' 465 125)">'+line(465,135,465,48,4,'',signal)+'</g>'+dot(465,125,5)+mark(465,155,fm(z.p,1),'number')+mark(465,185,'kPa')+mark(465,252,'p(NO₂) = '+fm(z.pNO2,2)+' kPa')
}
function degreePlot(p){
 const X=q=>89+(q-50)*9,Y=a=>296-(a-.16)*845,z=BC.state(0,(100-p)/50)
 return plate('总压与平衡解离度、摩尔分数',mark(171,32,'α　解离度','label')+mark(420,32,'y　摩尔分数','accent')+
 seq(6,i=>line(X(50+i*10),49,X(50+i*10),296,1,'3 6',rule)+mark(X(50+i*10),319,50+10*i,'tick'))+
 seq(5,i=>line(89,Y(.2+i*.05),539,Y(.2+i*.05),1,'3 6',rule)+mark(51,Y(.2+i*.05)+5,fm(.2+i*.05),'tick'))+
 arrow(89,296,89,43)+arrow(89,296,564,296)+
 ['alpha','y'].map((k,j)=>curve(locus(t=>[X(50+50*t),Y(BC.state(0,1-t)[k])]),3,j?signal:ink)+dot(X(p),Y(z[k]),6,j?signal:ink)).join('')+
 line(X(p),Y(z.y),X(p),296,1.5,'4 5')+mark(310,351,'总压　'+fm(p,1)+' kPa'))
}
function gasBars(values,labels,cap,d=2){
 const dx=475/values.length
 return plate('物料衡算',line(71,277,549,277,2)+values.map((v,j)=>{
  const x=73+(j+.5)*dx,h=183*v/Math.max(...values,.001)
  return rect(x-29,277-h,58,h,j%2?signal:ink,0)+mark(x,256-h,fm(v,d),'number')+mark(x,307,labels[j])
 }).join('')+mark(310,349,cap))
}
function rootPlot(b,z){
 const X=a=>83+450*a,R=a=>102.5*a*a+(b+387.4)*a-387.4
 return plate('恒容分解方程的物理解',mark(310,35,'消去分母后　/　残差 kPa')+
 seq(6,i=>line(X(i/5),50,X(i/5),275,1,'4 5',rule)+mark(X(i/5),305,fm(i/5,1),'tick'))+
 arrow(83,275,83,43)+arrow(83,211,557,211)+mark(53,218,'0','tick')+
 curve(locus(t=>[X(t),211-.16*R(t)]),3,ink)+
 line(X(z.a),211,X(z.a),275,1.5,'3 5',signal)+target(X(z.a),211)+mark(310,344,'α = '+fm(z.a,4),'accent'))
}
