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
 const X=p=>80+1.17*p,Y=f=>224-.39*f,z=FG.state(S.amount,u)
 return axis(80,224,573,16,'p','f')+line(80,224,548,Y(400),2,'6 5',signal)+curve(locus(q=>[X(q*400),Y(FG.state(S.amount,q).f)]),2)+line(X(z.p),224,X(z.p),Y(z.f),2,'',signal)+dot(X(z.p),Y(z.f),7,signal)+mark(236,42,'压力与逸度　/　kPa')+mark(X(z.p),249,z.p.toFixed(0),'accent')
}
function fcurve(i,p,n,standard=false){
 const end=standard?180:400,X=q=>76+448*q/end,Y=f=>288-f*(standard?1.38:.5),z=FG.state(i,p/400)
 let g=axis(76,288,552,24,'p','f')+line(76,288,524,Y(end),2,'6 4')+curve(locus(t=>[X(t*end),Y(FG.state(i,t*end/400).f)]),3,signal)
 if(standard){
 const b=FG.match()
 g+=line(76,Y(100),X(b)+65,Y(100),1,'5 4')+mark(40,Y(100)+6,'p°','math')
 for(const [q,l,dx] of [[100,'a',-14],[b,'b',16]])g+=line(X(q),Y(100),X(q),288,1,'4 4')+dot(X(q),Y(100),6,l==='a'?paper:signal)+mark(X(q)+dx,Y(100)-17,l,'math')+mark(X(q)+dx*1.65,316,q.toFixed(1))
 }else g+=line(X(p),288,X(p),Y(z.f),1.5,'4 4')+dot(X(p),Y(z.f),7,signal)+mark(232,63,'φ = '+z.a.toFixed(4),'accent')
 return plate('逸度与压力',g+mark(304,348,'虚线　/　理想气体　　　橙线　/　示例模型'))
}
function atlas(g,i,p){
 const end=g?18:60,base=g?.4:1,top=g?1.6:3,X=x=>75+442*x/end,Y=y=>282-224*(y-base)/(top-base)
 let a=axis(75,282,563,29,'pᵣ','φ')
 for(let j=0;j<=6;j++){
 const x=j*end/6,v=base+(top-base)*j/6
 a+=line(X(x),58,X(x),282,1,'',rule)+mark(X(x),308,x)+line(75,Y(v),517,Y(v),1,'',rule)+mark(59,Y(v)+5,v.toFixed(1),'','end')
 }
 FG.tables[g].forEach((row,j)=>{
 const pts=row.slice(1).map((v,l)=>[X(l*(g?2:10)),Y(v)])
 a+=curve(pts,j===i?3.5:1.3,j===i?signal:ink)+mark(533,pts.at(-1)[1]+4,row[0].toFixed(1),j===i?'accent':'','start')
 })
 let z=FG.read(g,i,p)
 return plate('普遍化逸度因子图',a+line(X(p),58,X(p),282,1.5,'5 5',signal)+dot(X(p),Y(z),6,signal)+mark(319,28,'Tᵣ = '+FG.tables[g][i][0].toFixed(1)+'　　 pᵣ = '+p.toFixed(1)+'　　 φ ≈ '+z.toFixed(2),'accent')+mark(310,348,'教材代表曲线　/　节点间线性估读'))
}
function correction(k,p,n){
 const h=k*160000
 return plate('积分面积',arrow(72,170,560,170)+mark(569,199,'q')+arrow(72,294,72,21)+mark(36,33,'k')+rect(72,Math.min(170,170-h),450*p/400,Math.abs(h),'url(#hatch)',0)+line(72,170-h,522,170-h,3,'',signal)+line(72+450*p/400,170-h,72+450*p/400,170,2)+mark(316,34,'示例　/　(Z − 1) / q = k')+mark(312,338,'有向面积　/　'+(p*k).toFixed(3),'accent'))
}
function mixbar(y){
 const a=FG.state(0,1),b=FG.state(0,y)
 return plate('总压与分压对比',mark(310,31,'示例　/　kPa')+[['分压',400*y],['按规则求逸度',a.f*y],['误用分压查纯气体',b.f]].map(([label,v],i)=>mark(38,73+92*i,label,'','start')+rect(38,84+i*92,1.08*v,27,i===1?signal:'url(#hatch)')+mark(54+1.08*v,105+i*92,v.toFixed(2),'math','start')).join(''))
}
