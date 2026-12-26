// Dimensioned drawings use a common 620 × 360 plate. Orange indicates the quantity being followed.
const ink='currentColor',signal='var(--signal)',paper='var(--paper)',rule='var(--line)',soft='var(--soft)'
const plate=(title,g,h=360)=>svg(620,h,g,`class="en-fig" role="img" aria-label="${title}"`)
const mark=(x,y,t,kind='',anchor='middle')=>txt(x,y,String(t).replace(/([)])[ᵥₜₛₚ]/g,m=>')<tspan dy="5" font-size="70%">'+({'ᵥ':'V','ₜ':'T','ₛ':'S','ₚ':'p'})[m[1]]+'</tspan>'),'en-'+(kind||'label'),anchor)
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
function chart(title,xlab,ylab,ratio,f,caption,other=null){
 const plot=(fn,c)=>curve(locus(u=>[85+445*u,291-218*fn(u)]),3,c)
 return plate(title,axis(85,291,570,41,xlab,ylab)+seq(6,j=>line(85+j*89,291,85+j*89,49,1,'3 5',rule))+
 (other?plot(other,ink):'')+plot(f,signal)+line(85+445*ratio,291,85+445*ratio,291-218*f(ratio),1.8,'5 5',signal)+target(85+445*ratio,291-218*f(ratio))+mark(309,32,title)+mark(306,338,caption,'accent'))
}

function bars(label,data,unit,n){
 const max=Math.max(...data.map(x=>Math.abs(x[1])),.001)
 return plate(label,mark(310,33,label)+line(310,54,310,287,1.8)+seq(11,i=>line(310+44*(i-5),54,310+44*(i-5),287,1,'3 5',rule))+data.map(([name,val],i)=>{
 const y=76+i*79,w=220*val/max
 return mark(70,y,name,'','start')+(n>=i?rect(310+Math.min(0,w),y+10,Math.abs(w),23,i===2?signal:'url(#hatch)',1)+mark(550,y,fmt(val,2),'math','end'):'')
 }).join('')+mark(310,333,'−　　/　　'+unit+'　　/　　＋','accent'))
}

function rotors(u){
 const z=CP.cell(S.amount,u),ray=(a,r)=>[146+r*Math.cos(a),130-r*Math.sin(a)]
 return dot(146,130,115,paper,3)+dot(146,130,109,'none',1)+seq(111,i=>line(...ray(Math.PI*(1.23-1.46*i/110),i%10?95:87),...ray(Math.PI*(1.23-1.46*i/110),102),i%10?1:3))+line(146,130,...ray(z.a,89),4,'',signal)+dot(146,130,8,ink)+dot(...ray(z.b,108),7,signal)+mark(146,195,'kPa')+mark(146,223,'0 — 110')+
 line(261,130,303,130)+line(303,130,303,26)+line(303,26,397,26)+line(397,26,397,51)+rect(319,51,156,175,paper,3)+rect(321,135,152,89,'url(#hatch)',0)+line(320,135,474,135,3,'',signal)+mark(397,101,'H₂O (g)','math')+mark(397,184,'H₂O (l)','math')+rect(310,225,176,13,ink)+seq(21,j=>line(523,226-9*j,j%5?537:550,226-9*j))+line(512,226-u*180,556,226-u*180,4,'',signal)+mark(582,54,'100')+mark(582,232,'80')+mark(582,138,'°C')
}
function phases(n){
 return plate('平衡态对照',[[48,'T，p'],[350,'T + dT，p + dp']].map(([x,t],i)=>rect(x,84,222,161,'none',2)+rect(x+1,85,110,159,'url(#hatch)',0)+line(x+111,84,x+111,245,1.7,'6 4')+mark(x+55,175,'α','math')+mark(x+166,175,'β','math')+mark(x+111,60,t)+mark(x+111,282,i?'相邻平衡态':'原平衡态')).join('')+(n?arrow(273,164,346,164,3):'')+mark(310,334,n>1?'两相沿同一条共存线移动':'纯物质　 /　 两相','accent'))
}
function membrane(n){
 const y=278-Math.min(3,n)*9
 return plate('恒温加压',rect(211,43,198,y-43,'none',3)+rect(212,161,196,y-161,'url(#hatch)',0)+rect(197,149,226,13,soft)+rect(211,y,198,13,ink)+rect(300,y+12,20,48,ink)+mark(310,99,'g　蒸气')+mark(310,214,'l　液体')+line(422,155,484,155)+mark(538,162,'半透膜')+mark(115,100,'p(g)','math')+mark(115,219,'p(l)','math')+arrow(149,91,201,91)+arrow(149,210,201,210)+arrow(262,340,262,y+18,3)+arrow(358,340,358,y+18,3)+mark(516,297,'活塞 ↑','accent')+mark(516,53,'T 恒定'))
}
function pt(n){
 let x=185+56*n,y=292-195*((x-80)/460)**2
 return plate('共存线与切线',axis(80,292,566,42,'T','p')+curve(locus(t=>[80+460*t,292-195*t*t]),3)+line(x-96,y+390*(x-80)*96/460**2,x+96,y-390*(x-80)*96/460**2,3,'',signal)+target(x,y)+mark(200,90,'液相')+mark(466,260,'气相')+mark(307,332,'局部切线　 /　 汽化示意','accent'))
}
function semilog(t){
 const x=t=>92+437*(1/t-1/373.15)/(1/353.15-1/373.15),y=t=>67-300*Math.log(CP.vap(t)/CP.P)
 const a=x(t),b=y(t)
 return plate('倒数温度',axis(92,294,563,42,'1/T','ln p')+line(92,67,529,y(353.15),3)+line(92,67,a,67,2,'5 4',signal)+line(a,67,a,b,2,'5 4',signal)+target(a,b)+dot(92,67,6,signal)+mark(340,36,'ln(p / kPa)　 对　 1/T')+mark(185,333,'高温 ←')+mark(410,333,'→ 低温')+mark(439,111,CP.vap(t).toFixed(2)+' kPa','accent'))
}
