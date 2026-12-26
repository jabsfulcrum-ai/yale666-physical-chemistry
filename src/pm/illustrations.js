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
 const z=PM.dose(S.amount,u)
 return [z.left,z.v,z.right].map((v,i)=>{
 const x=114+i*196,r=i===1?68:46,h=v*170/(i===1?100:50)
 return rect(x-r,30,2*r,178,paper,2)+rect(x-r+2,204-h,2*r-4,h,'url(#hatch)',0)+line(x-r,204-h,x+r,204-h,4,'',signal)+seq(11,j=>line(x+r-12,204-17*j,x+r,204-17*j,1.4))+mark(x,240,['水 B','混合物','乙醇 C'][i]) +mark(x,22,v.toFixed(2),'accent')
 }).join('')+arrow(165,125,231,125)+arrow(455,125,389,125)
}
function tangent(a,n,h=0){
 const z=PM.add(a),X=v=>93+146*v,Y=v=>285-(v-50)*3.36
 const cut=v=>[X(v),Y(z.total+(v-a)*z.B)],L=Math.max(0,a-.86),R=Math.min(3,a+.86)
 const dst=PM.add(a+h)
 return plate('V 对水的物质的量',axis(93,285,570,45,'nB','V')+mark(295,29,'乙醇固定 1 mol　 /　 示意模型')+
 seq(4,i=>mark(X(i),311,i)+line(X(i),285,X(i),54,1,'3 5',rule))+
 [60,80,100].map(y=>mark(61,Y(y)+6,y)+line(93,Y(y),546,Y(y),1,'3 5',rule)).join('')+
 curve(locus(u=>[X(3*u),Y(PM.add(3*u).total)]),3)+seq(7,i=>dot(X(i/2),Y(PM.add(i/2).total),4,paper))+
 (n>0?line(X(a),285,X(a),Y(z.total),1.8,'5 4',signal):'')+
 (h>0?line(X(a),Y(z.total),X(a+h),Y(dst.total),3,'',signal)+target(X(a+h),Y(dst.total)):'')+
 (n>=2?line(...cut(L),...cut(R),2.6,'',signal):'')+target(X(a),Y(z.total))+
 mark(308,348,n===3?'切线斜率　 /　 '+z.B.toFixed(3)+' cm³/mol':'总体积　 /　 '+z.total.toFixed(3)+' cm³','accent'))
}
function intercepts(x,n,k=4.08,ideal=false){
 const z=PM.mix(x,k),X=t=>97+421*t,Y=v=>276-3.36*v
 return plate('摩尔体积对乙醇摩尔分数',axis(97,276,558,52,'xC','Vₘ')+line(518,276,518,50,1.6)+
 mark(310,30,'摩尔体积　 /　 cm³/mol')+
 (ideal?mark(224,74,'偏差　 /　 '+(z.v-z.ideal).toFixed(3),'accent')+line(130,90,319,90,1.4)+curve(locus(t=>[130+189*t,90+42*k*t*(1-t)]),2,signal)+dot(130+189*x,90+42*k*x*(1-x),5,signal):'')+mark(97,307,'纯水')+mark(465,310,'纯乙醇')+
 line(97,Y(PM.b),518,Y(PM.c),2,'7 5',soft)+curve(locus(u=>[X(u),Y(PM.mix(u,k).v)]),3)+
 line(X(x),276,X(x),Y(z.v),1.6,'4 4',signal)+
 (ideal?dot(X(x),Y(z.ideal),5,paper):n>0?line(97,Y(z.B),518,Y(z.C),2.2,'',signal):'')+
 (n>=2&&!ideal?dot(97,Y(z.B),6,signal)+mark(86,Y(z.B)+26,z.B.toFixed(2),'accent','end'):'')+
 (n>=3&&!ideal?dot(518,Y(z.C),6,signal)+mark(535,Y(z.C)+24,z.C.toFixed(2),'accent','start'):'')+target(X(x),Y(z.v))+
 mark(304,344,ideal?'虚线为理想混合　/　实线为示意模型':'xC = '+x.toFixed(2)+'　 /　 Vₘ = '+z.v.toFixed(2),'accent'))
}
function bridge(a,b,c,d,n){
 const node=(x,y,t,lit)=>rect(x-108,y-34,216,68,lit?signal:paper,1.8)+mark(x,y+6,t.replace(/_([BC])/g,'<tspan baseline-shift="sub" font-size="70%">$1</tspan>'),'math')
 return plate('两条计算路径',arrow(258,85,358,85)+arrow(258,255,358,255)+arrow(150,121,150,215)+arrow(470,121,470,215)+node(150,85,a,n===0)+node(470,85,b,n===1)+node(150,255,c,n===2)+node(470,255,d,n===3)+mark(310,176,'T　 /　 p'))
}
