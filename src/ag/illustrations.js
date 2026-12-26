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
function chart(title,xlab,ylab,ratio,f,caption,other=null){
 const plot=(fn,c)=>curve(locus(u=>[85+445*u,291-218*fn(u)]),3,c)
 return plate(title,axis(85,291,570,41,xlab,ylab)+seq(6,j=>line(85+j*89,291,85+j*89,49,1,'3 5',rule))+
 (other?plot(other,ink):'')+plot(f,signal)+line(85+445*ratio,291,85+445*ratio,291-218*f(ratio),1.8,'5 5',signal)+target(85+445*ratio,291-218*f(ratio))+mark(309,32,title)+mark(306,338,caption,'accent'))
}

function rotors(u){
 const {out,h,ang}=AG.lift(S.loss,u),y=203-h*1440,a=Math.PI*(1.23-1.46*out/10)
 return rect(51,235,510,13,'url(#hatch)')+rect(53,16,507,8)+line(66,24,66,235,4)+line(548,24,548,235,4)+dot(210,133,94,'none',3)+seq(51,i=>{
 const b=Math.PI*(1.23-1.46*i/50),r=i%5?80:72
 return line(210+r*Math.cos(b),133-r*Math.sin(b),210+87*Math.cos(b),133-87*Math.sin(b),i%5?1:3)
 })+line(210,133,210+78*Math.cos(a),133-78*Math.sin(a),4,'',signal)+dot(210,133)+mark(210,188,out.toFixed(2)+' J','math')+
 dot(393,63,36,'none',3)+line(393,63,393+33*Math.cos(ang),63-33*Math.sin(ang),4,'',signal)+dot(393,63)+line(429,63,429,y,2)+rect(399,y,60,29,'url(#hatch)',2)+line(399,y+14,459,y+14,5,'',signal)+seq(17,i=>line(482,203-i*7.2,i%2?494:508,203-i*7.2))+line(459,y,512,y,2,'4 4',signal)
}
function minimum(k,x,n){
 const f=u=>.14+2.64*(u-.55)**2
 return chart(k==='A'?'T、V 恒定　 /　 W′ = 0':'T、p 恒定　 /　 W′ = 0','ξ',k,x,f,n<2?'ξ　 /　 允许的变化坐标':(Math.abs(x-.55)<.001?'最低点　 /　 稳定平衡':x<.55?'沿曲线向右降低 →':'← 沿曲线向左降低'))
}
function bath(q,v=0,moving=false){
 const x=320+v*42
 return plate('系统与热库',rect(45,48,530,245,'url(#hatch)')+rect(112,99,397,144,paper,2)+rect(112,99,x-112,144,paper,2)+rect(x,99,15,144,ink)+mark(210,182,'系统','math')+mark(311,30,'热库　 /　 300 K')+
 (moving?line(x+15,171,558,171,7)+arrow(562,155,x+21,155,2)+mark(501,82,'外压 p')+line(320,102,320,241,2,'5 4',signal)+mark(311,335,'ΔV = '+v.toFixed(1)+' L','accent'):mark(412,181,'固定壁'))+
 (moving?'':(q?arrow(210,q>0?60:133,210,q>0?133:60,4):'')+mark(311,335,'Q = '+fmt(q,0)+' J','accent')))
}
function bars(label,data,unit,n){
 const max=Math.max(...data.map(x=>Math.abs(x[1])),.001)
 return plate(label,mark(310,33,label)+line(310,54,310,287,1.8)+seq(11,i=>line(310+44*(i-5),54,310+44*(i-5),287,1,'3 5',rule))+data.map(([name,val],i)=>{
 const y=76+i*79,w=220*val/max
 return mark(70,y,name,'','start')+(n>=i?rect(310+Math.min(0,w),y+10,Math.abs(w),23,i===2?signal:'url(#hatch)',1)+mark(550,y,fmt(val,2),'math','end'):'')
 }).join('')+mark(310,333,'−　　/　　'+unit+'　　/　　＋','accent'))
}
function areas(t,g,n){
 const x=82+g.s1*1.45,y=300-.36*t,w=g.s*1.45
 return plate('温熵乘积',axis(82,300,568,33,'S','T')+rect(82,300-.36*473.15,x-82,.36*473.15,'url(#hatch)')+mark(261,229,'T₁ S₁','math')+
 (n>=1?rect(82,y,x-82,.36*(t-473.15),'none',2,signal)+rect(x,y,w,t*.36,signal,1)+mark(277,34,'T₂ = '+t.toFixed(2)+' K','accent'):'')+
 (n>=2?mark(276,99,t>590?'S₁ ΔT':'','math')+mark(315,337,'Δ(TS) = S₁ ΔT + T₂ ΔS','math'):''))
}
function conditions(k,n){
 const a=[['恒温','恒容','W′ = 0','ΔA ≤ 0'],['恒温','恒压','W′ = 0','ΔG ≤ 0'],['恒温','恒压','可输出电功','ΔG ≤ W′'],['变温','恒压','W′ = 0','另查总熵变']][k]
 return plate('判据选择',a.map((z,i)=>rect(142,15+87*i,336,59,i===n?'url(#hatch)':'none',i===n?3:1,i===n?signal:ink)+mark(310,53+i*87,i<=n?z:'· · ·','math')+(i<3?arrow(310,74+87*i,310,99+87*i):'')).join(''))
}
